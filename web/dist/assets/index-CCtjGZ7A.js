(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) o(n);
  new MutationObserver((n) => {
    for (const i of n) if (i.type === "childList") for (const s of i.addedNodes) s.tagName === "LINK" && s.rel === "modulepreload" && o(s);
  }).observe(document, { childList: true, subtree: true });
  function r(n) {
    const i = {};
    return n.integrity && (i.integrity = n.integrity), n.referrerPolicy && (i.referrerPolicy = n.referrerPolicy), n.crossOrigin === "use-credentials" ? i.credentials = "include" : n.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i;
  }
  function o(n) {
    if (n.ep) return;
    n.ep = true;
    const i = r(n);
    fetch(n.href, i);
  }
})();
function R(e, t, r, o) {
  const n = U(e, a.__wbindgen_malloc), i = b, s = a.process_image(n, i, t, r, o);
  if (s[3]) throw S(s[2]);
  var c = P(s[0], s[1]).slice();
  return a.__wbindgen_free(s[0], s[1] * 1, 1), c;
}
function F() {
  return { __proto__: null, "./wasm_lib_bg.js": { __proto__: null, __wbg_error_7534b8e9a36f1ab4: function(t, r) {
    let o, n;
    try {
      o = t, n = r, console.error(T(t, r));
    } finally {
      a.__wbindgen_free(o, n, 1);
    }
  }, __wbg_new_8a6f238a6ece86ea: function() {
    return new Error();
  }, __wbg_stack_0ed75d68575b0f3c: function(t, r) {
    const o = r.stack, n = C(o, a.__wbindgen_malloc, a.__wbindgen_realloc), i = b;
    I().setInt32(t + 4, i, true), I().setInt32(t + 0, n, true);
  }, __wbindgen_cast_0000000000000001: function(t, r) {
    return T(t, r);
  }, __wbindgen_init_externref_table: function() {
    const t = a.__wbindgen_externrefs, r = t.grow(4);
    t.set(0, void 0), t.set(r + 0, void 0), t.set(r + 1, null), t.set(r + 2, true), t.set(r + 3, false);
  } } };
}
function P(e, t) {
  return e = e >>> 0, u().subarray(e / 1, e / 1 + t);
}
let f = null;
function I() {
  return (f === null || f.buffer.detached === true || f.buffer.detached === void 0 && f.buffer !== a.memory.buffer) && (f = new DataView(a.memory.buffer)), f;
}
function T(e, t) {
  return e = e >>> 0, k(e, t);
}
let m = null;
function u() {
  return (m === null || m.byteLength === 0) && (m = new Uint8Array(a.memory.buffer)), m;
}
function U(e, t) {
  const r = t(e.length * 1, 1) >>> 0;
  return u().set(e, r / 1), b = e.length, r;
}
function C(e, t, r) {
  if (r === void 0) {
    const c = y.encode(e), d = t(c.length, 1) >>> 0;
    return u().subarray(d, d + c.length).set(c), b = c.length, d;
  }
  let o = e.length, n = t(o, 1) >>> 0;
  const i = u();
  let s = 0;
  for (; s < o; s++) {
    const c = e.charCodeAt(s);
    if (c > 127) break;
    i[n + s] = c;
  }
  if (s !== o) {
    s !== 0 && (e = e.slice(s)), n = r(n, o, o = s + e.length * 3, 1) >>> 0;
    const c = u().subarray(n + s, n + o), d = y.encodeInto(e, c);
    s += d.written, n = r(n, o, s, 1) >>> 0;
  }
  return b = s, n;
}
function S(e) {
  const t = a.__wbindgen_externrefs.get(e);
  return a.__externref_table_dealloc(e), t;
}
let p = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
p.decode();
const H = 2146435072;
let w = 0;
function k(e, t) {
  return w += t, w >= H && (p = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }), p.decode(), w = t), p.decode(u().subarray(e, e + t));
}
const y = new TextEncoder();
"encodeInto" in y || (y.encodeInto = function(e, t) {
  const r = y.encode(e);
  return t.set(r), { read: e.length, written: r.length };
});
let b = 0, a;
function z(e, t) {
  return a = e.exports, f = null, m = null, a.__wbindgen_start(), a;
}
async function j(e, t) {
  if (typeof Response == "function" && e instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming == "function") try {
      return await WebAssembly.instantiateStreaming(e, t);
    } catch (n) {
      if (e.ok && r(e.type) && e.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", n);
      else throw n;
    }
    const o = await e.arrayBuffer();
    return await WebAssembly.instantiate(o, t);
  } else {
    const o = await WebAssembly.instantiate(e, t);
    return o instanceof WebAssembly.Instance ? { instance: o, module: e } : o;
  }
  function r(o) {
    switch (o) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
async function N(e) {
  if (a !== void 0) return a;
  e !== void 0 && (Object.getPrototypeOf(e) === Object.prototype ? { module_or_path: e } = e : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), e === void 0 && (e = new URL("/assets/wasm_lib_bg-BntNzjUl.wasm", import.meta.url));
  const t = F();
  (typeof e == "string" || typeof Request == "function" && e instanceof Request || typeof URL == "function" && e instanceof URL) && (e = fetch(e));
  const { instance: r, module: o } = await j(await e, t);
  return z(r);
}
["dragenter", "dragover", "dragleave", "drop"].forEach((e) => {
  document.body.addEventListener(e, (t) => {
    t.preventDefault(), t.stopPropagation();
  }, { passive: false });
});
console.log("Global drag listeners attached.");
async function $() {
  const e = document.getElementById("drop-zone");
  e.innerHTML = "<p>Loading Wasm...</p>";
  try {
    await N(), console.log("Wasm initialized successfully!"), e.innerHTML = "<p>Drag & Drop Image Here (Ready!)</p>", e.style.borderColor = "#444";
  } catch (l) {
    console.error("Failed to initialize Wasm:", l), e.innerHTML = '<p style="color:red">Failed to load Wasm</p>';
    return;
  }
  const t = document.getElementById("result"), r = document.getElementById("output-image"), o = document.getElementById("stats"), n = document.getElementById("download-btn"), i = document.getElementById("modal"), s = document.getElementById("modal-image");
  r.addEventListener("click", () => {
    s.src = r.src, i.classList.remove("hidden");
  }), i.addEventListener("click", () => {
    i.classList.add("hidden");
  }), e.addEventListener("dragenter", c, false), e.addEventListener("dragover", c, false), e.addEventListener("dragleave", d, false), e.addEventListener("drop", B, false);
  function c(l) {
    e.style.borderColor = "#646cff", e.style.backgroundColor = "#1a1a1a";
  }
  function d(l) {
    e.style.borderColor = "#444", e.style.backgroundColor = "transparent";
  }
  function B(l) {
    d();
    const g = l.dataTransfer.files;
    A(g);
  }
  function A(l) {
    l.length > 0 && (console.log("Processing file:", l[0].name), x(l[0]));
  }
  async function x(l) {
    if (!l.type.startsWith("image/")) {
      alert("Please drop an image file.");
      return;
    }
    const _ = performance.now();
    e.innerHTML = "<p>Processing...</p>";
    try {
      const g = await l.arrayBuffer(), M = new Uint8Array(g), h = parseInt(document.getElementById("width").value) || 300, E = parseInt(document.getElementById("height").value) || 300, L = document.getElementById("grayscale").checked;
      console.log(`Processing with: ${h}x${E}, Grayscale: ${L}`);
      const W = R(M, h, E, L), D = (performance.now() - _).toFixed(2), O = new Blob([W], { type: "image/png" }), v = URL.createObjectURL(O);
      r.src = v, n.href = v, o.textContent = `Processed in ${D} ms (Original: ${(l.size / 1024 / 1024).toFixed(2)} MB)`, t.classList.remove("hidden"), e.innerHTML = "<p>Drag & Drop Image Here</p>";
    } catch (g) {
      console.error("Error processing image:", g), alert("Failed to process image. See console for details."), e.innerHTML = "<p>Error processing image</p>";
    }
  }
}
$();
