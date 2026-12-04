// term.js: runs a crust app built for a web page (see ../src/web.rs and
// build.sh) in a terminal drawn by xterm.js.
//
//   crustterm.run(element, "rpnx.wasm", { name: "rpnx", keys: send => …,
//                  files: { "/home/web/.stars/stars.json": "data/stars.json" } });
//
// `keys`, when given, gets a function that sends a key as a button would:
// send("k0 Escape"). `files`, when given, are the only files the app can
// open, each fetched from the page's own site first, and only to read.
// `args`, when given, follow the name on the app's command line.
// `cols`, when given, is how many columns the app needs; the font shrinks
// to fit them, down to 9 pixels. 80 when not given.
// `touch`, when given, sets what two fingers and a tap send on a phone:
// { pinch: ["+", "-"], tap: "/" }. A swipe sends the arrow keys.
// HOME is /home/web.
//
// The app gets a terminal to draw in, the keys typed into it and the
// files the page names, and nothing else. It runs under WASI, the standard
// way a WebAssembly program asks for things, and this file answers every
// other request for files, a network or other programs with "no" or "not
// supported": the app cannot read or write the visitor's files, reach any
// server, or start anything.
//
// A crust app waits for keys; the build runs it through binaryen's
// asyncify, so while it waits the page gets its thread back and the app
// costs nothing.
(function () {
  "use strict";
  const SUCCESS = 0, EBADF = 8, EINVAL = 28, ENOENT = 44, ENOSYS = 52, EROFS = 69, ESPIPE = 70;
  const NORMAL = 0, UNWINDING = 1, REWINDING = 2;
  const STACK = 1 << 20; // room for the paused app's call stack
  const enc = new TextEncoder(), dec = new TextDecoder();

  // crust's sixteen colours, so the apps look as they do in glass.
  const COLOURS = ["#0a0910", "#f74c00", "#78e68c", "#ffb066", "#5aa9e6", "#c678dd", "#56b6c2", "#d8d6da",
    "#55555f", "#ff7a3d", "#a8f0b4", "#ffd9a0", "#8cc6f0", "#e0a6f0", "#8ee0e8", "#ffffff"];
  const NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
  const theme = { background: COLOURS[0], foreground: COLOURS[7], cursor: COLOURS[11] };
  NAMES.forEach((n, i) => {
    theme[n] = COLOURS[i];
    theme["bright" + n[0].toUpperCase() + n.slice(1)] = COLOURS[i + 8];
  });

  // Keys the browser keeps: full screen and its own tools.
  const BROWSER = new Set(["F11", "F12"]);
  const NAMED = new Set(["Enter", "Escape", "Tab", "Backspace", "Delete", "Insert", "ArrowUp", "ArrowDown",
    "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown",
    "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10"]);
  // What xterm.js itself sends for a few keys, for when it got them first.
  const SEQ = { "\x1b[A": "ArrowUp", "\x1b[B": "ArrowDown", "\x1b[C": "ArrowRight", "\x1b[D": "ArrowLeft",
    "\x1bOA": "ArrowUp", "\x1bOB": "ArrowDown", "\x1bOC": "ArrowRight", "\x1bOD": "ArrowLeft", "\x1b": "Escape" };

  class Exit { constructor(code) { this.code = code; } }

  // A key as crust's web.rs reads it: "k<mods> <key>". Null for keys the
  // browser should keep, or that come as text through xterm.js instead
  // (a phone's keyboard, a dead key, an input method). Empty for a key
  // that stops here: Ctrl+A, which opens Claude in the apps. A web page
  // has no Claude, so no app ever sees that key.
  function keyMessage(e) {
    if (e.isComposing || e.metaKey || BROWSER.has(e.key)) return null;
    const k = e.key;
    if (!NAMED.has(k) && [...k].length !== 1) return null;
    if (e.ctrlKey && !e.altKey && (k === "v" || k === "V")) return null; // paste
    if (e.ctrlKey && (k === "a" || k === "A")) return "";
    const altgr = e.getModifierState && e.getModifierState("AltGraph");
    const mods = (e.shiftKey ? 1 : 0) | (e.altKey && !altgr ? 2 : 0) | (e.ctrlKey && !altgr ? 4 : 0);
    return "k" + mods + " " + k;
  }

  async function run(el, url, opts) {
    opts = opts || {};
    const name = opts.name || "app";
    const term = new Terminal({
      fontFamily: 'ui-monospace, "DejaVu Sans Mono", "Cascadia Mono", Menlo, Consolas, monospace',
      fontSize: 15, scrollback: 0, theme, cursorBlink: false, drawBoldTextInBrightColors: false,
      // A link an app draws (crust's style::hyperlink) opens in a new tab,
      // web addresses only.
      linkHandler: { activate: (e, uri) => { if (/^https:\/\//.test(uri)) window.open(uri, "_blank", "noopener"); } },
    });
    const fit = new FitAddon.FitAddon();
    term.loadAddon(fit);
    // xterm.js's WebGL renderer draws on a canvas. Its plain renderer
    // needs style blocks of its own, which a page that forbids inline
    // styles does not allow, so load addon-webgl.js where that matters.
    if (window.WebglAddon) {
      try { term.loadAddon(new WebglAddon.WebglAddon()); } catch (e) { console.warn("no WebGL: " + e.message); }
    }
    term.open(el);
    // Big enough to read, small enough for the app's columns where the
    // page is narrow; again on each resize, so full screen gets big letters.
    const size = () => {
      term.options.fontSize = Math.max(9, Math.min(15, Math.floor(el.clientWidth / ((opts.cols || 80) * 0.62))));
      fit.fit();
    };
    size();
    // Pictures in real pixels: xterm.js's image addon shows iTerm2's
    // inline images, and glow sends those when told so, sized to a cell
    // in the screen's own pixels (FE2O3_CELL_PX).
    const more = [];
    if (window.ImageAddon) {
      try {
        term.loadAddon(new ImageAddon.ImageAddon({ sixelSupport: false, iipSupport: true }));
        const screen = el.querySelector(".xterm-screen");
        // In the page's own pixels: on a sharp screen, twice as many each
        // way would cost four times the time a frame.
        const cw = Math.round(screen.clientWidth / term.cols), ch = Math.round(screen.clientHeight / term.rows);
        if (cw > 0 && ch > 0) more.push("FE2O3_IMAGES=iip", "FE2O3_CELL_PX=" + cw + " " + ch);
      } catch (e) { console.warn("no pictures: " + e.message); }
    }

    // Keys wait here until the app asks.
    const queue = [];
    let wake = null;
    const push = m => { queue.push(m); if (wake) { const w = wake; wake = null; w(); } };
    // Keys from buttons on the page (opts.keys gets the sender).
    if (opts.keys) opts.keys(push);
    let handled = false;
    term.attachCustomKeyEventHandler(e => {
      if (e.type === "keydown") {
        const m = keyMessage(e);
        handled = m !== null;
        if (handled) { e.preventDefault(); if (m) push(m); }
      }
      return !handled;
    });
    // Text that comes without a key of its own: a phone's keyboard, a
    // dead key, an input method, a paste.
    const typed = d => {
      if (SEQ[d]) { push("k0 " + SEQ[d]); return; }
      for (const ch of d) {
        if (ch === "\r" || ch === "\n") push("k0 Enter");
        else if (ch === "\x7f" || ch === "\b") push("k0 Backspace");
        else if (ch === "\t") push("k0 Tab");
        else if (ch >= " ") push("k0 " + ch);
      }
    };
    term.onData(typed);

    // The keys come through a clear text field laid over the terminal, as
    // in funkey.js. Browsers with keys of their own (gaze, qutebrowser,
    // Vimium) pass keys to a page only while a text field has the focus,
    // and gaze and qutebrowser judge that by what a click lands on. A
    // phone shows its keyboard for the field.
    el.style.position = "relative";
    const field = document.createElement("textarea");
    field.setAttribute("aria-label", name);
    field.setAttribute("autocapitalize", "off");
    field.autocomplete = "off";
    field.spellcheck = false;
    field.style.cssText = "position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;"
      + "opacity:0;resize:none;cursor:text;caret-color:transparent;z-index:5";
    el.append(field);
    field.addEventListener("keydown", e => {
      const m = keyMessage(e);
      if (m === null) return;
      e.preventDefault();
      if (m) push(m);
    });
    field.addEventListener("input", e => {
      if (e.isComposing) return;
      typed(field.value);
      field.value = "";
    });
    field.addEventListener("compositionend", () => { typed(field.value); field.value = ""; });
    // The field lies over the terminal and takes every click, so the
    // pointer is passed on for xterm to find a link under it. The field
    // keeps the focus, or the keys would stop reaching the app.
    for (const type of ["mousemove", "mousedown", "mouseup"]) {
      field.addEventListener(type, e => {
        const screen = term.element && term.element.querySelector(".xterm-screen");
        if (screen) screen.dispatchEvent(new MouseEvent(type, e));
        if (type !== "mousemove") field.focus();
      });
    }
    // A finger, on a phone. A swipe sends the arrow key it points to, one
    // for every 30 page pixels; spreading two fingers sends touch.pinch[0]
    // and closing them touch.pinch[1]; a tap sends touch.tap, if the page
    // gives one. Only while the app has the focus, so the page around it
    // still scrolls until the reader taps the app. A step is dropped while
    // two keys still wait, so a long swipe never runs on after the finger.
    const touch = { pinch: (opts.touch && opts.touch.pinch) || ["+", "-"], tap: opts.touch && opts.touch.tap };
    const spread = ts => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
    const step = k => { if (queue.length < 2) push("k0 " + k); };
    let at = null; // { x, y, d, moved, on }: where the gesture stands
    const begin = (ts, moved) => {
      at = { x: ts[0].clientX, y: ts[0].clientY, d: ts.length > 1 ? spread(ts) : 0, moved, on: document.activeElement === field };
    };
    field.addEventListener("touchstart", e => begin(e.touches, e.touches.length > 1), { passive: true });
    field.addEventListener("touchmove", e => {
      if (!at || !at.on) return;
      const ts = e.touches;
      if (ts.length > 1) {
        const d = spread(ts), r = d / (at.d || d);
        if (r > 1.25 || r < 0.8) { step(touch.pinch[r > 1 ? 0 : 1]); at.d = d; }
        return;
      }
      const dx = ts[0].clientX - at.x, dy = ts[0].clientY - at.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
      step(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "ArrowRight" : "ArrowLeft") : (dy > 0 ? "ArrowDown" : "ArrowUp"));
      at.x = ts[0].clientX; at.y = ts[0].clientY; at.moved = true;
    }, { passive: true });
    field.addEventListener("touchend", e => {
      if (e.touches.length) { const on = at && at.on; begin(e.touches, true); at.on = on; return; }
      if (at && at.on && !at.moved && touch.tap) step(touch.tap);
      at = null;
    });
    field.addEventListener("focus", () => { el.classList.add("on"); field.style.touchAction = "none"; });
    field.addEventListener("blur", () => { el.classList.remove("on"); field.style.touchAction = ""; });
    let cols = term.cols, rows = term.rows;
    new ResizeObserver(() => {
      size();
      if (term.cols !== cols || term.rows !== rows) { cols = term.cols; rows = term.rows; push("r"); }
    }).observe(el);

    // The app itself, with a line in the terminal counting while it comes:
    // some are a few megabytes, and a blank box reads as broken.
    const fetched = async src => {
      const r = await fetch(src);
      if (!r.ok) throw new Error(src + ": " + r.status);
      if (!r.body) return new Uint8Array(await r.arrayBuffer());
      const reader = r.body.getReader(), parts = [];
      let n = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        n += value.length;
        term.write("\r\x1b[2K Loading " + name + "… " + (n / 1048576).toFixed(1) + " MB");
      }
      return new Uint8Array(await new Blob(parts).arrayBuffer());
    };
    let mod;
    const files = new Map();
    try {
      mod = await WebAssembly.compile(await fetched(url));
      // The app's files, by path, each fetched once from the page's site.
      for (const [path, src] of Object.entries(opts.files || {})) files.set(path, await fetched(src));
    } catch (e) {
      console.error(e);
      term.write("\r\x1b[2K \x1b[33m" + name + " could not be loaded. Reload the page to try again.\x1b[0m");
      return;
    }
    term.reset();
    field.focus();
    for (;;) {
      let note;
      try {
        await start(mod, term, [name, ...(opts.args || [])], queue, w => { wake = w; }, () => { wake = null; }, files, more);
        note = name + " has ended.";
      } catch (e) {
        console.error(e);
        note = name + " stopped with an error.";
      }
      term.write("\x1b[0m\x1b[?1049l\r\n\x1b[33m" + note + " Press a key to start it again.\x1b[0m");
      queue.length = 0;
      await new Promise(r => { wake = r; });
      queue.length = 0;
      term.reset();
    }
  }

  // One run of the app, from start to exit.
  async function start(mod, term, args, queue, setWake, clearWake, files, more) {
    let inst, state = NORMAL, pending = null, result = 0, data = 0;
    const mem = () => inst.exports.memory.buffer;
    const view = () => new DataView(mem());
    const bytes = (p, n) => new Uint8Array(mem(), p, n);

    // An import that may wait: it pauses the app (asyncify unwinds its
    // stack into `data`), the page awaits, then the app resumes where it
    // stopped and the import returns the answer.
    const waits = fn => (...args) => {
      if (state === REWINDING) {
        inst.exports.asyncify_stop_rewind();
        state = NORMAL;
        return result;
      }
      const r = fn(...args);
      if (!(r instanceof Promise)) return r;
      pending = r;
      view().setUint32(data, data + 8, true);
      view().setUint32(data + 4, data + STACK, true);
      inst.exports.asyncify_start_unwind(data);
      state = UNWINDING;
      return 0;
    };

    const put = (p, n, msg) => {
      const b = enc.encode(msg).slice(0, n);
      bytes(p, b.length).set(b);
      return b.length;
    };
    const key = (p, n, ms) => {
      if (queue.length) return put(p, n, queue.shift());
      if (ms === 0) return 0;
      return new Promise(resolve => {
        let timer = null;
        setWake(() => { if (timer) clearTimeout(timer); resolve(put(p, n, queue.shift())); });
        if (ms > 0) timer = setTimeout(() => { clearWake(); resolve(0); }, ms);
      });
    };
    const size = () => ((term.cols & 0xffff) << 16) | (term.rows & 0xffff);

    // Text lists for the app: its name and the page's arguments (`args`),
    // and a few settings.
    // FE2O3_TZ_OFFSET: the visitor's time zone, in seconds east of UTC,
    // since a WebAssembly program has no time zone database of its own.
    const env = ["TERM=xterm-256color", "COLORTERM=truecolor", "LANG=en_US.UTF-8", "HOME=/home/web", "FE2O3_WEB=1",
      "FE2O3_TZ_OFFSET=" + -new Date().getTimezoneOffset() * 60, ...more];

    // The page's files, read-only. With any at all, "/" is shared with
    // the app as descriptor 3, and each file it opens gets the next number
    // free. A folder counts as there when a file lies under it.
    const ROOT = 3;
    const open = new Map(); // descriptor → { data, at }
    let nextFd = ROOT + 1;
    const pathAt = (p, n) => "/" + dec.decode(bytes(p, n)).replace(/^\/+/, "").replace(/^\.\//, "");
    const isDir = path => { const d = path.endsWith("/") ? path : path + "/"; return path === "/" || [...files.keys()].some(f => f.startsWith(d)); };
    const filestat = (p, type, size) => {
      new Uint8Array(mem(), p, 64).fill(0);
      view().setUint8(p + 16, type);
      view().setBigUint64(p + 24, 1n, true);
      view().setBigUint64(p + 32, BigInt(size), true);
      return SUCCESS;
    };
    const sizes = (list, countP, sizeP) => {
      view().setUint32(countP, list.length, true);
      view().setUint32(sizeP, list.reduce((a, s) => a + enc.encode(s).length + 1, 0), true);
      return SUCCESS;
    };
    const fill = (list, ptrs, buf) => {
      for (const s of list) {
        view().setUint32(ptrs, buf, true); ptrs += 4;
        const b = enc.encode(s + "\0");
        bytes(buf, b.length).set(b); buf += b.length;
      }
      return SUCCESS;
    };

    const wasi = {
      args_sizes_get: (c, s) => sizes(args, c, s),
      args_get: (p, b) => fill(args, p, b),
      environ_sizes_get: (c, s) => sizes(env, c, s),
      environ_get: (p, b) => fill(env, p, b),
      clock_res_get: (id, p) => { view().setBigUint64(p, 1000n, true); return SUCCESS; },
      clock_time_get: (id, _prec, p) => {
        const ns = id === 0 ? BigInt(Date.now()) * 1000000n : BigInt(Math.round(performance.now() * 1e6));
        view().setBigUint64(p, ns, true);
        return SUCCESS;
      },
      random_get: (p, n) => {
        for (let i = 0; i < n; i += 65536) crypto.getRandomValues(bytes(p + i, Math.min(65536, n - i)));
        return SUCCESS;
      },
      // Standard out is the terminal; standard error goes to the console.
      fd_write: (fd, iovs, n, outP) => {
        if (fd !== 1 && fd !== 2) return EBADF;
        let total = 0;
        const parts = [];
        for (let i = 0; i < n; i++) {
          const p = view().getUint32(iovs + i * 8, true), len = view().getUint32(iovs + i * 8 + 4, true);
          parts.push(bytes(p, len).slice());
          total += len;
        }
        for (const b of parts) { if (fd === 1) term.write(b); else console.warn(args[0] + ": " + dec.decode(b)); }
        view().setUint32(outP, total, true);
        return SUCCESS;
      },
      fd_read: (fd, iovs, n, outP) => {
        if (fd === 0) { view().setUint32(outP, 0, true); return SUCCESS; } // keys come through crust
        const f = open.get(fd);
        if (!f) return EBADF;
        let total = 0;
        for (let i = 0; i < n; i++) {
          const p = view().getUint32(iovs + i * 8, true), len = view().getUint32(iovs + i * 8 + 4, true);
          const part = f.data.subarray(f.at, f.at + len);
          bytes(p, part.length).set(part);
          f.at += part.length; total += part.length;
          if (part.length < len) break;
        }
        view().setUint32(outP, total, true);
        return SUCCESS;
      },
      fd_fdstat_get: (fd, p) => {
        const type = fd <= 2 ? 2 : fd === ROOT && files.size ? 3 : open.has(fd) ? 4 : 0;
        if (!type) return EBADF;
        new Uint8Array(mem(), p, 24).fill(0);
        view().setUint8(p, type); // 2 a terminal, 3 a folder, 4 a file
        // A terminal has no rights to seek: that is how WASI's isatty
        // tells it from a file, and an app not on a terminal prints and quits.
        if (type !== 2) {
          view().setBigUint64(p + 8, 0xffffffffffffffffn, true);
          view().setBigUint64(p + 16, 0xffffffffffffffffn, true);
        }
        return SUCCESS;
      },
      fd_fdstat_set_flags: fd => (fd <= 2 || open.has(fd) ? SUCCESS : EBADF),
      fd_prestat_get: (fd, p) => {
        if (fd !== ROOT || !files.size) return EBADF; // the one shared folder, when there are files
        view().setUint8(p, 0);
        view().setUint32(p + 4, 1, true);
        return SUCCESS;
      },
      fd_prestat_dir_name: (fd, p, n) => {
        if (fd !== ROOT || !files.size || n < 1) return EBADF;
        bytes(p, 1)[0] = 47; // "/"
        return SUCCESS;
      },
      fd_close: fd => (fd <= 2 || fd === ROOT ? SUCCESS : open.delete(fd) ? SUCCESS : EBADF),
      fd_seek: (fd, offset, whence, outP) => {
        const f = open.get(fd);
        if (!f) return fd <= 2 ? ESPIPE : EBADF;
        const to = Number(offset) + (whence === 1 ? f.at : whence === 2 ? f.data.length : 0);
        if (to < 0) return EINVAL;
        f.at = to;
        view().setBigUint64(outP, BigInt(to), true);
        return SUCCESS;
      },
      fd_tell: (fd, outP) => {
        const f = open.get(fd);
        if (!f) return EBADF;
        view().setBigUint64(outP, BigInt(f.at), true);
        return SUCCESS;
      },
      fd_filestat_get: (fd, p) => {
        const f = open.get(fd);
        if (f) return filestat(p, 4, f.data.length);
        if (fd === ROOT && files.size) return filestat(p, 3, 0);
        return EBADF;
      },
      path_filestat_get: (fd, _flags, pathP, pathN, p) => {
        if (fd !== ROOT || !files.size) return EBADF;
        const path = pathAt(pathP, pathN);
        if (files.has(path)) return filestat(p, 4, files.get(path).length);
        return isDir(path) ? filestat(p, 3, 0) : ENOENT;
      },
      // Open a file the page gave, to read. Anything that would make,
      // empty or write a file is refused: nothing here can be changed.
      path_open: (fd, _dirflags, pathP, pathN, oflags, rights, _inherit, _fdflags, outP) => {
        if (fd !== ROOT || !files.size) return EBADF;
        if (oflags & 0b1101 || BigInt(rights) & (1n << 6n)) return EROFS; // create, excl, trunc; write
        const path = pathAt(pathP, pathN);
        const data = files.get(path);
        if (!data) return isDir(path) ? ENOSYS : ENOENT;
        const n = nextFd++;
        open.set(n, { data, at: 0 });
        view().setUint32(outP, n, true);
        return SUCCESS;
      },
      sched_yield: () => SUCCESS,
      proc_exit: code => { throw new Exit(code); },
      // A sleep: the one kind of wait a crust app asks for here.
      poll_oneoff: waits((inP, outP, n, countP) => {
        let wait = null, user = 0n;
        for (let i = 0; i < n; i++) {
          const s = inP + i * 48;
          if (view().getUint8(s + 8) !== 0) continue; // only clocks
          let ns = view().getBigUint64(s + 24, true);
          if (view().getUint16(s + 40, true) & 1) ns -= BigInt(Math.round(performance.now() * 1e6)); // an absolute time
          if (wait === null || ns < wait) { wait = ns; user = view().getBigUint64(s, true); }
        }
        const done = () => {
          new Uint8Array(mem(), outP, 32).fill(0);
          view().setBigUint64(outP, user, true);
          view().setUint32(countP, 1, true);
          return SUCCESS;
        };
        if (wait === null) { view().setUint32(countP, 0, true); return SUCCESS; }
        const ms = Number(wait > 0n ? wait : 0n) / 1e6;
        return new Promise(r => setTimeout(() => r(done()), ms));
      }),
    };
    // Everything else a WASI program may ask for (files, sockets) is not here.
    const deny = new Proxy(wasi, { get: (t, k) => (k in t ? t[k] : () => ENOSYS) });
    const crust = { key: waits(key), size };

    inst = await WebAssembly.instantiate(mod, { wasi_snapshot_preview1: deny, crust });
    data = inst.exports.memory.grow(STACK / 65536 + 1) * 65536;
    try {
      for (;;) {
        inst.exports._start();
        if (state !== UNWINDING) return;
        inst.exports.asyncify_stop_unwind();
        state = NORMAL;
        result = await pending;
        inst.exports.asyncify_start_rewind(data);
        state = REWINDING;
      }
    } catch (e) {
      if (!(e instanceof Exit)) throw e;
    }
  }

  window.crustterm = { run };
})();
