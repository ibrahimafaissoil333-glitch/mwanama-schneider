import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);

// api/_lib/http.js
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
function send(res, status, obj, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  for (const [k, v2] of Object.entries(headers)) res.setHeader(k, v2);
  res.end(JSON.stringify(obj));
}
async function body(req, limit = 25e5) {
  if (req.body !== void 0 && req.body !== null && typeof req.body === "object" && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === "string") return req.body ? JSON.parse(req.body) : {};
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw new HttpError(413, "Envoi trop volumineux");
    chunks.push(c);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, "Donn\xE9es illisibles");
  }
}
function handler(methods, fn) {
  return async (req, res) => {
    try {
      if (!methods.includes(req.method)) throw new HttpError(405, "M\xE9thode non autoris\xE9e");
      await fn(req, res);
    } catch (e) {
      const status = e.status || 500;
      if (status >= 500) console.error(e);
      if (!res.headersSent) send(res, status, { error: status >= 500 ? "Erreur du serveur, r\xE9essayez dans un instant." : e.message });
    }
  };
}
function cookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].trim() || "inconnu";
}
function origin(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
  const proto = req.headers["x-forwarded-proto"] || (String(host).startsWith("localhost") || String(host).startsWith("127.") ? "http" : "https");
  return `${String(proto).split(",")[0]}://${host}`;
}
function query(req) {
  return new URL(req.url, "http://x").searchParams;
}
function str(v2, max, { required = false, label = "Champ" } = {}) {
  const s = v2 === void 0 || v2 === null ? "" : String(v2).trim();
  if (required && !s) throw new HttpError(400, `${label} obligatoire`);
  if (s.length > max) throw new HttpError(400, `${label} trop long (${max} caract\xE8res maximum)`);
  return s;
}
function int(v2, min, max, label = "Nombre") {
  const n = Number(v2);
  if (!Number.isInteger(n) || n < min || n > max) throw new HttpError(400, `${label} invalide`);
  return n;
}
function money(v2, label = "Prix", nullable = false) {
  if (nullable && (v2 === null || v2 === void 0 || v2 === "")) return null;
  const n = Math.round(Number(v2) * 100) / 100;
  if (!Number.isFinite(n) || n < 0 || n > 1e5) throw new HttpError(400, `${label} invalide`);
  return n;
}
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var DATE = /^\d{4}-\d{2}-\d{2}$/;
var TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
function normPhone(p) {
  let d2 = String(p || "").replace(/\D/g, "");
  if (d2.startsWith("00")) d2 = d2.slice(2);
  if (d2.length === 10 && d2[0] === "0") d2 = "33" + d2.slice(1);
  return d2;
}
function dataUrlImage(v2, maxBytes = 15e5) {
  const m = /^data:(image\/(jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(v2 || ""));
  if (!m) throw new HttpError(400, "Image invalide (JPEG, PNG ou WebP)");
  if (m[3].length * 0.75 > maxBytes) throw new HttpError(413, "Image trop lourde");
  return { mime: m[1], b64: m[3] };
}
function parisNow() {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(/* @__PURE__ */ new Date()).map((x2) => [x2.type, x2.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

// node_modules/@neondatabase/serverless/index.mjs
var Ro = Object.create;
var Ie = Object.defineProperty;
var Lo = Object.getOwnPropertyDescriptor;
var Bo = Object.getOwnPropertyNames;
var Fo = Object.getPrototypeOf;
var Mo = Object.prototype.hasOwnProperty;
var ko = (r, e, t) => e in r ? Ie(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t;
var a = (r, e) => Ie(r, "name", { value: e, configurable: true });
var K = (r, e, t) => () => {
  if (t) throw t[0];
  try {
    return r && (e = r(r = 0)), e;
  } catch (n) {
    throw t = [n], n;
  }
};
var T = (r, e) => () => {
  try {
    return e || r((e = { exports: {} }).exports, e), e.exports;
  } catch (t) {
    throw e = 0, t;
  }
};
var se = (r, e) => {
  for (var t in e) Ie(r, t, { get: e[t], enumerable: true });
};
var Dn = (r, e, t, n) => {
  if (e && typeof e == "object" || typeof e == "function") for (let i of Bo(e)) !Mo.call(r, i) && i !== t && Ie(r, i, { get: () => e[i], enumerable: !(n = Lo(e, i)) || n.enumerable });
  return r;
};
var we = (r, e, t) => (t = r != null ? Ro(Fo(r)) : {}, Dn(e || !r || !r.__esModule ? Ie(t, "default", { value: r, enumerable: true }) : t, r));
var O = (r) => Dn(Ie({}, "__esModule", { value: true }), r);
var E = (r, e, t) => ko(r, typeof e != "symbol" ? e + "" : e, t);
var Nn = T((lt) => {
  "use strict";
  h();
  lt.byteLength = Uo;
  lt.toByteArray = Qo;
  lt.fromByteArray = Wo;
  var le = [], X = [], Oo = typeof Uint8Array < "u" ? Uint8Array : Array, qt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (Ae = 0, Qn = qt.length; Ae < Qn; ++Ae) le[Ae] = qt[Ae], X[qt.charCodeAt(Ae)] = Ae;
  var Ae, Qn;
  X[45] = 62;
  X[95] = 63;
  function qn(r) {
    var e = r.length;
    if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var t = r.indexOf("=");
    t === -1 && (t = e);
    var n = t === e ? 0 : 4 - t % 4;
    return [t, n];
  }
  a(qn, "getLens");
  function Uo(r) {
    var e = qn(r), t = e[0], n = e[1];
    return (t + n) * 3 / 4 - n;
  }
  a(Uo, "byteLength");
  function Do(r, e, t) {
    return (e + t) * 3 / 4 - t;
  }
  a(Do, "_byteLength");
  function Qo(r) {
    var e, t = qn(r), n = t[0], i = t[1], s = new Oo(Do(r, n, i)), o = 0, u = i > 0 ? n - 4 : n, c;
    for (c = 0; c < u; c += 4) e = X[r.charCodeAt(c)] << 18 | X[r.charCodeAt(c + 1)] << 12 | X[r.charCodeAt(c + 2)] << 6 | X[r.charCodeAt(
      c + 3
    )], s[o++] = e >> 16 & 255, s[o++] = e >> 8 & 255, s[o++] = e & 255;
    return i === 2 && (e = X[r.charCodeAt(c)] << 2 | X[r.charCodeAt(
      c + 1
    )] >> 4, s[o++] = e & 255), i === 1 && (e = X[r.charCodeAt(c)] << 10 | X[r.charCodeAt(c + 1)] << 4 | X[r.charCodeAt(c + 2)] >> 2, s[o++] = e >> 8 & 255, s[o++] = e & 255), s;
  }
  a(Qo, "toByteArray");
  function qo(r) {
    return le[r >> 18 & 63] + le[r >> 12 & 63] + le[r >> 6 & 63] + le[r & 63];
  }
  a(qo, "tripletToBase64");
  function No(r, e, t) {
    for (var n, i = [], s = e; s < t; s += 3) n = (r[s] << 16 & 16711680) + (r[s + 1] << 8 & 65280) + (r[s + 2] & 255), i.push(qo(n));
    return i.join("");
  }
  a(No, "encodeChunk");
  function Wo(r) {
    for (var e, t = r.length, n = t % 3, i = [], s = 16383, o = 0, u = t - n; o < u; o += s) i.push(No(r, o, o + s > u ? u : o + s));
    return n === 1 ? (e = r[t - 1], i.push(le[e >> 2] + le[e << 4 & 63] + "==")) : n === 2 && (e = (r[t - 2] << 8) + r[t - 1], i.push(le[e >> 10] + le[e >> 4 & 63] + le[e << 2 & 63] + "=")), i.join("");
  }
  a(Wo, "fromByteArray");
});
var Wn = T((Nt) => {
  h();
  Nt.read = function(r, e, t, n, i) {
    var s, o, u = i * 8 - n - 1, c = (1 << u) - 1, l = c >> 1, f = -7, m = t ? i - 1 : 0, g = t ? -1 : 1, w = r[e + m];
    for (m += g, s = w & (1 << -f) - 1, w >>= -f, f += u; f > 0; s = s * 256 + r[e + m], m += g, f -= 8) ;
    for (o = s & (1 << -f) - 1, s >>= -f, f += n; f > 0; o = o * 256 + r[e + m], m += g, f -= 8) ;
    if (s === 0) s = 1 - l;
    else {
      if (s === c) return o ? NaN : (w ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, n), s = s - l;
    }
    return (w ? -1 : 1) * o * Math.pow(2, s - n);
  };
  Nt.write = function(r, e, t, n, i, s) {
    var o, u, c, l = s * 8 - i - 1, f = (1 << l) - 1, m = f >> 1, g = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, w = n ? 0 : s - 1, S = n ? 1 : -1, k = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (u = isNaN(e) ? 1 : 0, o = f) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), o + m >= 1 ? e += g / c : e += g * Math.pow(2, 1 - m), e * c >= 2 && (o++, c /= 2), o + m >= f ? (u = 0, o = f) : o + m >= 1 ? (u = (e * c - 1) * Math.pow(2, i), o = o + m) : (u = e * Math.pow(2, m - 1) * Math.pow(2, i), o = 0)); i >= 8; r[t + w] = u & 255, w += S, u /= 256, i -= 8) ;
    for (o = o << i | u, l += i; l > 0; r[t + w] = o & 255, w += S, o /= 256, l -= 8) ;
    r[t + w - S] |= k * 128;
  };
});
var si = T((Be) => {
  "use strict";
  h();
  var Wt = Nn(), Re = Wn(), Hn = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  Be.Buffer = p;
  Be.SlowBuffer = Vo;
  Be.INSPECT_MAX_BYTES = 50;
  var ft = 2147483647;
  Be.kMaxLength = ft;
  p.TYPED_ARRAY_SUPPORT = Ho();
  !p.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function Ho() {
    try {
      let r = new Uint8Array(1), e = { foo: a(function() {
        return 42;
      }, "foo") };
      return Object.setPrototypeOf(e, Uint8Array.prototype), Object.setPrototypeOf(r, e), r.foo() === 42;
    } catch {
      return false;
    }
  }
  a(Ho, "typedArraySupport");
  Object.defineProperty(p.prototype, "parent", { enumerable: true, get: a(function() {
    if (p.isBuffer(this)) return this.buffer;
  }, "get") });
  Object.defineProperty(p.prototype, "offset", { enumerable: true, get: a(function() {
    if (p.isBuffer(
      this
    )) return this.byteOffset;
  }, "get") });
  function pe(r) {
    if (r > ft) throw new RangeError('The value "' + r + '" is invalid for option "size"');
    let e = new Uint8Array(r);
    return Object.setPrototypeOf(e, p.prototype), e;
  }
  a(pe, "createBuffer");
  function p(r, e, t) {
    if (typeof r == "number") {
      if (typeof e == "string") throw new TypeError(
        'The "string" argument must be of type string. Received type number'
      );
      return Gt(r);
    }
    return Kn(r, e, t);
  }
  a(p, "Buffer");
  p.poolSize = 8192;
  function Kn(r, e, t) {
    if (typeof r == "string") return $o(r, e);
    if (ArrayBuffer.isView(r)) return Go(r);
    if (r == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
    if (fe(r, ArrayBuffer) || r && fe(r.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (fe(r, SharedArrayBuffer) || r && fe(
      r.buffer,
      SharedArrayBuffer
    ))) return jt(r, e, t);
    if (typeof r == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    let n = r.valueOf && r.valueOf();
    if (n != null && n !== r) return p.from(n, e, t);
    let i = Ko(r);
    if (i) return i;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof r[Symbol.toPrimitive] == "function") return p.from(r[Symbol.toPrimitive]("string"), e, t);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
  }
  a(Kn, "from");
  p.from = function(r, e, t) {
    return Kn(r, e, t);
  };
  Object.setPrototypeOf(
    p.prototype,
    Uint8Array.prototype
  );
  Object.setPrototypeOf(p, Uint8Array);
  function Vn(r) {
    if (typeof r != "number") throw new TypeError(
      '"size" argument must be of type number'
    );
    if (r < 0) throw new RangeError('The value "' + r + '" is invalid for option "size"');
  }
  a(Vn, "assertSize");
  function jo(r, e, t) {
    return Vn(r), r <= 0 ? pe(r) : e !== void 0 ? typeof t == "string" ? pe(r).fill(e, t) : pe(r).fill(e) : pe(r);
  }
  a(jo, "alloc");
  p.alloc = function(r, e, t) {
    return jo(r, e, t);
  };
  function Gt(r) {
    return Vn(r), pe(r < 0 ? 0 : Kt(r) | 0);
  }
  a(Gt, "allocUnsafe");
  p.allocUnsafe = function(r) {
    return Gt(
      r
    );
  };
  p.allocUnsafeSlow = function(r) {
    return Gt(r);
  };
  function $o(r, e) {
    if ((typeof e != "string" || e === "") && (e = "utf8"), !p.isEncoding(e)) throw new TypeError("Unknown encoding: " + e);
    let t = zn(r, e) | 0, n = pe(t), i = n.write(
      r,
      e
    );
    return i !== t && (n = n.slice(0, i)), n;
  }
  a($o, "fromString");
  function Ht(r) {
    let e = r.length < 0 ? 0 : Kt(r.length) | 0, t = pe(e);
    for (let n = 0; n < e; n += 1) t[n] = r[n] & 255;
    return t;
  }
  a(Ht, "fromArrayLike");
  function Go(r) {
    if (fe(r, Uint8Array)) {
      let e = new Uint8Array(r);
      return jt(e.buffer, e.byteOffset, e.byteLength);
    }
    return Ht(r);
  }
  a(Go, "fromArrayView");
  function jt(r, e, t) {
    if (e < 0 || r.byteLength < e) throw new RangeError('"offset" is outside of buffer bounds');
    if (r.byteLength < e + (t || 0)) throw new RangeError('"length" is outside of buffer bounds');
    let n;
    return e === void 0 && t === void 0 ? n = new Uint8Array(r) : t === void 0 ? n = new Uint8Array(r, e) : n = new Uint8Array(
      r,
      e,
      t
    ), Object.setPrototypeOf(n, p.prototype), n;
  }
  a(jt, "fromArrayBuffer");
  function Ko(r) {
    if (p.isBuffer(r)) {
      let e = Kt(r.length) | 0, t = pe(e);
      return t.length === 0 || r.copy(t, 0, 0, e), t;
    }
    if (r.length !== void 0) return typeof r.length != "number" || zt(r.length) ? pe(0) : Ht(r);
    if (r.type === "Buffer" && Array.isArray(r.data)) return Ht(r.data);
  }
  a(Ko, "fromObject");
  function Kt(r) {
    if (r >= ft) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + ft.toString(16) + " bytes");
    return r | 0;
  }
  a(Kt, "checked");
  function Vo(r) {
    return +r != r && (r = 0), p.alloc(+r);
  }
  a(Vo, "SlowBuffer");
  p.isBuffer = a(function(e) {
    return e != null && e._isBuffer === true && e !== p.prototype;
  }, "isBuffer");
  p.compare = a(function(e, t) {
    if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), fe(t, Uint8Array) && (t = p.from(t, t.offset, t.byteLength)), !p.isBuffer(e) || !p.isBuffer(t)) throw new TypeError(
      'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
    );
    if (e === t) return 0;
    let n = e.length, i = t.length;
    for (let s = 0, o = Math.min(n, i); s < o; ++s) if (e[s] !== t[s]) {
      n = e[s], i = t[s];
      break;
    }
    return n < i ? -1 : i < n ? 1 : 0;
  }, "compare");
  p.isEncoding = a(function(e) {
    switch (String(e).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return true;
      default:
        return false;
    }
  }, "isEncoding");
  p.concat = a(function(e, t) {
    if (!Array.isArray(e)) throw new TypeError(
      '"list" argument must be an Array of Buffers'
    );
    if (e.length === 0) return p.alloc(0);
    let n;
    if (t === void 0)
      for (t = 0, n = 0; n < e.length; ++n) t += e[n].length;
    let i = p.allocUnsafe(t), s = 0;
    for (n = 0; n < e.length; ++n) {
      let o = e[n];
      if (fe(o, Uint8Array)) s + o.length > i.length ? (p.isBuffer(o) || (o = p.from(o)), o.copy(i, s)) : Uint8Array.prototype.set.call(i, o, s);
      else if (p.isBuffer(o)) o.copy(i, s);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      s += o.length;
    }
    return i;
  }, "concat");
  function zn(r, e) {
    if (p.isBuffer(r)) return r.length;
    if (ArrayBuffer.isView(r) || fe(r, ArrayBuffer)) return r.byteLength;
    if (typeof r != "string") throw new TypeError(
      'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof r
    );
    let t = r.length, n = arguments.length > 2 && arguments[2] === true;
    if (!n && t === 0) return 0;
    let i = false;
    for (; ; ) switch (e) {
      case "ascii":
      case "latin1":
      case "binary":
        return t;
      case "utf8":
      case "utf-8":
        return $t(r).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return t * 2;
      case "hex":
        return t >>> 1;
      case "base64":
        return ii(r).length;
      default:
        if (i) return n ? -1 : $t(r).length;
        e = ("" + e).toLowerCase(), i = true;
    }
  }
  a(zn, "byteLength");
  p.byteLength = zn;
  function zo(r, e, t) {
    let n = false;
    if ((e === void 0 || e < 0) && (e = 0), e > this.length || ((t === void 0 || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0, e >>>= 0, t <= e)) return "";
    for (r || (r = "utf8"); ; ) switch (r) {
      case "hex":
        return sa(this, e, t);
      case "utf8":
      case "utf-8":
        return Zn(this, e, t);
      case "ascii":
        return na(this, e, t);
      case "latin1":
      case "binary":
        return ia(
          this,
          e,
          t
        );
      case "base64":
        return ta(this, e, t);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return oa(
          this,
          e,
          t
        );
      default:
        if (n) throw new TypeError("Unknown encoding: " + r);
        r = (r + "").toLowerCase(), n = true;
    }
  }
  a(
    zo,
    "slowToString"
  );
  p.prototype._isBuffer = true;
  function Ce(r, e, t) {
    let n = r[e];
    r[e] = r[t], r[t] = n;
  }
  a(Ce, "swap");
  p.prototype.swap16 = a(function() {
    let e = this.length;
    if (e % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let t = 0; t < e; t += 2) Ce(this, t, t + 1);
    return this;
  }, "swap16");
  p.prototype.swap32 = a(function() {
    let e = this.length;
    if (e % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let t = 0; t < e; t += 4) Ce(this, t, t + 3), Ce(this, t + 1, t + 2);
    return this;
  }, "swap32");
  p.prototype.swap64 = a(
    function() {
      let e = this.length;
      if (e % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let t = 0; t < e; t += 8) Ce(this, t, t + 7), Ce(this, t + 1, t + 6), Ce(this, t + 2, t + 5), Ce(this, t + 3, t + 4);
      return this;
    },
    "swap64"
  );
  p.prototype.toString = a(function() {
    let e = this.length;
    return e === 0 ? "" : arguments.length === 0 ? Zn(
      this,
      0,
      e
    ) : zo.apply(this, arguments);
  }, "toString");
  p.prototype.toLocaleString = p.prototype.toString;
  p.prototype.equals = a(function(e) {
    if (!p.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
    return this === e ? true : p.compare(this, e) === 0;
  }, "equals");
  p.prototype.inspect = a(function() {
    let e = "", t = Be.INSPECT_MAX_BYTES;
    return e = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (e += " ... "), "<Buffer " + e + ">";
  }, "inspect");
  Hn && (p.prototype[Hn] = p.prototype.inspect);
  p.prototype.compare = a(function(e, t, n, i, s) {
    if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), !p.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
    if (t === void 0 && (t = 0), n === void 0 && (n = e ? e.length : 0), i === void 0 && (i = 0), s === void 0 && (s = this.length), t < 0 || n > e.length || i < 0 || s > this.length) throw new RangeError("out of range index");
    if (i >= s && t >= n) return 0;
    if (i >= s) return -1;
    if (t >= n) return 1;
    if (t >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, this === e) return 0;
    let o = s - i, u = n - t, c = Math.min(o, u), l = this.slice(
      i,
      s
    ), f = e.slice(t, n);
    for (let m = 0; m < c; ++m) if (l[m] !== f[m]) {
      o = l[m], u = f[m];
      break;
    }
    return o < u ? -1 : u < o ? 1 : 0;
  }, "compare");
  function Yn(r, e, t, n, i) {
    if (r.length === 0) return -1;
    if (typeof t == "string" ? (n = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648 && (t = -2147483648), t = +t, zt(t) && (t = i ? 0 : r.length - 1), t < 0 && (t = r.length + t), t >= r.length) {
      if (i) return -1;
      t = r.length - 1;
    } else if (t < 0) if (i) t = 0;
    else return -1;
    if (typeof e == "string" && (e = p.from(
      e,
      n
    )), p.isBuffer(e)) return e.length === 0 ? -1 : jn(r, e, t, n, i);
    if (typeof e == "number") return e = e & 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(r, e, t) : Uint8Array.prototype.lastIndexOf.call(r, e, t) : jn(r, [e], t, n, i);
    throw new TypeError("val must be string, number or Buffer");
  }
  a(Yn, "bidirectionalIndexOf");
  function jn(r, e, t, n, i) {
    let s = 1, o = r.length, u = e.length;
    if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
      if (r.length < 2 || e.length < 2) return -1;
      s = 2, o /= 2, u /= 2, t /= 2;
    }
    function c(f, m) {
      return s === 1 ? f[m] : f.readUInt16BE(m * s);
    }
    a(c, "read");
    let l;
    if (i) {
      let f = -1;
      for (l = t; l < o; l++) if (c(r, l) === c(e, f === -1 ? 0 : l - f)) {
        if (f === -1 && (f = l), l - f + 1 === u) return f * s;
      } else f !== -1 && (l -= l - f), f = -1;
    } else for (t + u > o && (t = o - u), l = t; l >= 0; l--) {
      let f = true;
      for (let m = 0; m < u; m++) if (c(r, l + m) !== c(e, m)) {
        f = false;
        break;
      }
      if (f) return l;
    }
    return -1;
  }
  a(jn, "arrayIndexOf");
  p.prototype.includes = a(function(e, t, n) {
    return this.indexOf(
      e,
      t,
      n
    ) !== -1;
  }, "includes");
  p.prototype.indexOf = a(function(e, t, n) {
    return Yn(this, e, t, n, true);
  }, "indexOf");
  p.prototype.lastIndexOf = a(function(e, t, n) {
    return Yn(this, e, t, n, false);
  }, "lastIndexOf");
  function Yo(r, e, t, n) {
    t = Number(t) || 0;
    let i = r.length - t;
    n ? (n = Number(n), n > i && (n = i)) : n = i;
    let s = e.length;
    n > s / 2 && (n = s / 2);
    let o;
    for (o = 0; o < n; ++o) {
      let u = parseInt(e.substr(o * 2, 2), 16);
      if (zt(u)) return o;
      r[t + o] = u;
    }
    return o;
  }
  a(Yo, "hexWrite");
  function Zo(r, e, t, n) {
    return ht($t(e, r.length - t), r, t, n);
  }
  a(Zo, "utf8Write");
  function Jo(r, e, t, n) {
    return ht(la(e), r, t, n);
  }
  a(
    Jo,
    "asciiWrite"
  );
  function Xo(r, e, t, n) {
    return ht(ii(e), r, t, n);
  }
  a(Xo, "base64Write");
  function ea(r, e, t, n) {
    return ht(
      fa(e, r.length - t),
      r,
      t,
      n
    );
  }
  a(ea, "ucs2Write");
  p.prototype.write = a(function(e, t, n, i) {
    if (t === void 0) i = "utf8", n = this.length, t = 0;
    else if (n === void 0 && typeof t == "string") i = t, n = this.length, t = 0;
    else if (isFinite(t))
      t = t >>> 0, isFinite(n) ? (n = n >>> 0, i === void 0 && (i = "utf8")) : (i = n, n = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    let s = this.length - t;
    if ((n === void 0 || n > s) && (n = s), e.length > 0 && (n < 0 || t < 0) || t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    i || (i = "utf8");
    let o = false;
    for (; ; ) switch (i) {
      case "hex":
        return Yo(this, e, t, n);
      case "utf8":
      case "utf-8":
        return Zo(this, e, t, n);
      case "ascii":
      case "latin1":
      case "binary":
        return Jo(this, e, t, n);
      case "base64":
        return Xo(this, e, t, n);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return ea(this, e, t, n);
      default:
        if (o) throw new TypeError("Unknown encoding: " + i);
        i = ("" + i).toLowerCase(), o = true;
    }
  }, "write");
  p.prototype.toJSON = a(function() {
    return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
  }, "toJSON");
  function ta(r, e, t) {
    return e === 0 && t === r.length ? Wt.fromByteArray(r) : Wt.fromByteArray(r.slice(e, t));
  }
  a(ta, "base64Slice");
  function Zn(r, e, t) {
    t = Math.min(r.length, t);
    let n = [], i = e;
    for (; i < t; ) {
      let s = r[i], o = null, u = s > 239 ? 4 : s > 223 ? 3 : s > 191 ? 2 : 1;
      if (i + u <= t) {
        let c, l, f, m;
        switch (u) {
          case 1:
            s < 128 && (o = s);
            break;
          case 2:
            c = r[i + 1], (c & 192) === 128 && (m = (s & 31) << 6 | c & 63, m > 127 && (o = m));
            break;
          case 3:
            c = r[i + 1], l = r[i + 2], (c & 192) === 128 && (l & 192) === 128 && (m = (s & 15) << 12 | (c & 63) << 6 | l & 63, m > 2047 && (m < 55296 || m > 57343) && (o = m));
            break;
          case 4:
            c = r[i + 1], l = r[i + 2], f = r[i + 3], (c & 192) === 128 && (l & 192) === 128 && (f & 192) === 128 && (m = (s & 15) << 18 | (c & 63) << 12 | (l & 63) << 6 | f & 63, m > 65535 && m < 1114112 && (o = m));
        }
      }
      o === null ? (o = 65533, u = 1) : o > 65535 && (o -= 65536, n.push(o >>> 10 & 1023 | 55296), o = 56320 | o & 1023), n.push(o), i += u;
    }
    return ra(n);
  }
  a(Zn, "utf8Slice");
  var $n = 4096;
  function ra(r) {
    let e = r.length;
    if (e <= $n) return String.fromCharCode.apply(String, r);
    let t = "", n = 0;
    for (; n < e; ) t += String.fromCharCode.apply(String, r.slice(n, n += $n));
    return t;
  }
  a(ra, "decodeCodePointsArray");
  function na(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i) n += String.fromCharCode(r[i] & 127);
    return n;
  }
  a(na, "asciiSlice");
  function ia(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i) n += String.fromCharCode(r[i]);
    return n;
  }
  a(ia, "latin1Slice");
  function sa(r, e, t) {
    let n = r.length;
    (!e || e < 0) && (e = 0), (!t || t < 0 || t > n) && (t = n);
    let i = "";
    for (let s = e; s < t; ++s) i += ha[r[s]];
    return i;
  }
  a(sa, "hexSlice");
  function oa(r, e, t) {
    let n = r.slice(e, t), i = "";
    for (let s = 0; s < n.length - 1; s += 2) i += String.fromCharCode(n[s] + n[s + 1] * 256);
    return i;
  }
  a(oa, "utf16leSlice");
  p.prototype.slice = a(function(e, t) {
    let n = this.length;
    e = ~~e, t = t === void 0 ? n : ~~t, e < 0 ? (e += n, e < 0 && (e = 0)) : e > n && (e = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < e && (t = e);
    let i = this.subarray(e, t);
    return Object.setPrototypeOf(i, p.prototype), i;
  }, "slice");
  function U(r, e, t) {
    if (r % 1 !== 0 || r < 0) throw new RangeError("offset is not uint");
    if (r + e > t) throw new RangeError("Trying to access beyond buffer length");
  }
  a(U, "checkOffset");
  p.prototype.readUintLE = p.prototype.readUIntLE = a(
    function(e, t, n) {
      e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
      let i = this[e], s = 1, o = 0;
      for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
      return i;
    },
    "readUIntLE"
  );
  p.prototype.readUintBE = p.prototype.readUIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(
      e,
      t,
      this.length
    );
    let i = this[e + --t], s = 1;
    for (; t > 0 && (s *= 256); ) i += this[e + --t] * s;
    return i;
  }, "readUIntBE");
  p.prototype.readUint8 = p.prototype.readUInt8 = a(
    function(e, t) {
      return e = e >>> 0, t || U(e, 1, this.length), this[e];
    },
    "readUInt8"
  );
  p.prototype.readUint16LE = p.prototype.readUInt16LE = a(function(e, t) {
    return e = e >>> 0, t || U(
      e,
      2,
      this.length
    ), this[e] | this[e + 1] << 8;
  }, "readUInt16LE");
  p.prototype.readUint16BE = p.prototype.readUInt16BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 2, this.length), this[e] << 8 | this[e + 1];
  }, "readUInt16BE");
  p.prototype.readUint32LE = p.prototype.readUInt32LE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
  }, "readUInt32LE");
  p.prototype.readUint32BE = p.prototype.readUInt32BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
  }, "readUInt32BE");
  p.prototype.readBigUInt64LE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, s = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
    return BigInt(i) + (BigInt(s) << BigInt(32));
  }, "readBigUInt64LE"));
  p.prototype.readBigUInt64BE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], s = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
    return (BigInt(i) << BigInt(
      32
    )) + BigInt(s);
  }, "readBigUInt64BE"));
  p.prototype.readIntLE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(
      e,
      t,
      this.length
    );
    let i = this[e], s = 1, o = 0;
    for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
    return s *= 128, i >= s && (i -= Math.pow(2, 8 * t)), i;
  }, "readIntLE");
  p.prototype.readIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
    let i = t, s = 1, o = this[e + --i];
    for (; i > 0 && (s *= 256); ) o += this[e + --i] * s;
    return s *= 128, o >= s && (o -= Math.pow(2, 8 * t)), o;
  }, "readIntBE");
  p.prototype.readInt8 = a(function(e, t) {
    return e = e >>> 0, t || U(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
  }, "readInt8");
  p.prototype.readInt16LE = a(function(e, t) {
    e = e >>> 0, t || U(
      e,
      2,
      this.length
    );
    let n = this[e] | this[e + 1] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16LE");
  p.prototype.readInt16BE = a(function(e, t) {
    e = e >>> 0, t || U(e, 2, this.length);
    let n = this[e + 1] | this[e] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16BE");
  p.prototype.readInt32LE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
  }, "readInt32LE");
  p.prototype.readInt32BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
  }, "readInt32BE");
  p.prototype.readBigInt64LE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
    return (BigInt(i) << BigInt(
      32
    )) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
  }, "readBigInt64LE"));
  p.prototype.readBigInt64BE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
    return (BigInt(i) << BigInt(32)) + BigInt(
      this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n
    );
  }, "readBigInt64BE"));
  p.prototype.readFloatLE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), Re.read(this, e, true, 23, 4);
  }, "readFloatLE");
  p.prototype.readFloatBE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), Re.read(this, e, false, 23, 4);
  }, "readFloatBE");
  p.prototype.readDoubleLE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 8, this.length), Re.read(this, e, true, 52, 8);
  }, "readDoubleLE");
  p.prototype.readDoubleBE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 8, this.length), Re.read(
      this,
      e,
      false,
      52,
      8
    );
  }, "readDoubleBE");
  function V(r, e, t, n, i, s) {
    if (!p.isBuffer(r)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (e > i || e < s) throw new RangeError('"value" argument is out of bounds');
    if (t + n > r.length) throw new RangeError("Index out of range");
  }
  a(V, "checkInt");
  p.prototype.writeUintLE = p.prototype.writeUIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      V(
        this,
        e,
        t,
        n,
        u,
        0
      );
    }
    let s = 1, o = 0;
    for (this[t] = e & 255; ++o < n && (s *= 256); ) this[t + o] = e / s & 255;
    return t + n;
  }, "writeUIntLE");
  p.prototype.writeUintBE = p.prototype.writeUIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      V(this, e, t, n, u, 0);
    }
    let s = n - 1, o = 1;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) this[t + s] = e / o & 255;
    return t + n;
  }, "writeUIntBE");
  p.prototype.writeUint8 = p.prototype.writeUInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
  }, "writeUInt8");
  p.prototype.writeUint16LE = p.prototype.writeUInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeUInt16LE");
  p.prototype.writeUint16BE = p.prototype.writeUInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeUInt16BE");
  p.prototype.writeUint32LE = p.prototype.writeUInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
  }, "writeUInt32LE");
  p.prototype.writeUint32BE = p.prototype.writeUInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeUInt32BE");
  function Jn(r, e, t, n, i) {
    ni(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, t;
  }
  a(Jn, "wrtBigUInt64LE");
  function Xn(r, e, t, n, i) {
    ni(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t + 7] = s, s = s >> 8, r[t + 6] = s, s = s >> 8, r[t + 5] = s, s = s >> 8, r[t + 4] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t + 3] = o, o = o >> 8, r[t + 2] = o, o = o >> 8, r[t + 1] = o, o = o >> 8, r[t] = o, t + 8;
  }
  a(Xn, "wrtBigUInt64BE");
  p.prototype.writeBigUInt64LE = be(a(function(e, t = 0) {
    return Jn(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
  }, "writeBigUInt64LE"));
  p.prototype.writeBigUInt64BE = be(a(function(e, t = 0) {
    return Xn(this, e, t, BigInt(0), BigInt(
      "0xffffffffffffffff"
    ));
  }, "writeBigUInt64BE"));
  p.prototype.writeIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(2, 8 * n - 1);
      V(this, e, t, n, c - 1, -c);
    }
    let s = 0, o = 1, u = 0;
    for (this[t] = e & 255; ++s < n && (o *= 256); )
      e < 0 && u === 0 && this[t + s - 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntLE");
  p.prototype.writeIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(2, 8 * n - 1);
      V(this, e, t, n, c - 1, -c);
    }
    let s = n - 1, o = 1, u = 0;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) e < 0 && u === 0 && this[t + s + 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntBE");
  p.prototype.writeInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
  }, "writeInt8");
  p.prototype.writeInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeInt16LE");
  p.prototype.writeInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeInt16BE");
  p.prototype.writeInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      2147483647,
      -2147483648
    ), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
  }, "writeInt32LE");
  p.prototype.writeInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      2147483647,
      -2147483648
    ), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeInt32BE");
  p.prototype.writeBigInt64LE = be(a(function(e, t = 0) {
    return Jn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  }, "writeBigInt64LE"));
  p.prototype.writeBigInt64BE = be(
    a(function(e, t = 0) {
      return Xn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }, "writeBigInt64BE")
  );
  function ei(r, e, t, n, i, s) {
    if (t + n > r.length) throw new RangeError("Index out of range");
    if (t < 0) throw new RangeError("Index out of range");
  }
  a(ei, "checkIEEE754");
  function ti(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || ei(r, e, t, 4, 34028234663852886e22, -34028234663852886e22), Re.write(r, e, t, n, 23, 4), t + 4;
  }
  a(
    ti,
    "writeFloat"
  );
  p.prototype.writeFloatLE = a(function(e, t, n) {
    return ti(this, e, t, true, n);
  }, "writeFloatLE");
  p.prototype.writeFloatBE = a(function(e, t, n) {
    return ti(this, e, t, false, n);
  }, "writeFloatBE");
  function ri(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || ei(r, e, t, 8, 17976931348623157e292, -17976931348623157e292), Re.write(
      r,
      e,
      t,
      n,
      52,
      8
    ), t + 8;
  }
  a(ri, "writeDouble");
  p.prototype.writeDoubleLE = a(function(e, t, n) {
    return ri(this, e, t, true, n);
  }, "writeDoubleLE");
  p.prototype.writeDoubleBE = a(function(e, t, n) {
    return ri(this, e, t, false, n);
  }, "writeDoubleBE");
  p.prototype.copy = a(function(e, t, n, i) {
    if (!p.isBuffer(e)) throw new TypeError("argument should be a Buffer");
    if (n || (n = 0), !i && i !== 0 && (i = this.length), t >= e.length && (t = e.length), t || (t = 0), i > 0 && i < n && (i = n), i === n || e.length === 0 || this.length === 0) return 0;
    if (t < 0) throw new RangeError("targetStart out of bounds");
    if (n < 0 || n >= this.length) throw new RangeError("Index out of range");
    if (i < 0) throw new RangeError("sourceEnd out of bounds");
    i > this.length && (i = this.length), e.length - t < i - n && (i = e.length - t + n);
    let s = i - n;
    return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, i) : Uint8Array.prototype.set.call(e, this.subarray(n, i), t), s;
  }, "copy");
  p.prototype.fill = a(function(e, t, n, i) {
    if (typeof e == "string") {
      if (typeof t == "string" ? (i = t, t = 0, n = this.length) : typeof n == "string" && (i = n, n = this.length), i !== void 0 && typeof i != "string") throw new TypeError("encoding must be a string");
      if (typeof i == "string" && !p.isEncoding(i)) throw new TypeError(
        "Unknown encoding: " + i
      );
      if (e.length === 1) {
        let o = e.charCodeAt(0);
        (i === "utf8" && o < 128 || i === "latin1") && (e = o);
      }
    } else typeof e == "number" ? e = e & 255 : typeof e == "boolean" && (e = Number(e));
    if (t < 0 || this.length < t || this.length < n) throw new RangeError("Out of range index");
    if (n <= t) return this;
    t = t >>> 0, n = n === void 0 ? this.length : n >>> 0, e || (e = 0);
    let s;
    if (typeof e == "number") for (s = t; s < n; ++s) this[s] = e;
    else {
      let o = p.isBuffer(e) ? e : p.from(
        e,
        i
      ), u = o.length;
      if (u === 0) throw new TypeError('The value "' + e + '" is invalid for argument "value"');
      for (s = 0; s < n - t; ++s) this[s + t] = o[s % u];
    }
    return this;
  }, "fill");
  var Pe = {};
  function Vt(r, e, t) {
    var n;
    Pe[r] = (n = class extends t {
      constructor() {
        super(), Object.defineProperty(this, "message", { value: e.apply(this, arguments), writable: true, configurable: true }), this.name = `${this.name} [${r}]`, this.stack, delete this.name;
      }
      get code() {
        return r;
      }
      set code(s) {
        Object.defineProperty(
          this,
          "code",
          { configurable: true, enumerable: true, value: s, writable: true }
        );
      }
      toString() {
        return `${this.name} [${r}]: ${this.message}`;
      }
    }, a(n, "NodeError"), n);
  }
  a(Vt, "E");
  Vt("ERR_BUFFER_OUT_OF_BOUNDS", function(r) {
    return r ? `${r} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
  }, RangeError);
  Vt(
    "ERR_INVALID_ARG_TYPE",
    function(r, e) {
      return `The "${r}" argument must be of type number. Received type ${typeof e}`;
    },
    TypeError
  );
  Vt("ERR_OUT_OF_RANGE", function(r, e, t) {
    let n = `The value of "${r}" is out of range.`, i = t;
    return Number.isInteger(t) && Math.abs(t) > 2 ** 32 ? i = Gn(String(t)) : typeof t == "bigint" && (i = String(
      t
    ), (t > BigInt(2) ** BigInt(32) || t < -(BigInt(2) ** BigInt(32))) && (i = Gn(i)), i += "n"), n += ` It must be ${e}. Received ${i}`, n;
  }, RangeError);
  function Gn(r) {
    let e = "", t = r.length, n = r[0] === "-" ? 1 : 0;
    for (; t >= n + 4; t -= 3) e = `_${r.slice(t - 3, t)}${e}`;
    return `${r.slice(0, t)}${e}`;
  }
  a(Gn, "addNumericalSeparator");
  function aa(r, e, t) {
    Le(e, "offset"), (r[e] === void 0 || r[e + t] === void 0) && We(e, r.length - (t + 1));
  }
  a(aa, "checkBounds");
  function ni(r, e, t, n, i, s) {
    if (r > t || r < e) {
      let o = typeof e == "bigint" ? "n" : "", u;
      throw s > 3 ? e === 0 || e === BigInt(0) ? u = `>= 0${o} and < 2${o} ** ${(s + 1) * 8}${o}` : u = `>= -(2${o} ** ${(s + 1) * 8 - 1}${o}) and < 2 ** ${(s + 1) * 8 - 1}${o}` : u = `>= ${e}${o} and <= ${t}${o}`, new Pe.ERR_OUT_OF_RANGE("value", u, r);
    }
    aa(n, i, s);
  }
  a(ni, "checkIntBI");
  function Le(r, e) {
    if (typeof r != "number") throw new Pe.ERR_INVALID_ARG_TYPE(e, "number", r);
  }
  a(Le, "validateNumber");
  function We(r, e, t) {
    throw Math.floor(r) !== r ? (Le(r, t), new Pe.ERR_OUT_OF_RANGE(t || "offset", "an integer", r)) : e < 0 ? new Pe.ERR_BUFFER_OUT_OF_BOUNDS() : new Pe.ERR_OUT_OF_RANGE(t || "offset", `>= ${t ? 1 : 0} and <= ${e}`, r);
  }
  a(We, "boundsError");
  var ua = /[^+/0-9A-Za-z-_]/g;
  function ca(r) {
    if (r = r.split("=")[0], r = r.trim().replace(ua, ""), r.length < 2) return "";
    for (; r.length % 4 !== 0; ) r = r + "=";
    return r;
  }
  a(ca, "base64clean");
  function $t(r, e) {
    e = e || 1 / 0;
    let t, n = r.length, i = null, s = [];
    for (let o = 0; o < n; ++o) {
      if (t = r.charCodeAt(o), t > 55295 && t < 57344) {
        if (!i) {
          if (t > 56319) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          } else if (o + 1 === n) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          }
          i = t;
          continue;
        }
        if (t < 56320) {
          (e -= 3) > -1 && s.push(239, 191, 189), i = t;
          continue;
        }
        t = (i - 55296 << 10 | t - 56320) + 65536;
      } else i && (e -= 3) > -1 && s.push(239, 191, 189);
      if (i = null, t < 128) {
        if ((e -= 1) < 0) break;
        s.push(t);
      } else if (t < 2048) {
        if ((e -= 2) < 0) break;
        s.push(t >> 6 | 192, t & 63 | 128);
      } else if (t < 65536) {
        if ((e -= 3) < 0) break;
        s.push(t >> 12 | 224, t >> 6 & 63 | 128, t & 63 | 128);
      } else if (t < 1114112) {
        if ((e -= 4) < 0) break;
        s.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, t & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return s;
  }
  a($t, "utf8ToBytes");
  function la(r) {
    let e = [];
    for (let t = 0; t < r.length; ++t) e.push(r.charCodeAt(t) & 255);
    return e;
  }
  a(
    la,
    "asciiToBytes"
  );
  function fa(r, e) {
    let t, n, i, s = [];
    for (let o = 0; o < r.length && !((e -= 2) < 0); ++o) t = r.charCodeAt(
      o
    ), n = t >> 8, i = t % 256, s.push(i), s.push(n);
    return s;
  }
  a(fa, "utf16leToBytes");
  function ii(r) {
    return Wt.toByteArray(
      ca(r)
    );
  }
  a(ii, "base64ToBytes");
  function ht(r, e, t, n) {
    let i;
    for (i = 0; i < n && !(i + t >= e.length || i >= r.length); ++i)
      e[i + t] = r[i];
    return i;
  }
  a(ht, "blitBuffer");
  function fe(r, e) {
    return r instanceof e || r != null && r.constructor != null && r.constructor.name != null && r.constructor.name === e.name;
  }
  a(fe, "isInstance");
  function zt(r) {
    return r !== r;
  }
  a(zt, "numberIsNaN");
  var ha = function() {
    let r = "0123456789abcdef", e = new Array(256);
    for (let t = 0; t < 16; ++t) {
      let n = t * 16;
      for (let i = 0; i < 16; ++i) e[n + i] = r[t] + r[i];
    }
    return e;
  }();
  function be(r) {
    return typeof BigInt > "u" ? pa : r;
  }
  a(be, "defineBigIntMethod");
  function pa() {
    throw new Error("BigInt not supported");
  }
  a(pa, "BufferBigIntNotDefined");
});
var b;
var x;
var v;
var d;
var y;
var h = K(() => {
  "use strict";
  b = globalThis, x = globalThis.setImmediate ?? ((r) => setTimeout(r, 0)), v = globalThis.clearImmediate ?? ((r) => clearTimeout(r)), d = typeof globalThis.Buffer == "function" && typeof globalThis.Buffer.allocUnsafe == "function" ? globalThis.Buffer : si().Buffer, y = globalThis.process ?? {};
  y.env ?? (y.env = {});
  try {
    y.nextTick(() => {
    });
  } catch {
    let e = Promise.resolve();
    y.nextTick = e.then.bind(e);
  }
});
var ve = T((Af, Xt) => {
  "use strict";
  h();
  var Fe = typeof Reflect == "object" ? Reflect : null, yi = Fe && typeof Fe.apply == "function" ? Fe.apply : a(function(e, t, n) {
    return Function.prototype.apply.call(e, t, n);
  }, "ReflectApply"), bt;
  Fe && typeof Fe.ownKeys == "function" ? bt = Fe.ownKeys : Object.getOwnPropertySymbols ? bt = a(function(e) {
    return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
  }, "ReflectOwnKeys") : bt = a(function(e) {
    return Object.getOwnPropertyNames(e);
  }, "ReflectOwnKeys");
  function Pa(r) {
    console && console.warn && console.warn(r);
  }
  a(
    Pa,
    "ProcessEmitWarning"
  );
  var gi = Number.isNaN || a(function(e) {
    return e !== e;
  }, "NumberIsNaN");
  function P() {
    P.init.call(this);
  }
  a(P, "EventEmitter");
  Xt.exports = P;
  Xt.exports.once = Fa;
  P.EventEmitter = P;
  P.prototype._events = void 0;
  P.prototype._eventsCount = 0;
  P.prototype._maxListeners = void 0;
  var mi = 10;
  function xt(r) {
    if (typeof r != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof r);
  }
  a(xt, "checkListener");
  Object.defineProperty(P, "defaultMaxListeners", { enumerable: true, get: a(function() {
    return mi;
  }, "get"), set: a(
    function(r) {
      if (typeof r != "number" || r < 0 || gi(r)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + r + ".");
      mi = r;
    },
    "set"
  ) });
  P.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  };
  P.prototype.setMaxListeners = a(function(e) {
    if (typeof e != "number" || e < 0 || gi(e)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
    return this._maxListeners = e, this;
  }, "setMaxListeners");
  function wi(r) {
    return r._maxListeners === void 0 ? P.defaultMaxListeners : r._maxListeners;
  }
  a(wi, "_getMaxListeners");
  P.prototype.getMaxListeners = a(function() {
    return wi(this);
  }, "getMaxListeners");
  P.prototype.emit = a(function(e) {
    for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
    var i = e === "error", s = this._events;
    if (s !== void 0) i = i && s.error === void 0;
    else if (!i) return false;
    if (i) {
      var o;
      if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
      var u = new Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
      throw u.context = o, u;
    }
    var c = s[e];
    if (c === void 0) return false;
    if (typeof c == "function") yi(c, this, t);
    else for (var l = c.length, f = Ei(c, l), n = 0; n < l; ++n) yi(f[n], this, t);
    return true;
  }, "emit");
  function bi(r, e, t, n) {
    var i, s, o;
    if (xt(
      t
    ), s = r._events, s === void 0 ? (s = r._events = /* @__PURE__ */ Object.create(null), r._eventsCount = 0) : (s.newListener !== void 0 && (r.emit("newListener", e, t.listener ? t.listener : t), s = r._events), o = s[e]), o === void 0) o = s[e] = t, ++r._eventsCount;
    else if (typeof o == "function" ? o = s[e] = n ? [t, o] : [o, t] : n ? o.unshift(t) : o.push(t), i = wi(r), i > 0 && o.length > i && !o.warned) {
      o.warned = true;
      var u = new Error("Possible EventEmitter memory leak detected. " + o.length + " " + String(e) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      u.name = "MaxListenersExceededWarning", u.emitter = r, u.type = e, u.count = o.length, Pa(u);
    }
    return r;
  }
  a(bi, "_addListener");
  P.prototype.addListener = a(function(e, t) {
    return bi(this, e, t, false);
  }, "addListener");
  P.prototype.on = P.prototype.addListener;
  P.prototype.prependListener = a(function(e, t) {
    return bi(this, e, t, true);
  }, "prependListener");
  function Ra() {
    if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = true, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  a(Ra, "onceWrapper");
  function xi(r, e, t) {
    var n = {
      fired: false,
      wrapFn: void 0,
      target: r,
      type: e,
      listener: t
    }, i = Ra.bind(n);
    return i.listener = t, n.wrapFn = i, i;
  }
  a(xi, "_onceWrap");
  P.prototype.once = a(function(e, t) {
    return xt(t), this.on(e, xi(this, e, t)), this;
  }, "once");
  P.prototype.prependOnceListener = a(function(e, t) {
    return xt(t), this.prependListener(e, xi(this, e, t)), this;
  }, "prependOnceListener");
  P.prototype.removeListener = a(function(e, t) {
    var n, i, s, o, u;
    if (xt(t), i = this._events, i === void 0) return this;
    if (n = i[e], n === void 0) return this;
    if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete i[e], i.removeListener && this.emit("removeListener", e, n.listener || t));
    else if (typeof n != "function") {
      for (s = -1, o = n.length - 1; o >= 0; o--) if (n[o] === t || n[o].listener === t) {
        u = n[o].listener, s = o;
        break;
      }
      if (s < 0) return this;
      s === 0 ? n.shift() : La(n, s), n.length === 1 && (i[e] = n[0]), i.removeListener !== void 0 && this.emit("removeListener", e, u || t);
    }
    return this;
  }, "removeListener");
  P.prototype.off = P.prototype.removeListener;
  P.prototype.removeAllListeners = a(function(e) {
    var t, n, i;
    if (n = this._events, n === void 0) return this;
    if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete n[e]), this;
    if (arguments.length === 0) {
      var s = Object.keys(n), o;
      for (i = 0; i < s.length; ++i) o = s[i], o !== "removeListener" && this.removeAllListeners(
        o
      );
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (t = n[e], typeof t == "function") this.removeListener(e, t);
    else if (t !== void 0) for (i = t.length - 1; i >= 0; i--) this.removeListener(e, t[i]);
    return this;
  }, "removeAllListeners");
  function vi(r, e, t) {
    var n = r._events;
    if (n === void 0) return [];
    var i = n[e];
    return i === void 0 ? [] : typeof i == "function" ? t ? [i.listener || i] : [i] : t ? Ba(i) : Ei(i, i.length);
  }
  a(vi, "_listeners");
  P.prototype.listeners = a(function(e) {
    return vi(this, e, true);
  }, "listeners");
  P.prototype.rawListeners = a(function(e) {
    return vi(this, e, false);
  }, "rawListeners");
  P.listenerCount = function(r, e) {
    return typeof r.listenerCount == "function" ? r.listenerCount(e) : Si.call(r, e);
  };
  P.prototype.listenerCount = Si;
  function Si(r) {
    var e = this._events;
    if (e !== void 0) {
      var t = e[r];
      if (typeof t == "function")
        return 1;
      if (t !== void 0) return t.length;
    }
    return 0;
  }
  a(Si, "listenerCount");
  P.prototype.eventNames = a(function() {
    return this._eventsCount > 0 ? bt(this._events) : [];
  }, "eventNames");
  function Ei(r, e) {
    for (var t = new Array(e), n = 0; n < e; ++n) t[n] = r[n];
    return t;
  }
  a(Ei, "arrayClone");
  function La(r, e) {
    for (; e + 1 < r.length; e++) r[e] = r[e + 1];
    r.pop();
  }
  a(La, "spliceOne");
  function Ba(r) {
    for (var e = new Array(r.length), t = 0; t < e.length; ++t) e[t] = r[t].listener || r[t];
    return e;
  }
  a(Ba, "unwrapListeners");
  function Fa(r, e) {
    return new Promise(function(t, n) {
      function i(o) {
        r.removeListener(e, s), n(o);
      }
      a(i, "errorListener");
      function s() {
        typeof r.removeListener == "function" && r.removeListener("error", i), t([].slice.call(arguments));
      }
      a(s, "resolver"), Ai(r, e, s, { once: true }), e !== "error" && Ma(r, i, { once: true });
    });
  }
  a(Fa, "once");
  function Ma(r, e, t) {
    typeof r.on == "function" && Ai(r, "error", e, t);
  }
  a(
    Ma,
    "addErrorHandlerIfEventEmitter"
  );
  function Ai(r, e, t, n) {
    if (typeof r.on == "function") n.once ? r.once(e, t) : r.on(e, t);
    else if (typeof r.addEventListener == "function") r.addEventListener(e, a(function i(s) {
      n.once && r.removeEventListener(e, i), t(s);
    }, "wrapListener"));
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof r);
  }
  a(Ai, "eventTargetAgnosticAddListener");
});
var Ti = {};
se(Ti, { Socket: () => de, isIP: () => ka });
function ka(r) {
  return 0;
}
var _i;
var Ci;
var A;
var de;
var Ge = K(() => {
  "use strict";
  h();
  _i = we(ve(), 1);
  a(ka, "isIP");
  Ci = /^[^.]+\./, A = class A2 extends _i.EventEmitter {
    constructor() {
      super(...arguments);
      E(this, "opts", {});
      E(this, "connecting", false);
      E(this, "pending", true);
      E(
        this,
        "writable",
        true
      );
      E(this, "encrypted", false);
      E(this, "authorized", false);
      E(this, "destroyed", false);
      E(this, "ws", null);
      E(this, "writeBuffer");
      E(this, "tlsState", 0);
      E(this, "tlsRead");
      E(this, "tlsWrite");
    }
    static get poolQueryViaFetch() {
      return A2.opts.poolQueryViaFetch ?? A2.defaults.poolQueryViaFetch;
    }
    static set poolQueryViaFetch(t) {
      A2.opts.poolQueryViaFetch = t;
    }
    static get fetchEndpoint() {
      return A2.opts.fetchEndpoint ?? A2.defaults.fetchEndpoint;
    }
    static set fetchEndpoint(t) {
      A2.opts.fetchEndpoint = t;
    }
    static get fetchConnectionCache() {
      return true;
    }
    static set fetchConnectionCache(t) {
      console.warn("The `fetchConnectionCache` option is deprecated (now always `true`)");
    }
    static get fetchFunction() {
      return A2.opts.fetchFunction ?? A2.defaults.fetchFunction;
    }
    static set fetchFunction(t) {
      A2.opts.fetchFunction = t;
    }
    static get webSocketConstructor() {
      return A2.opts.webSocketConstructor ?? A2.defaults.webSocketConstructor;
    }
    static set webSocketConstructor(t) {
      A2.opts.webSocketConstructor = t;
    }
    get webSocketConstructor() {
      return this.opts.webSocketConstructor ?? A2.webSocketConstructor;
    }
    set webSocketConstructor(t) {
      this.opts.webSocketConstructor = t;
    }
    static get wsProxy() {
      return A2.opts.wsProxy ?? A2.defaults.wsProxy;
    }
    static set wsProxy(t) {
      A2.opts.wsProxy = t;
    }
    get wsProxy() {
      return this.opts.wsProxy ?? A2.wsProxy;
    }
    set wsProxy(t) {
      this.opts.wsProxy = t;
    }
    static get coalesceWrites() {
      return A2.opts.coalesceWrites ?? A2.defaults.coalesceWrites;
    }
    static set coalesceWrites(t) {
      A2.opts.coalesceWrites = t;
    }
    get coalesceWrites() {
      return this.opts.coalesceWrites ?? A2.coalesceWrites;
    }
    set coalesceWrites(t) {
      this.opts.coalesceWrites = t;
    }
    static get useSecureWebSocket() {
      return A2.opts.useSecureWebSocket ?? A2.defaults.useSecureWebSocket;
    }
    static set useSecureWebSocket(t) {
      A2.opts.useSecureWebSocket = t;
    }
    get useSecureWebSocket() {
      return this.opts.useSecureWebSocket ?? A2.useSecureWebSocket;
    }
    set useSecureWebSocket(t) {
      this.opts.useSecureWebSocket = t;
    }
    static get forceDisablePgSSL() {
      return A2.opts.forceDisablePgSSL ?? A2.defaults.forceDisablePgSSL;
    }
    static set forceDisablePgSSL(t) {
      A2.opts.forceDisablePgSSL = t;
    }
    get forceDisablePgSSL() {
      return this.opts.forceDisablePgSSL ?? A2.forceDisablePgSSL;
    }
    set forceDisablePgSSL(t) {
      this.opts.forceDisablePgSSL = t;
    }
    static get disableSNI() {
      return A2.opts.disableSNI ?? A2.defaults.disableSNI;
    }
    static set disableSNI(t) {
      A2.opts.disableSNI = t;
    }
    get disableSNI() {
      return this.opts.disableSNI ?? A2.disableSNI;
    }
    set disableSNI(t) {
      this.opts.disableSNI = t;
    }
    static get disableWarningInBrowsers() {
      return A2.opts.disableWarningInBrowsers ?? A2.defaults.disableWarningInBrowsers;
    }
    static set disableWarningInBrowsers(t) {
      A2.opts.disableWarningInBrowsers = t;
    }
    get disableWarningInBrowsers() {
      return this.opts.disableWarningInBrowsers ?? A2.disableWarningInBrowsers;
    }
    set disableWarningInBrowsers(t) {
      this.opts.disableWarningInBrowsers = t;
    }
    static get pipelineConnect() {
      return A2.opts.pipelineConnect ?? A2.defaults.pipelineConnect;
    }
    static set pipelineConnect(t) {
      A2.opts.pipelineConnect = t;
    }
    get pipelineConnect() {
      return this.opts.pipelineConnect ?? A2.pipelineConnect;
    }
    set pipelineConnect(t) {
      this.opts.pipelineConnect = t;
    }
    static get subtls() {
      return A2.opts.subtls ?? A2.defaults.subtls;
    }
    static set subtls(t) {
      A2.opts.subtls = t;
    }
    get subtls() {
      return this.opts.subtls ?? A2.subtls;
    }
    set subtls(t) {
      this.opts.subtls = t;
    }
    static get pipelineTLS() {
      return A2.opts.pipelineTLS ?? A2.defaults.pipelineTLS;
    }
    static set pipelineTLS(t) {
      A2.opts.pipelineTLS = t;
    }
    get pipelineTLS() {
      return this.opts.pipelineTLS ?? A2.pipelineTLS;
    }
    set pipelineTLS(t) {
      this.opts.pipelineTLS = t;
    }
    static get rootCerts() {
      return A2.opts.rootCerts ?? A2.defaults.rootCerts;
    }
    static set rootCerts(t) {
      A2.opts.rootCerts = t;
    }
    get rootCerts() {
      return this.opts.rootCerts ?? A2.rootCerts;
    }
    set rootCerts(t) {
      this.opts.rootCerts = t;
    }
    wsProxyAddrForHost(t, n) {
      let i = this.wsProxy;
      if (i === void 0) throw new Error("No WebSocket proxy is configured. Please see https://github.com/neondatabase/serverless/blob/main/CONFIG.md#wsproxy-string--host-string-port-number--string--string");
      return typeof i == "function" ? i(t, n) : `${i}?address=${t}:${n}`;
    }
    setNoDelay() {
      return this;
    }
    setKeepAlive() {
      return this;
    }
    ref() {
      return this;
    }
    unref() {
      return this;
    }
    connect(t, n, i) {
      this.connecting = true, i && this.once("connect", i);
      let s = a(() => {
        this.connecting = false, this.pending = false, this.emit("connect"), this.emit("ready");
      }, "handleWebSocketOpen"), o = a((c, l = false) => {
        c.binaryType = "arraybuffer", c.addEventListener("error", (f) => {
          this.emit("error", f), this.emit("close");
        }), c.addEventListener("message", (f) => {
          if (this.tlsState === 0) {
            let m = d.from(f.data);
            this.emit("data", m);
          }
        }), c.addEventListener("close", () => {
          this.destroyed = true, this.emit("close");
        }), l ? s() : c.addEventListener("open", s);
      }, "configureWebSocket"), u;
      try {
        u = this.wsProxyAddrForHost(n, typeof t == "string" ? parseInt(t, 10) : t);
      } catch (c) {
        this.emit("error", c), this.emit("close");
        return;
      }
      try {
        let l = (this.useSecureWebSocket ? "wss:" : "ws:") + "//" + u;
        if (this.webSocketConstructor !== void 0) this.ws = new this.webSocketConstructor(l), o(this.ws);
        else try {
          this.ws = new WebSocket(l), o(this.ws);
        } catch {
          this.ws = new __unstable_WebSocket(l), o(
            this.ws
          );
        }
      } catch (c) {
        let f = (this.useSecureWebSocket ? "https:" : "http:") + "//" + u;
        fetch(f, { headers: { Upgrade: "websocket" } }).then((m) => {
          if (this.ws = m.webSocket, this.ws == null) throw c;
          this.ws.accept(), o(this.ws, true);
        }).catch((m) => {
          this.emit("error", new Error(`All attempts to open a WebSocket to connect to the database failed. Please refer to https://github.com/neondatabase/serverless/blob/main/CONFIG.md#websocketconstructor-typeof-websocket--undefined. Details: ${m}`)), this.emit("close");
        });
      }
    }
    async startTls(t) {
      if (this.subtls === void 0) throw new Error("For Postgres SSL connections, you must set `neonConfig.subtls` to the subtls library. See https://github.com/neondatabase/serverless/blob/main/CONFIG.md for more information.");
      this.tlsState = 1;
      let n = await this.subtls.TrustedCert.databaseFromPEM(this.rootCerts), i = new this.subtls.WebSocketReadQueue(this.ws), s = i.read.bind(i), o = this.rawWrite.bind(this), { read: u, write: c } = await this.subtls.startTls(t, n, s, o, { useSNI: !this.disableSNI, expectPreData: this.pipelineTLS ? new Uint8Array([83]) : void 0 });
      this.tlsRead = u, this.tlsWrite = c, this.tlsState = 2, this.encrypted = true, this.authorized = true, this.emit(
        "secureConnection",
        this
      ), this.tlsReadLoop().catch((l) => {
        this.destroyed || (this.destroyed = true, this.emit("error", l), this.ws?.close());
      });
    }
    async tlsReadLoop() {
      for (; ; ) {
        let t = await this.tlsRead();
        if (t === void 0) break;
        {
          let n = d.from(t);
          this.emit("data", n);
        }
      }
    }
    rawWrite(t) {
      if (!this.coalesceWrites) {
        this.ws && this.ws.send(t);
        return;
      }
      if (this.writeBuffer === void 0) this.writeBuffer = t, setTimeout(() => {
        this.ws && this.ws.send(this.writeBuffer), this.writeBuffer = void 0;
      }, 0);
      else {
        let n = new Uint8Array(this.writeBuffer.length + t.length);
        n.set(this.writeBuffer), n.set(t, this.writeBuffer.length), this.writeBuffer = n;
      }
    }
    write(t, n = "utf8", i = (s) => {
    }) {
      return t.length === 0 ? (i(), true) : (typeof t == "string" && (t = d.from(t, n)), this.tlsState === 0 ? (this.rawWrite(t), i()) : this.tlsState === 1 ? this.once("secureConnection", () => {
        this.write(t, n, i);
      }) : (this.tlsWrite(t), i()), true);
    }
    end(t = d.alloc(0), n = "utf8", i = () => {
    }) {
      return this.write(t, n, () => {
        this.ws?.close(), i();
      }), this;
    }
    destroy() {
      return this.destroyed = true, this.end();
    }
  };
  a(A, "Socket"), E(A, "defaults", {
    poolQueryViaFetch: false,
    fetchEndpoint: a((t, n, i) => {
      let s;
      return i?.jwtAuth ? s = t.replace(Ci, "apiauth.") : s = t.replace(Ci, "api."), "https://" + s + "/sql";
    }, "fetchEndpoint"),
    fetchConnectionCache: true,
    fetchFunction: void 0,
    webSocketConstructor: void 0,
    wsProxy: a((t) => t + "/v2", "wsProxy"),
    useSecureWebSocket: true,
    forceDisablePgSSL: true,
    coalesceWrites: true,
    pipelineConnect: "password",
    subtls: void 0,
    rootCerts: "",
    pipelineTLS: false,
    disableSNI: false,
    disableWarningInBrowsers: false
  }), E(A, "opts", {});
  de = A;
});
var tr = T((Ii) => {
  "use strict";
  h();
  Ii.parse = function(r, e) {
    return new er(r, e).parse();
  };
  var St = class St2 {
    constructor(e, t) {
      this.source = e, this.transform = t || Oa, this.position = 0, this.entries = [], this.recorded = [], this.dimension = 0;
    }
    isEof() {
      return this.position >= this.source.length;
    }
    nextCharacter() {
      var e = this.source[this.position++];
      return e === "\\" ? { value: this.source[this.position++], escaped: true } : { value: e, escaped: false };
    }
    record(e) {
      this.recorded.push(
        e
      );
    }
    newEntry(e) {
      var t;
      (this.recorded.length > 0 || e) && (t = this.recorded.join(""), t === "NULL" && !e && (t = null), t !== null && (t = this.transform(t)), this.entries.push(t), this.recorded = []);
    }
    consumeDimensions() {
      if (this.source[0] === "[") for (; !this.isEof(); ) {
        var e = this.nextCharacter();
        if (e.value === "=") break;
      }
    }
    parse(e) {
      var t, n, i;
      for (this.consumeDimensions(); !this.isEof(); ) if (t = this.nextCharacter(), t.value === "{" && !i) this.dimension++, this.dimension > 1 && (n = new St2(this.source.substr(this.position - 1), this.transform), this.entries.push(n.parse(
        true
      )), this.position += n.position - 2);
      else if (t.value === "}" && !i) {
        if (this.dimension--, !this.dimension && (this.newEntry(), e)) return this.entries;
      } else t.value === '"' && !t.escaped ? (i && this.newEntry(true), i = !i) : t.value === "," && !i ? this.newEntry() : this.record(t.value);
      if (this.dimension !== 0) throw new Error("array dimension not balanced");
      return this.entries;
    }
  };
  a(St, "ArrayParser");
  var er = St;
  function Oa(r) {
    return r;
  }
  a(Oa, "identity");
});
var rr = T((Mf, Pi) => {
  h();
  var Ua = tr();
  Pi.exports = { create: a(function(r, e) {
    return { parse: a(function() {
      return Ua.parse(r, e);
    }, "parse") };
  }, "create") };
});
var Bi = T((Uf, Li) => {
  "use strict";
  h();
  var Da = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/, Qa = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/, qa = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/, Na = /^-?infinity$/;
  Li.exports = a(function(e) {
    if (Na.test(e)) return Number(e.replace("i", "I"));
    var t = Da.exec(e);
    if (!t) return Wa(
      e
    ) || null;
    var n = !!t[8], i = parseInt(t[1], 10);
    n && (i = Ri(i));
    var s = parseInt(t[2], 10) - 1, o = t[3], u = parseInt(
      t[4],
      10
    ), c = parseInt(t[5], 10), l = parseInt(t[6], 10), f = t[7];
    f = f ? 1e3 * parseFloat(f) : 0;
    var m, g = Ha(e);
    return g != null ? (m = new Date(Date.UTC(i, s, o, u, c, l, f)), nr(i) && m.setUTCFullYear(i), g !== 0 && m.setTime(m.getTime() - g)) : (m = new Date(i, s, o, u, c, l, f), nr(i) && m.setFullYear(i)), m;
  }, "parseDate");
  function Wa(r) {
    var e = Qa.exec(r);
    if (e) {
      var t = parseInt(e[1], 10), n = !!e[4];
      n && (t = Ri(t));
      var i = parseInt(e[2], 10) - 1, s = e[3], o = new Date(t, i, s);
      return nr(
        t
      ) && o.setFullYear(t), o;
    }
  }
  a(Wa, "getDate");
  function Ha(r) {
    if (r.endsWith("+00")) return 0;
    var e = qa.exec(r.split(" ")[1]);
    if (e) {
      var t = e[1];
      if (t === "Z") return 0;
      var n = t === "-" ? -1 : 1, i = parseInt(e[2], 10) * 3600 + parseInt(
        e[3] || 0,
        10
      ) * 60 + parseInt(e[4] || 0, 10);
      return i * n * 1e3;
    }
  }
  a(Ha, "timeZoneOffset");
  function Ri(r) {
    return -(r - 1);
  }
  a(Ri, "bcYearToNegativeYear");
  function nr(r) {
    return r >= 0 && r < 100;
  }
  a(nr, "is0To99");
});
var Mi = T((qf, Fi) => {
  h();
  Fi.exports = $a;
  var ja = Object.prototype.hasOwnProperty;
  function $a(r) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var n in t) ja.call(t, n) && (r[n] = t[n]);
    }
    return r;
  }
  a($a, "extend");
});
var Ui = T((Hf, Oi) => {
  "use strict";
  h();
  var Ga = Mi();
  Oi.exports = Me;
  function Me(r) {
    if (!(this instanceof Me))
      return new Me(r);
    Ga(this, iu(r));
  }
  a(Me, "PostgresInterval");
  var Ka = [
    "seconds",
    "minutes",
    "hours",
    "days",
    "months",
    "years"
  ];
  Me.prototype.toPostgres = function() {
    var r = Ka.filter(this.hasOwnProperty, this);
    return this.milliseconds && r.indexOf("seconds") < 0 && r.push("seconds"), r.length === 0 ? "0" : r.map(function(e) {
      var t = this[e] || 0;
      return e === "seconds" && this.milliseconds && (t = (t + this.milliseconds / 1e3).toFixed(6).replace(
        /\.?0+$/,
        ""
      )), t + " " + e;
    }, this).join(" ");
  };
  var Va = { years: "Y", months: "M", days: "D", hours: "H", minutes: "M", seconds: "S" }, za = ["years", "months", "days"], Ya = ["hours", "minutes", "seconds"];
  Me.prototype.toISOString = Me.prototype.toISO = function() {
    var r = za.map(t, this).join(""), e = Ya.map(t, this).join("");
    return "P" + r + "T" + e;
    function t(n) {
      var i = this[n] || 0;
      return n === "seconds" && this.milliseconds && (i = (i + this.milliseconds / 1e3).toFixed(6).replace(
        /0+$/,
        ""
      )), i + Va[n];
    }
  };
  var ir = "([+-]?\\d+)", Za = ir + "\\s+years?", Ja = ir + "\\s+mons?", Xa = ir + "\\s+days?", eu = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?", tu = new RegExp([Za, Ja, Xa, eu].map(function(r) {
    return "(" + r + ")?";
  }).join("\\s*")), ki = { years: 2, months: 4, days: 6, hours: 9, minutes: 10, seconds: 11, milliseconds: 12 }, ru = ["hours", "minutes", "seconds", "milliseconds"];
  function nu(r) {
    var e = r + "000000".slice(r.length);
    return parseInt(
      e,
      10
    ) / 1e3;
  }
  a(nu, "parseMilliseconds");
  function iu(r) {
    if (!r) return {};
    var e = tu.exec(r), t = e[8] === "-";
    return Object.keys(ki).reduce(function(n, i) {
      var s = ki[i], o = e[s];
      return !o || (o = i === "milliseconds" ? nu(o) : parseInt(o, 10), !o) || (t && ~ru.indexOf(i) && (o *= -1), n[i] = o), n;
    }, {});
  }
  a(iu, "parse");
});
var qi = T((Gf, Qi) => {
  "use strict";
  h();
  var Di = d.from || d;
  Qi.exports = a(function(e) {
    if (/^\\x/.test(e)) return Di(
      e.substr(2),
      "hex"
    );
    for (var t = "", n = 0; n < e.length; ) if (e[n] !== "\\") t += e[n], ++n;
    else if (/[0-7]{3}/.test(e.substr(n + 1, 3))) t += String.fromCharCode(parseInt(e.substr(n + 1, 3), 8)), n += 4;
    else {
      for (var i = 1; n + i < e.length && e[n + i] === "\\"; ) i++;
      for (var s = 0; s < Math.floor(i / 2); ++s) t += "\\";
      n += Math.floor(i / 2) * 2;
    }
    return Di(t, "binary");
  }, "parseBytea");
});
var Ki = T((zf, Gi) => {
  h();
  var Ke = tr(), Ve = rr(), Et = Bi(), Wi = Ui(), Hi = qi();
  function At(r) {
    return a(function(t) {
      return t === null ? t : r(t);
    }, "nullAllowed");
  }
  a(At, "allowNull");
  function ji(r) {
    return r === null ? r : r === "TRUE" || r === "t" || r === "true" || r === "y" || r === "yes" || r === "on" || r === "1";
  }
  a(ji, "parseBool");
  function su(r) {
    return r ? Ke.parse(r, ji) : null;
  }
  a(su, "parseBoolArray");
  function ou(r) {
    return parseInt(r, 10);
  }
  a(ou, "parseBaseTenInt");
  function sr(r) {
    return r ? Ke.parse(r, At(ou)) : null;
  }
  a(sr, "parseIntegerArray");
  function au(r) {
    return r ? Ke.parse(r, At(function(e) {
      return $i(e).trim();
    })) : null;
  }
  a(au, "parseBigIntegerArray");
  var uu = a(function(r) {
    if (!r) return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = cr(t)), t;
    });
    return e.parse();
  }, "parsePointArray"), or = a(function(r) {
    if (!r) return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = parseFloat(t)), t;
    });
    return e.parse();
  }, "parseFloatArray"), ee = a(function(r) {
    if (!r) return null;
    var e = Ve.create(r);
    return e.parse();
  }, "parseStringArray"), ar = a(function(r) {
    if (!r) return null;
    var e = Ve.create(
      r,
      function(t) {
        return t !== null && (t = Et(t)), t;
      }
    );
    return e.parse();
  }, "parseDateArray"), cu = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = Wi(t)), t;
    });
    return e.parse();
  }, "parseIntervalArray"), lu = a(function(r) {
    return r ? Ke.parse(r, At(Hi)) : null;
  }, "parseByteAArray"), ur = a(function(r) {
    return parseInt(r, 10);
  }, "parseInteger"), $i = a(function(r) {
    var e = String(r);
    return /^\d+$/.test(e) ? e : r;
  }, "parseBigInteger"), Ni = a(function(r) {
    return r ? Ke.parse(r, At(JSON.parse)) : null;
  }, "parseJsonArray"), cr = a(
    function(r) {
      return r[0] !== "(" ? null : (r = r.substring(1, r.length - 1).split(","), { x: parseFloat(r[0]), y: parseFloat(
        r[1]
      ) });
    },
    "parsePoint"
  ), fu = a(function(r) {
    if (r[0] !== "<" && r[1] !== "(") return null;
    for (var e = "(", t = "", n = false, i = 2; i < r.length - 1; i++) {
      if (n || (e += r[i]), r[i] === ")") {
        n = true;
        continue;
      } else if (!n) continue;
      r[i] !== "," && (t += r[i]);
    }
    var s = cr(e);
    return s.radius = parseFloat(t), s;
  }, "parseCircle"), hu = a(function(r) {
    r(20, $i), r(21, ur), r(23, ur), r(26, ur), r(700, parseFloat), r(701, parseFloat), r(16, ji), r(1082, Et), r(1114, Et), r(1184, Et), r(
      600,
      cr
    ), r(651, ee), r(718, fu), r(1e3, su), r(1001, lu), r(1005, sr), r(1007, sr), r(1028, sr), r(1016, au), r(1017, uu), r(1021, or), r(1022, or), r(1231, or), r(1014, ee), r(1015, ee), r(1008, ee), r(1009, ee), r(1040, ee), r(1041, ee), r(
      1115,
      ar
    ), r(1182, ar), r(1185, ar), r(1186, Wi), r(1187, cu), r(17, Hi), r(114, JSON.parse.bind(JSON)), r(3802, JSON.parse.bind(JSON)), r(199, Ni), r(3807, Ni), r(3907, ee), r(2951, ee), r(791, ee), r(1183, ee), r(1270, ee);
  }, "init");
  Gi.exports = { init: hu };
});
var zi = T((Jf, Vi) => {
  "use strict";
  h();
  var z = 1e6;
  function pu(r) {
    var e = r.readInt32BE(0), t = r.readUInt32BE(
      4
    ), n = "";
    e < 0 && (e = ~e + (t === 0), t = ~t + 1 >>> 0, n = "-");
    var i = "", s, o, u, c, l, f;
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
      i = c + u + i;
    }
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
      i = c + u + i;
    }
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++) c += "0";
      i = c + u + i;
    }
    return s = e % z, o = 4294967296 * s + t, u = "" + o % z, n + u + i;
  }
  a(pu, "readInt8");
  Vi.exports = pu;
});
var es = T((th, Xi) => {
  h();
  var du = zi(), B = a(function(r, e, t, n, i) {
    t = t || 0, n = n || false, i = i || function(w, S, k) {
      return w * Math.pow(2, k) + S;
    };
    var s = t >> 3, o = a(function(w) {
      return n ? ~w & 255 : w;
    }, "inv"), u = 255, c = 8 - t % 8;
    e < c && (u = 255 << 8 - e & 255, c = e), t && (u = u >> t % 8);
    var l = 0;
    t % 8 + e >= 8 && (l = i(0, o(r[s]) & u, c));
    for (var f = e + t >> 3, m = s + 1; m < f; m++) l = i(l, o(
      r[m]
    ), 8);
    var g = (e + t) % 8;
    return g > 0 && (l = i(l, o(r[f]) >> 8 - g, g)), l;
  }, "parseBits"), Ji = a(function(r, e, t) {
    var n = Math.pow(2, t - 1) - 1, i = B(r, 1), s = B(r, t, 1);
    if (s === 0) return 0;
    var o = 1, u = a(function(l, f, m) {
      l === 0 && (l = 1);
      for (var g = 1; g <= m; g++) o /= 2, (f & 1 << m - g) > 0 && (l += o);
      return l;
    }, "parsePrecisionBits"), c = B(r, e, t + 1, false, u);
    return s == Math.pow(
      2,
      t + 1
    ) - 1 ? c === 0 ? i === 0 ? 1 / 0 : -1 / 0 : NaN : (i === 0 ? 1 : -1) * Math.pow(2, s - n) * c;
  }, "parseFloatFromBits"), yu = a(function(r) {
    return B(r, 1) == 1 ? -1 * (B(r, 15, 1, true) + 1) : B(r, 15, 1);
  }, "parseInt16"), Yi = a(function(r) {
    return B(r, 1) == 1 ? -1 * (B(
      r,
      31,
      1,
      true
    ) + 1) : B(r, 31, 1);
  }, "parseInt32"), mu = a(function(r) {
    return Ji(r, 23, 8);
  }, "parseFloat32"), gu = a(function(r) {
    return Ji(r, 52, 11);
  }, "parseFloat64"), wu = a(function(r) {
    var e = B(r, 16, 32);
    if (e == 49152) return NaN;
    for (var t = Math.pow(1e4, B(r, 16, 16)), n = 0, i = [], s = B(r, 16), o = 0; o < s; o++) n += B(r, 16, 64 + 16 * o) * t, t /= 1e4;
    var u = Math.pow(10, B(
      r,
      16,
      48
    ));
    return (e === 0 ? 1 : -1) * Math.round(n * u) / u;
  }, "parseNumeric"), Zi = a(function(r, e) {
    var t = B(e, 1), n = B(
      e,
      63,
      1
    ), i = new Date((t === 0 ? 1 : -1) * n / 1e3 + 9466848e5);
    return r || i.setTime(i.getTime() + i.getTimezoneOffset() * 6e4), i.usec = n % 1e3, i.getMicroSeconds = function() {
      return this.usec;
    }, i.setMicroSeconds = function(s) {
      this.usec = s;
    }, i.getUTCMicroSeconds = function() {
      return this.usec;
    }, i;
  }, "parseDate"), ze = a(
    function(r) {
      for (var e = B(
        r,
        32
      ), t = B(r, 32, 32), n = B(r, 32, 64), i = 96, s = [], o = 0; o < e; o++) s[o] = B(r, 32, i), i += 32, i += 32;
      var u = a(function(l) {
        var f = B(r, 32, i);
        if (i += 32, f == 4294967295) return null;
        var m;
        if (l == 23 || l == 20) return m = B(r, f * 8, i), i += f * 8, m;
        if (l == 25) return m = r.toString(this.encoding, i >> 3, (i += f << 3) >> 3), m;
        console.log("ERROR: ElementType not implemented: " + l);
      }, "parseElement"), c = a(function(l, f) {
        var m = [], g;
        if (l.length > 1) {
          var w = l.shift();
          for (g = 0; g < w; g++) m[g] = c(l, f);
          l.unshift(w);
        } else for (g = 0; g < l[0]; g++) m[g] = u(f);
        return m;
      }, "parse");
      return c(s, n);
    },
    "parseArray"
  ), bu = a(function(r) {
    return r.toString("utf8");
  }, "parseText"), xu = a(function(r) {
    return r === null ? null : B(r, 8) > 0;
  }, "parseBool"), vu = a(function(r) {
    r(20, du), r(21, yu), r(23, Yi), r(26, Yi), r(1700, wu), r(700, mu), r(701, gu), r(16, xu), r(1114, Zi.bind(null, false)), r(1184, Zi.bind(null, true)), r(1e3, ze), r(1007, ze), r(1016, ze), r(1008, ze), r(1009, ze), r(25, bu);
  }, "init");
  Xi.exports = { init: vu };
});
var rs = T((ih, ts) => {
  h();
  ts.exports = {
    BOOL: 16,
    BYTEA: 17,
    CHAR: 18,
    INT8: 20,
    INT2: 21,
    INT4: 23,
    REGPROC: 24,
    TEXT: 25,
    OID: 26,
    TID: 27,
    XID: 28,
    CID: 29,
    JSON: 114,
    XML: 142,
    PG_NODE_TREE: 194,
    SMGR: 210,
    PATH: 602,
    POLYGON: 604,
    CIDR: 650,
    FLOAT4: 700,
    FLOAT8: 701,
    ABSTIME: 702,
    RELTIME: 703,
    TINTERVAL: 704,
    CIRCLE: 718,
    MACADDR8: 774,
    MONEY: 790,
    MACADDR: 829,
    INET: 869,
    ACLITEM: 1033,
    BPCHAR: 1042,
    VARCHAR: 1043,
    DATE: 1082,
    TIME: 1083,
    TIMESTAMP: 1114,
    TIMESTAMPTZ: 1184,
    INTERVAL: 1186,
    TIMETZ: 1266,
    BIT: 1560,
    VARBIT: 1562,
    NUMERIC: 1700,
    REFCURSOR: 1790,
    REGPROCEDURE: 2202,
    REGOPER: 2203,
    REGOPERATOR: 2204,
    REGCLASS: 2205,
    REGTYPE: 2206,
    UUID: 2950,
    TXID_SNAPSHOT: 2970,
    PG_LSN: 3220,
    PG_NDISTINCT: 3361,
    PG_DEPENDENCIES: 3402,
    TSVECTOR: 3614,
    TSQUERY: 3615,
    GTSVECTOR: 3642,
    REGCONFIG: 3734,
    REGDICTIONARY: 3769,
    JSONB: 3802,
    REGNAMESPACE: 4089,
    REGROLE: 4096
  };
});
var Je = T((Ze) => {
  h();
  var Su = Ki(), Eu = es(), Au = rr(), Cu = rs();
  Ze.getTypeParser = _u;
  Ze.setTypeParser = Tu;
  Ze.arrayParser = Au;
  Ze.builtins = Cu;
  var Ye = { text: {}, binary: {} };
  function ns(r) {
    return String(r);
  }
  a(ns, "noParse");
  function _u(r, e) {
    return e = e || "text", Ye[e] && Ye[e][r] || ns;
  }
  a(_u, "getTypeParser");
  function Tu(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), Ye[e][r] = t;
  }
  a(Tu, "setTypeParser");
  Su.init(function(r, e) {
    Ye.text[r] = e;
  });
  Eu.init(function(r, e) {
    Ye.binary[r] = e;
  });
});
var _t = T((ch, is) => {
  "use strict";
  h();
  var Iu = Je();
  function Ct(r) {
    this._types = r || Iu, this.text = {}, this.binary = {};
  }
  a(Ct, "TypeOverrides");
  Ct.prototype.getOverrides = function(r) {
    switch (r) {
      case "text":
        return this.text;
      case "binary":
        return this.binary;
      default:
        return {};
    }
  };
  Ct.prototype.setTypeParser = function(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), this.getOverrides(e)[r] = t;
  };
  Ct.prototype.getTypeParser = function(r, e) {
    return e = e || "text", this.getOverrides(e)[r] || this._types.getTypeParser(r, e);
  };
  is.exports = Ct;
});
function Xe(r) {
  let e = 1779033703, t = 3144134277, n = 1013904242, i = 2773480762, s = 1359893119, o = 2600822924, u = 528734635, c = 1541459225, l = 0, f = 0, m = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ], g = a((I, C) => I >>> C | I << 32 - C, "rrot"), w = new Uint32Array(64), S = new Uint8Array(64), k = a(() => {
    for (let R = 0, $ = 0; R < 16; R++, $ += 4) w[R] = S[$] << 24 | S[$ + 1] << 16 | S[$ + 2] << 8 | S[$ + 3];
    for (let R = 16; R < 64; R++) {
      let $ = g(w[R - 15], 7) ^ g(w[R - 15], 18) ^ w[R - 15] >>> 3, Ee = g(
        w[R - 2],
        17
      ) ^ g(w[R - 2], 19) ^ w[R - 2] >>> 10;
      w[R] = w[R - 16] + $ + w[R - 7] + Ee | 0;
    }
    let I = e, C = t, re = n, ne = i, j = s, oe = o, ae = u, me = c;
    for (let R = 0; R < 64; R++) {
      let $ = g(j, 6) ^ g(j, 11) ^ g(j, 25), Ee = j & oe ^ ~j & ae, ue = me + $ + Ee + m[R] + w[R] | 0, Te = g(I, 2) ^ g(
        I,
        13
      ) ^ g(I, 22), ce = I & C ^ I & re ^ C & re, G = Te + ce | 0;
      me = ae, ae = oe, oe = j, j = ne + ue | 0, ne = re, re = C, C = I, I = ue + G | 0;
    }
    e = e + I | 0, t = t + C | 0, n = n + re | 0, i = i + ne | 0, s = s + j | 0, o = o + oe | 0, u = u + ae | 0, c = c + me | 0, f = 0;
  }, "process"), Q = a(
    (I) => {
      typeof I == "string" && (I = new TextEncoder().encode(I));
      for (let C = 0; C < I.length; C++) S[f++] = I[C], f === 64 && k();
      l += I.length;
    },
    "add"
  ), he = a(() => {
    if (S[f++] = 128, f == 64 && k(), f + 8 > 64) {
      for (; f < 64; ) S[f++] = 0;
      k();
    }
    for (; f < 58; ) S[f++] = 0;
    let I = l * 8;
    S[f++] = I / 1099511627776 & 255, S[f++] = I / 4294967296 & 255, S[f++] = I >>> 24, S[f++] = I >>> 16 & 255, S[f++] = I >>> 8 & 255, S[f++] = I & 255, k();
    let C = new Uint8Array(32);
    return C[0] = e >>> 24, C[1] = e >>> 16 & 255, C[2] = e >>> 8 & 255, C[3] = e & 255, C[4] = t >>> 24, C[5] = t >>> 16 & 255, C[6] = t >>> 8 & 255, C[7] = t & 255, C[8] = n >>> 24, C[9] = n >>> 16 & 255, C[10] = n >>> 8 & 255, C[11] = n & 255, C[12] = i >>> 24, C[13] = i >>> 16 & 255, C[14] = i >>> 8 & 255, C[15] = i & 255, C[16] = s >>> 24, C[17] = s >>> 16 & 255, C[18] = s >>> 8 & 255, C[19] = s & 255, C[20] = o >>> 24, C[21] = o >>> 16 & 255, C[22] = o >>> 8 & 255, C[23] = o & 255, C[24] = u >>> 24, C[25] = u >>> 16 & 255, C[26] = u >>> 8 & 255, C[27] = u & 255, C[28] = c >>> 24, C[29] = c >>> 16 & 255, C[30] = c >>> 8 & 255, C[31] = c & 255, C;
  }, "digest");
  return r === void 0 ? { add: Q, digest: he } : (Q(r), he());
}
var ss = K(() => {
  "use strict";
  h();
  a(Xe, "sha256");
});
var M;
var et;
var os = K(() => {
  "use strict";
  h();
  M = class M2 {
    constructor() {
      E(this, "_dataLength", 0);
      E(this, "_bufferLength", 0);
      E(this, "_state", new Int32Array(4));
      E(this, "_buffer", new ArrayBuffer(68));
      E(this, "_buffer8");
      E(this, "_buffer32");
      this._buffer8 = new Uint8Array(this._buffer, 0, 68), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
    }
    static hashByteArray(e, t = false) {
      return this.onePassHasher.start().appendByteArray(
        e
      ).end(t);
    }
    static hashStr(e, t = false) {
      return this.onePassHasher.start().appendStr(e).end(t);
    }
    static hashAsciiStr(e, t = false) {
      return this.onePassHasher.start().appendAsciiStr(e).end(t);
    }
    static _hex(e) {
      let t = M2.hexChars, n = M2.hexOut, i, s, o, u;
      for (u = 0; u < 4; u += 1) for (s = u * 8, i = e[u], o = 0; o < 8; o += 2) n[s + 1 + o] = t.charAt(i & 15), i >>>= 4, n[s + 0 + o] = t.charAt(
        i & 15
      ), i >>>= 4;
      return n.join("");
    }
    static _md5cycle(e, t) {
      let n = e[0], i = e[1], s = e[2], o = e[3];
      n += (i & s | ~i & o) + t[0] - 680876936 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[1] - 389564586 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[3] - 1044525330 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[4] - 176418897 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[5] + 1200080426 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[7] - 45705983 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[8] + 1770035416 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[9] - 1958414417 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[10] - 42063 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[11] - 1990404162 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[12] + 1804603682 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[13] - 40341101 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[15] + 1236535329 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & o | s & ~o) + t[1] - 165796510 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[6] - 1069501632 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[0] - 373897302 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[5] - 701558691 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[10] + 38016083 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[4] - 405537848 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[9] + 568446438 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[14] - 1019803690 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[8] + 1163531501 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[13] - 1444681467 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[2] - 51403784 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[12] - 1926607734 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i ^ s ^ o) + t[5] - 378558 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[8] - 2022574463 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[14] - 35309556 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[1] - 1530992060 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[4] + 1272893353 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[10] - 1094730640 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[13] + 681279174 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[0] - 358537222 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[6] + 76029189 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[9] - 640364487 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[12] - 421815835 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[2] - 995338651 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (s ^ (i | ~o)) + t[0] - 198630844 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[7] + 1126891415 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[5] - 57434055 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[12] + 1700485571 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[3] - 1894986606 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[1] - 2054922799 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[8] + 1873313359 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[15] - 30611744 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[13] + 1309151649 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[4] - 145523070 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[11] - 1120210379 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[9] - 343485551 | 0, i = (i << 21 | i >>> 11) + s | 0, e[0] = n + e[0] | 0, e[1] = i + e[1] | 0, e[2] = s + e[2] | 0, e[3] = o + e[3] | 0;
    }
    start() {
      return this._dataLength = 0, this._bufferLength = 0, this._state.set(M2.stateIdentity), this;
    }
    appendStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o;
      for (o = 0; o < e.length; o += 1) {
        if (s = e.charCodeAt(o), s < 128) t[i++] = s;
        else if (s < 2048) t[i++] = (s >>> 6) + 192, t[i++] = s & 63 | 128;
        else if (s < 55296 || s > 56319) t[i++] = (s >>> 12) + 224, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        else {
          if (s = (s - 55296) * 1024 + (e.charCodeAt(++o) - 56320) + 65536, s > 1114111) throw new Error(
            "Unicode standard supports code points up to U+10FFFF"
          );
          t[i++] = (s >>> 18) + 240, t[i++] = s >>> 12 & 63 | 128, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        }
        i >= 64 && (this._dataLength += 64, M2._md5cycle(this._state, n), i -= 64, n[0] = n[16]);
      }
      return this._bufferLength = i, this;
    }
    appendAsciiStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e.charCodeAt(o++);
        if (i < 64) break;
        this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
      }
      return this._bufferLength = i, this;
    }
    appendByteArray(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e[o++];
        if (i < 64) break;
        this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
      }
      return this._bufferLength = i, this;
    }
    getState() {
      let e = this._state;
      return { buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)), buflen: this._bufferLength, length: this._dataLength, state: [e[0], e[1], e[2], e[3]] };
    }
    setState(e) {
      let t = e.buffer, n = e.state, i = this._state, s;
      for (this._dataLength = e.length, this._bufferLength = e.buflen, i[0] = n[0], i[1] = n[1], i[2] = n[2], i[3] = n[3], s = 0; s < t.length; s += 1) this._buffer8[s] = t.charCodeAt(s);
    }
    end(e = false) {
      let t = this._bufferLength, n = this._buffer8, i = this._buffer32, s = (t >> 2) + 1;
      this._dataLength += t;
      let o = this._dataLength * 8;
      if (n[t] = 128, n[t + 1] = n[t + 2] = n[t + 3] = 0, i.set(M2.buffer32Identity.subarray(s), s), t > 55 && (M2._md5cycle(this._state, i), i.set(M2.buffer32Identity)), o <= 4294967295) i[14] = o;
      else {
        let u = o.toString(16).match(/(.*?)(.{0,8})$/);
        if (u === null) return;
        let c = parseInt(
          u[2],
          16
        ), l = parseInt(u[1], 16) || 0;
        i[14] = c, i[15] = l;
      }
      return M2._md5cycle(this._state, i), e ? this._state : M2._hex(
        this._state
      );
    }
  };
  a(M, "Md5"), E(M, "stateIdentity", new Int32Array([1732584193, -271733879, -1732584194, 271733878])), E(M, "buffer32Identity", new Int32Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), E(M, "hexChars", "0123456789abcdef"), E(M, "hexOut", []), E(M, "onePassHasher", new M());
  et = M;
});
var lr = {};
se(lr, { createHash: () => Ru, createHmac: () => Lu, randomBytes: () => Pu });
function Pu(r) {
  return crypto.getRandomValues(d.alloc(r));
}
function Ru(r) {
  if (r === "sha256") return { update: a(function(e) {
    return { digest: a(
      function() {
        return d.from(Xe(e));
      },
      "digest"
    ) };
  }, "update") };
  if (r === "md5") return { update: a(function(e) {
    return {
      digest: a(function() {
        return typeof e == "string" ? et.hashStr(e) : et.hashByteArray(e);
      }, "digest")
    };
  }, "update") };
  throw new Error(`Hash type '${r}' not supported`);
}
function Lu(r, e) {
  if (r !== "sha256") throw new Error(`Only sha256 is supported (requested: '${r}')`);
  return { update: a(function(t) {
    return { digest: a(
      function() {
        typeof e == "string" && (e = new TextEncoder().encode(e)), typeof t == "string" && (t = new TextEncoder().encode(
          t
        ));
        let n = e.length;
        if (n > 64) e = Xe(e);
        else if (n < 64) {
          let c = new Uint8Array(64);
          c.set(e), e = c;
        }
        let i = new Uint8Array(
          64
        ), s = new Uint8Array(64);
        for (let c = 0; c < 64; c++) i[c] = 54 ^ e[c], s[c] = 92 ^ e[c];
        let o = new Uint8Array(t.length + 64);
        o.set(i, 0), o.set(t, 64);
        let u = new Uint8Array(96);
        return u.set(s, 0), u.set(Xe(o), 64), d.from(Xe(u));
      },
      "digest"
    ) };
  }, "update") };
}
var fr = K(() => {
  "use strict";
  h();
  ss();
  os();
  a(Pu, "randomBytes");
  a(Ru, "createHash");
  a(Lu, "createHmac");
});
var tt = T((Sh, hr) => {
  "use strict";
  h();
  hr.exports = {
    host: "localhost",
    user: y.platform === "win32" ? y.env.USERNAME : y.env.USER,
    database: void 0,
    password: null,
    connectionString: void 0,
    port: 5432,
    rows: 0,
    binary: false,
    max: 10,
    idleTimeoutMillis: 3e4,
    client_encoding: "",
    ssl: false,
    application_name: void 0,
    fallback_application_name: void 0,
    options: void 0,
    parseInputDatesAsUTC: false,
    statement_timeout: false,
    lock_timeout: false,
    idle_in_transaction_session_timeout: false,
    query_timeout: false,
    connect_timeout: 0,
    keepalives: 1,
    keepalives_idle: 0
  };
  var ke = Je(), Bu = ke.getTypeParser(20, "text"), Fu = ke.getTypeParser(
    1016,
    "text"
  );
  hr.exports.__defineSetter__("parseInt8", function(r) {
    ke.setTypeParser(20, "text", r ? ke.getTypeParser(
      23,
      "text"
    ) : Bu), ke.setTypeParser(1016, "text", r ? ke.getTypeParser(1007, "text") : Fu);
  });
});
var rt = T((Ah, us) => {
  "use strict";
  h();
  var Mu = (fr(), O(lr)), ku = tt();
  function Ou(r) {
    var e = r.replace(
      /\\/g,
      "\\\\"
    ).replace(/"/g, '\\"');
    return '"' + e + '"';
  }
  a(Ou, "escapeElement");
  function as(r) {
    for (var e = "{", t = 0; t < r.length; t++) t > 0 && (e = e + ","), r[t] === null || typeof r[t] > "u" ? e = e + "NULL" : Array.isArray(r[t]) ? e = e + as(r[t]) : r[t] instanceof d ? e += "\\\\x" + r[t].toString("hex") : e += Ou(Tt(r[t]));
    return e = e + "}", e;
  }
  a(as, "arrayString");
  var Tt = a(function(r, e) {
    if (r == null) return null;
    if (r instanceof d) return r;
    if (ArrayBuffer.isView(r)) {
      var t = d.from(r.buffer, r.byteOffset, r.byteLength);
      return t.length === r.byteLength ? t : t.slice(r.byteOffset, r.byteOffset + r.byteLength);
    }
    return r instanceof Date ? ku.parseInputDatesAsUTC ? Qu(r) : Du(r) : Array.isArray(r) ? as(r) : typeof r == "object" ? Uu(r, e) : r.toString();
  }, "prepareValue");
  function Uu(r, e) {
    if (r && typeof r.toPostgres == "function") {
      if (e = e || [], e.indexOf(r) !== -1) throw new Error('circular reference detected while preparing "' + r + '" for query');
      return e.push(r), Tt(r.toPostgres(Tt), e);
    }
    return JSON.stringify(r);
  }
  a(Uu, "prepareObject");
  function W(r, e) {
    for (r = "" + r; r.length < e; ) r = "0" + r;
    return r;
  }
  a(W, "pad");
  function Du(r) {
    var e = -r.getTimezoneOffset(), t = r.getFullYear(), n = t < 1;
    n && (t = Math.abs(t) + 1);
    var i = W(t, 4) + "-" + W(r.getMonth() + 1, 2) + "-" + W(r.getDate(), 2) + "T" + W(
      r.getHours(),
      2
    ) + ":" + W(r.getMinutes(), 2) + ":" + W(r.getSeconds(), 2) + "." + W(r.getMilliseconds(), 3);
    return e < 0 ? (i += "-", e *= -1) : i += "+", i += W(Math.floor(e / 60), 2) + ":" + W(e % 60, 2), n && (i += " BC"), i;
  }
  a(Du, "dateToString");
  function Qu(r) {
    var e = r.getUTCFullYear(), t = e < 1;
    t && (e = Math.abs(e) + 1);
    var n = W(e, 4) + "-" + W(r.getUTCMonth() + 1, 2) + "-" + W(r.getUTCDate(), 2) + "T" + W(r.getUTCHours(), 2) + ":" + W(r.getUTCMinutes(), 2) + ":" + W(r.getUTCSeconds(), 2) + "." + W(
      r.getUTCMilliseconds(),
      3
    );
    return n += "+00:00", t && (n += " BC"), n;
  }
  a(Qu, "dateToStringUTC");
  function qu(r, e, t) {
    return r = typeof r == "string" ? { text: r } : r, e && (typeof e == "function" ? r.callback = e : r.values = e), t && (r.callback = t), r;
  }
  a(qu, "normalizeQueryConfig");
  var pr = a(function(r) {
    return Mu.createHash("md5").update(r, "utf-8").digest("hex");
  }, "md5"), Nu = a(
    function(r, e, t) {
      var n = pr(e + r), i = pr(d.concat([d.from(n), t]));
      return "md5" + i;
    },
    "postgresMd5PasswordHash"
  );
  us.exports = {
    prepareValue: a(function(e) {
      return Tt(e);
    }, "prepareValueWrapper"),
    normalizeQueryConfig: qu,
    postgresMd5PasswordHash: Nu,
    md5: pr
  };
});
var nt = {};
se(nt, { default: () => ju });
var ju;
var it = K(() => {
  "use strict";
  h();
  ju = {};
});
var xs = T((qh, bs) => {
  "use strict";
  h();
  var dr = (fr(), O(lr));
  function $u(r) {
    if (r.indexOf("SCRAM-SHA-256") === -1) throw new Error("SASL: Only mechanism SCRAM-SHA-256 is currently supported");
    let e = dr.randomBytes(
      18
    ).toString("base64");
    return { mechanism: "SCRAM-SHA-256", clientNonce: e, response: "n,,n=*,r=" + e, message: "SASLInitialResponse" };
  }
  a($u, "startSession");
  function Gu(r, e, t) {
    if (r.message !== "SASLInitialResponse") throw new Error(
      "SASL: Last message was not SASLInitialResponse"
    );
    if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");
    if (typeof t != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
    let n = zu(t);
    if (n.nonce.startsWith(r.clientNonce)) {
      if (n.nonce.length === r.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    var i = d.from(n.salt, "base64"), s = Ju(e, i, n.iteration), o = Oe(s, "Client Key"), u = Zu(
      o
    ), c = "n=*,r=" + r.clientNonce, l = "r=" + n.nonce + ",s=" + n.salt + ",i=" + n.iteration, f = "c=biws,r=" + n.nonce, m = c + "," + l + "," + f, g = Oe(u, m), w = ws(o, g), S = w.toString("base64"), k = Oe(s, "Server Key"), Q = Oe(k, m);
    r.message = "SASLResponse", r.serverSignature = Q.toString("base64"), r.response = f + ",p=" + S;
  }
  a(Gu, "continueSession");
  function Ku(r, e) {
    if (r.message !== "SASLResponse") throw new Error("SASL: Last message was not SASLResponse");
    if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
    let { serverSignature: t } = Yu(
      e
    );
    if (t !== r.serverSignature) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
  }
  a(Ku, "finalizeSession");
  function Vu(r) {
    if (typeof r != "string") throw new TypeError("SASL: text must be a string");
    return r.split("").map((e, t) => r.charCodeAt(t)).every((e) => e >= 33 && e <= 43 || e >= 45 && e <= 126);
  }
  a(Vu, "isPrintableChars");
  function ms(r) {
    return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(r);
  }
  a(ms, "isBase64");
  function gs(r) {
    if (typeof r != "string") throw new TypeError("SASL: attribute pairs text must be a string");
    return new Map(r.split(",").map((e) => {
      if (!/^.=/.test(e)) throw new Error("SASL: Invalid attribute pair entry");
      let t = e[0], n = e.substring(2);
      return [t, n];
    }));
  }
  a(gs, "parseAttributePairs");
  function zu(r) {
    let e = gs(r), t = e.get("r");
    if (t) {
      if (!Vu(t)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
    let n = e.get("s");
    if (n) {
      if (!ms(n)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
    let i = e.get("i");
    if (i) {
      if (!/^[1-9][0-9]*$/.test(i)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
    let s = parseInt(i, 10);
    return { nonce: t, salt: n, iteration: s };
  }
  a(zu, "parseServerFirstMessage");
  function Yu(r) {
    let t = gs(r).get("v");
    if (t) {
      if (!ms(t)) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
    } else throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");
    return { serverSignature: t };
  }
  a(Yu, "parseServerFinalMessage");
  function ws(r, e) {
    if (!d.isBuffer(r)) throw new TypeError("first argument must be a Buffer");
    if (!d.isBuffer(e)) throw new TypeError(
      "second argument must be a Buffer"
    );
    if (r.length !== e.length) throw new Error("Buffer lengths must match");
    if (r.length === 0) throw new Error("Buffers cannot be empty");
    return d.from(r.map((t, n) => r[n] ^ e[n]));
  }
  a(ws, "xorBuffers");
  function Zu(r) {
    return dr.createHash("sha256").update(r).digest();
  }
  a(Zu, "sha256");
  function Oe(r, e) {
    return dr.createHmac("sha256", r).update(e).digest();
  }
  a(Oe, "hmacSha256");
  function Ju(r, e, t) {
    for (var n = Oe(
      r,
      d.concat([e, d.from([0, 0, 0, 1])])
    ), i = n, s = 0; s < t - 1; s++) n = Oe(r, n), i = ws(i, n);
    return i;
  }
  a(Ju, "Hi");
  bs.exports = { startSession: $u, continueSession: Gu, finalizeSession: Ku };
});
var yr = {};
se(yr, { join: () => Xu });
function Xu(...r) {
  return r.join("/");
}
var mr = K(() => {
  "use strict";
  h();
  a(
    Xu,
    "join"
  );
});
var gr = {};
se(gr, { stat: () => ec });
function ec(r, e) {
  e(new Error("No filesystem"));
}
var wr = K(() => {
  "use strict";
  h();
  a(ec, "stat");
});
var br = {};
se(br, { default: () => tc });
var tc;
var xr = K(() => {
  "use strict";
  h();
  tc = {};
});
var vs = {};
se(vs, { StringDecoder: () => vr });
var Sr;
var vr;
var Ss = K(() => {
  "use strict";
  h();
  Sr = class Sr {
    constructor(e) {
      E(this, "td");
      this.td = new TextDecoder(e);
    }
    write(e) {
      return this.td.decode(e, { stream: true });
    }
    end(e) {
      return this.td.decode(e);
    }
  };
  a(Sr, "StringDecoder");
  vr = Sr;
});
var _s = T((Yh, Cs) => {
  "use strict";
  h();
  var { Transform: rc } = (xr(), O(br)), { StringDecoder: nc } = (Ss(), O(vs)), Se = Symbol(
    "last"
  ), It = Symbol("decoder");
  function ic(r, e, t) {
    let n;
    if (this.overflow) {
      if (n = this[It].write(r).split(
        this.matcher
      ), n.length === 1) return t();
      n.shift(), this.overflow = false;
    } else this[Se] += this[It].write(r), n = this[Se].split(this.matcher);
    this[Se] = n.pop();
    for (let i = 0; i < n.length; i++) try {
      As(this, this.mapper(n[i]));
    } catch (s) {
      return t(s);
    }
    if (this.overflow = this[Se].length > this.maxLength, this.overflow && !this.skipOverflow) {
      t(new Error(
        "maximum buffer reached"
      ));
      return;
    }
    t();
  }
  a(ic, "transform");
  function sc(r) {
    if (this[Se] += this[It].end(), this[Se])
      try {
        As(this, this.mapper(this[Se]));
      } catch (e) {
        return r(e);
      }
    r();
  }
  a(sc, "flush");
  function As(r, e) {
    e !== void 0 && r.push(e);
  }
  a(As, "push");
  function Es(r) {
    return r;
  }
  a(Es, "noop");
  function oc(r, e, t) {
    switch (r = r || /\r?\n/, e = e || Es, t = t || {}, arguments.length) {
      case 1:
        typeof r == "function" ? (e = r, r = /\r?\n/) : typeof r == "object" && !(r instanceof RegExp) && !r[Symbol.split] && (t = r, r = /\r?\n/);
        break;
      case 2:
        typeof r == "function" ? (t = e, e = r, r = /\r?\n/) : typeof e == "object" && (t = e, e = Es);
    }
    t = Object.assign({}, t), t.autoDestroy = true, t.transform = ic, t.flush = sc, t.readableObjectMode = true;
    let n = new rc(t);
    return n[Se] = "", n[It] = new nc("utf8"), n.matcher = r, n.mapper = e, n.maxLength = t.maxLength, n.skipOverflow = t.skipOverflow || false, n.overflow = false, n._destroy = function(i, s) {
      this._writableState.errorEmitted = false, s(i);
    }, n;
  }
  a(oc, "split");
  Cs.exports = oc;
});
var Ps = T((Xh, ye) => {
  "use strict";
  h();
  var Ts = (mr(), O(yr)), ac = (xr(), O(br)).Stream, uc = _s(), Is = (it(), O(nt)), cc = 5432, Pt = y.platform === "win32", st = y.stderr, lc = 56, fc = 7, hc = 61440, pc = 32768;
  function dc(r) {
    return (r & hc) == pc;
  }
  a(dc, "isRegFile");
  var Ue = ["host", "port", "database", "user", "password"], Er = Ue.length, yc = Ue[Er - 1];
  function Ar() {
    var r = st instanceof ac && st.writable === true;
    if (r) {
      var e = Array.prototype.slice.call(arguments).concat(`
`);
      st.write(Is.format.apply(Is, e));
    }
  }
  a(Ar, "warn");
  Object.defineProperty(ye.exports, "isWin", { get: a(function() {
    return Pt;
  }, "get"), set: a(function(r) {
    Pt = r;
  }, "set") });
  ye.exports.warnTo = function(r) {
    var e = st;
    return st = r, e;
  };
  ye.exports.getFileName = function(r) {
    var e = r || y.env, t = e.PGPASSFILE || (Pt ? Ts.join(e.APPDATA || "./", "postgresql", "pgpass.conf") : Ts.join(e.HOME || "./", ".pgpass"));
    return t;
  };
  ye.exports.usePgPass = function(r, e) {
    return Object.prototype.hasOwnProperty.call(y.env, "PGPASSWORD") ? false : Pt ? true : (e = e || "<unkn>", dc(r.mode) ? r.mode & (lc | fc) ? (Ar('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', e), false) : true : (Ar('WARNING: password file "%s" is not a plain file', e), false));
  };
  var mc = ye.exports.match = function(r, e) {
    return Ue.slice(0, -1).reduce(function(t, n, i) {
      return i == 1 && Number(r[n] || cc) === Number(
        e[n]
      ) ? t && true : t && (e[n] === "*" || e[n] === r[n]);
    }, true);
  };
  ye.exports.getPassword = function(r, e, t) {
    var n, i = e.pipe(
      uc()
    );
    function s(c) {
      var l = gc(c);
      l && wc(l) && mc(r, l) && (n = l[yc], i.end());
    }
    a(s, "onLine");
    var o = a(function() {
      e.destroy(), t(n);
    }, "onEnd"), u = a(function(c) {
      e.destroy(), Ar("WARNING: error on reading file: %s", c), t(
        void 0
      );
    }, "onErr");
    e.on("error", u), i.on("data", s).on("end", o).on("error", u);
  };
  var gc = ye.exports.parseLine = function(r) {
    if (r.length < 11 || r.match(/^\s+#/)) return null;
    for (var e = "", t = "", n = 0, i = 0, s = 0, o = {}, u = false, c = a(
      function(f, m, g) {
        var w = r.substring(m, g);
        Object.hasOwnProperty.call(y.env, "PGPASS_NO_DEESCAPE") || (w = w.replace(/\\([:\\])/g, "$1")), o[Ue[f]] = w;
      },
      "addToObj"
    ), l = 0; l < r.length - 1; l += 1) {
      if (e = r.charAt(l + 1), t = r.charAt(
        l
      ), u = n == Er - 1, u) {
        c(n, i);
        break;
      }
      l >= 0 && e == ":" && t !== "\\" && (c(n, i, l + 1), i = l + 2, n += 1);
    }
    return o = Object.keys(o).length === Er ? o : null, o;
  }, wc = ye.exports.isValidEntry = function(r) {
    for (var e = { 0: function(o) {
      return o.length > 0;
    }, 1: function(o) {
      return o === "*" ? true : (o = Number(o), isFinite(o) && o > 0 && o < 9007199254740992 && Math.floor(o) === o);
    }, 2: function(o) {
      return o.length > 0;
    }, 3: function(o) {
      return o.length > 0;
    }, 4: function(o) {
      return o.length > 0;
    } }, t = 0; t < Ue.length; t += 1) {
      var n = e[t], i = r[Ue[t]] || "", s = n(i);
      if (!s) return false;
    }
    return true;
  };
});
var Ls = T((np, Cr) => {
  "use strict";
  h();
  var rp = (mr(), O(yr)), Rs = (wr(), O(gr)), Rt = Ps();
  Cr.exports = function(r, e) {
    var t = Rt.getFileName();
    Rs.stat(t, function(n, i) {
      if (n || !Rt.usePgPass(i, t)) return e(void 0);
      var s = Rs.createReadStream(
        t
      );
      Rt.getPassword(r, s, e);
    });
  };
  Cr.exports.warnTo = Rt.warnTo;
});
var Bs = {};
se(Bs, { default: () => bc });
var bc;
var Fs = K(() => {
  "use strict";
  h();
  bc = {};
});
var Ms = {};
se(Ms, { parse: () => xc });
function xc(r, e = false) {
  let { protocol: t } = new URL(r), n = "http:" + r.substring(
    t.length
  ), { username: i, password: s, host: o, hostname: u, port: c, pathname: l, search: f, searchParams: m, hash: g } = new URL(
    n
  );
  s = decodeURIComponent(s), i = decodeURIComponent(i), l = decodeURIComponent(l);
  let w = i + ":" + s, S = e ? Object.fromEntries(m.entries()) : f;
  return {
    href: r,
    protocol: t,
    auth: w,
    username: i,
    password: s,
    host: o,
    hostname: u,
    port: c,
    pathname: l,
    search: f,
    query: S,
    hash: g
  };
}
var ks = K(() => {
  "use strict";
  h();
  a(xc, "parse");
});
var Ir = T((up, Os) => {
  "use strict";
  h();
  var vc = (ks(), O(Ms)), _r = (wr(), O(gr));
  function Tr(r) {
    if (r.charAt(0) === "/") {
      var t = r.split(" ");
      return { host: t[0], database: t[1] };
    }
    var e = vc.parse(/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(r) ? encodeURI(r).replace(/\%25(\d\d)/g, "%$1") : r, true), t = e.query;
    for (var n in t) Array.isArray(t[n]) && (t[n] = t[n][t[n].length - 1]);
    var i = (e.auth || ":").split(":");
    if (t.user = i[0], t.password = i.splice(1).join(
      ":"
    ), t.port = e.port, e.protocol == "socket:") return t.host = decodeURI(e.pathname), t.database = e.query.db, t.client_encoding = e.query.encoding, t;
    t.host || (t.host = e.hostname);
    var s = e.pathname;
    if (!t.host && s && /^%2f/i.test(s)) {
      var o = s.split("/");
      t.host = decodeURIComponent(o[0]), s = o.splice(1).join("/");
    }
    switch (s && s.charAt(
      0
    ) === "/" && (s = s.slice(1) || null), t.database = s && decodeURI(s), (t.ssl === "true" || t.ssl === "1") && (t.ssl = true), t.ssl === "0" && (t.ssl = false), (t.sslcert || t.sslkey || t.sslrootcert || t.sslmode) && (t.ssl = {}), t.sslcert && (t.ssl.cert = _r.readFileSync(t.sslcert).toString()), t.sslkey && (t.ssl.key = _r.readFileSync(t.sslkey).toString()), t.sslrootcert && (t.ssl.ca = _r.readFileSync(t.sslrootcert).toString()), t.sslmode) {
      case "disable": {
        t.ssl = false;
        break;
      }
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        break;
      case "no-verify": {
        t.ssl.rejectUnauthorized = false;
        break;
      }
    }
    return t;
  }
  a(Tr, "parse");
  Os.exports = Tr;
  Tr.parse = Tr;
});
var Lt = T((fp, Qs) => {
  "use strict";
  h();
  var Sc = (Fs(), O(Bs)), Ds = tt(), Us = Ir().parse, H = a(function(r, e, t) {
    return t === void 0 ? t = y.env["PG" + r.toUpperCase()] : t === false || (t = y.env[t]), e[r] || t || Ds[r];
  }, "val"), Ec = a(function() {
    switch (y.env.PGSSLMODE) {
      case "disable":
        return false;
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        return true;
      case "no-verify":
        return { rejectUnauthorized: false };
    }
    return Ds.ssl;
  }, "readSSLConfigFromEnvironment"), De = a(function(r) {
    return "'" + ("" + r).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
  }, "quoteParamValue"), te = a(function(r, e, t) {
    var n = e[t];
    n != null && r.push(t + "=" + De(n));
  }, "add"), Rr = class Rr {
    constructor(e) {
      e = typeof e == "string" ? Us(e) : e || {}, e.connectionString && (e = Object.assign({}, e, Us(e.connectionString))), this.user = H("user", e), this.database = H("database", e), this.database === void 0 && (this.database = this.user), this.port = parseInt(H("port", e), 10), this.host = H("host", e), Object.defineProperty(this, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: H("password", e)
      }), this.binary = H("binary", e), this.options = H("options", e), this.ssl = typeof e.ssl > "u" ? Ec() : e.ssl, typeof this.ssl == "string" && this.ssl === "true" && (this.ssl = true), this.ssl === "no-verify" && (this.ssl = { rejectUnauthorized: false }), this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this.client_encoding = H("client_encoding", e), this.replication = H("replication", e), this.isDomainSocket = !(this.host || "").indexOf("/"), this.application_name = H("application_name", e, "PGAPPNAME"), this.fallback_application_name = H("fallback_application_name", e, false), this.statement_timeout = H("statement_timeout", e, false), this.lock_timeout = H("lock_timeout", e, false), this.idle_in_transaction_session_timeout = H("idle_in_transaction_session_timeout", e, false), this.query_timeout = H("query_timeout", e, false), e.connectionTimeoutMillis === void 0 ? this.connect_timeout = y.env.PGCONNECT_TIMEOUT || 0 : this.connect_timeout = Math.floor(e.connectionTimeoutMillis / 1e3), e.keepAlive === false ? this.keepalives = 0 : e.keepAlive === true && (this.keepalives = 1), typeof e.keepAliveInitialDelayMillis == "number" && (this.keepalives_idle = Math.floor(e.keepAliveInitialDelayMillis / 1e3));
    }
    getLibpqConnectionString(e) {
      var t = [];
      te(t, this, "user"), te(t, this, "password"), te(t, this, "port"), te(t, this, "application_name"), te(
        t,
        this,
        "fallback_application_name"
      ), te(t, this, "connect_timeout"), te(t, this, "options");
      var n = typeof this.ssl == "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
      if (te(t, n, "sslmode"), te(t, n, "sslca"), te(t, n, "sslkey"), te(t, n, "sslcert"), te(t, n, "sslrootcert"), this.database && t.push("dbname=" + De(this.database)), this.replication && t.push("replication=" + De(this.replication)), this.host && t.push("host=" + De(this.host)), this.isDomainSocket) return e(null, t.join(" "));
      this.client_encoding && t.push("client_encoding=" + De(this.client_encoding)), Sc.lookup(this.host, function(i, s) {
        return i ? e(i, null) : (t.push("hostaddr=" + De(s)), e(null, t.join(" ")));
      });
    }
  };
  a(Rr, "ConnectionParameters");
  var Pr = Rr;
  Qs.exports = Pr;
});
var Ws = T((dp, Ns) => {
  "use strict";
  h();
  var Ac = Je(), qs = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/, Br = class Br {
    constructor(e, t) {
      this.command = null, this.rowCount = null, this.oid = null, this.rows = [], this.fields = [], this._parsers = void 0, this._types = t, this.RowCtor = null, this.rowAsArray = e === "array", this.rowAsArray && (this.parseRow = this._parseRowAsArray);
    }
    addCommandComplete(e) {
      var t;
      e.text ? t = qs.exec(e.text) : t = qs.exec(e.command), t && (this.command = t[1], t[3] ? (this.oid = parseInt(
        t[2],
        10
      ), this.rowCount = parseInt(t[3], 10)) : t[2] && (this.rowCount = parseInt(t[2], 10)));
    }
    _parseRowAsArray(e) {
      for (var t = new Array(
        e.length
      ), n = 0, i = e.length; n < i; n++) {
        var s = e[n];
        s !== null ? t[n] = this._parsers[n](s) : t[n] = null;
      }
      return t;
    }
    parseRow(e) {
      for (var t = {}, n = 0, i = e.length; n < i; n++) {
        var s = e[n], o = this.fields[n].name;
        s !== null ? t[o] = this._parsers[n](
          s
        ) : t[o] = null;
      }
      return t;
    }
    addRow(e) {
      this.rows.push(e);
    }
    addFields(e) {
      this.fields = e, this.fields.length && (this._parsers = new Array(e.length));
      for (var t = 0; t < e.length; t++) {
        var n = e[t];
        this._types ? this._parsers[t] = this._types.getTypeParser(n.dataTypeID, n.format || "text") : this._parsers[t] = Ac.getTypeParser(n.dataTypeID, n.format || "text");
      }
    }
  };
  a(Br, "Result");
  var Lr = Br;
  Ns.exports = Lr;
});
var Gs = T((gp, $s) => {
  "use strict";
  h();
  var { EventEmitter: Cc } = ve(), Hs = Ws(), js = rt(), Mr = class Mr extends Cc {
    constructor(e, t, n) {
      super(), e = js.normalizeQueryConfig(e, t, n), this.text = e.text, this.values = e.values, this.rows = e.rows, this.types = e.types, this.name = e.name, this.binary = e.binary, this.portal = e.portal || "", this.callback = e.callback, this._rowMode = e.rowMode, y.domain && e.callback && (this.callback = y.domain.bind(e.callback)), this._result = new Hs(this._rowMode, this.types), this._results = this._result, this.isPreparedStatement = false, this._canceledDueToError = false, this._promise = null;
    }
    requiresPreparation() {
      return this.name || this.rows ? true : !this.text || !this.values ? false : this.values.length > 0;
    }
    _checkForMultirow() {
      this._result.command && (Array.isArray(this._results) || (this._results = [this._result]), this._result = new Hs(this._rowMode, this.types), this._results.push(this._result));
    }
    handleRowDescription(e) {
      this._checkForMultirow(), this._result.addFields(e.fields), this._accumulateRows = this.callback || !this.listeners("row").length;
    }
    handleDataRow(e) {
      let t;
      if (!this._canceledDueToError) {
        try {
          t = this._result.parseRow(
            e.fields
          );
        } catch (n) {
          this._canceledDueToError = n;
          return;
        }
        this.emit("row", t, this._result), this._accumulateRows && this._result.addRow(t);
      }
    }
    handleCommandComplete(e, t) {
      this._checkForMultirow(), this._result.addCommandComplete(
        e
      ), this.rows && t.sync();
    }
    handleEmptyQuery(e) {
      this.rows && e.sync();
    }
    handleError(e, t) {
      if (this._canceledDueToError && (e = this._canceledDueToError, this._canceledDueToError = false), this.callback) return this.callback(e);
      this.emit("error", e);
    }
    handleReadyForQuery(e) {
      if (this._canceledDueToError) return this.handleError(
        this._canceledDueToError,
        e
      );
      if (this.callback) try {
        this.callback(null, this._results);
      } catch (t) {
        y.nextTick(() => {
          throw t;
        });
      }
      this.emit(
        "end",
        this._results
      );
    }
    submit(e) {
      if (typeof this.text != "string" && typeof this.name != "string") return new Error(
        "A query must have either text or a name. Supplying neither is unsupported."
      );
      let t = e.parsedStatements[this.name];
      return this.text && t && this.text !== t ? new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`) : this.values && !Array.isArray(this.values) ? new Error("Query values must be an array") : (this.requiresPreparation() ? this.prepare(e) : e.query(this.text), null);
    }
    hasBeenParsed(e) {
      return this.name && e.parsedStatements[this.name];
    }
    handlePortalSuspended(e) {
      this._getRows(e, this.rows);
    }
    _getRows(e, t) {
      e.execute({ portal: this.portal, rows: t }), t ? e.flush() : e.sync();
    }
    prepare(e) {
      this.isPreparedStatement = true, this.hasBeenParsed(e) || e.parse({ text: this.text, name: this.name, types: this.types });
      try {
        e.bind({ portal: this.portal, statement: this.name, values: this.values, binary: this.binary, valueMapper: js.prepareValue });
      } catch (t) {
        this.handleError(t, e);
        return;
      }
      e.describe({ type: "P", name: this.portal || "" }), this._getRows(e, this.rows);
    }
    handleCopyInResponse(e) {
      e.sendCopyFail("No source stream defined");
    }
    handleCopyData(e, t) {
    }
  };
  a(Mr, "Query");
  var Fr = Mr;
  $s.exports = Fr;
});
var ln = T((_) => {
  "use strict";
  h();
  Object.defineProperty(_, "__esModule", { value: true });
  _.NoticeMessage = _.DataRowMessage = _.CommandCompleteMessage = _.ReadyForQueryMessage = _.NotificationResponseMessage = _.BackendKeyDataMessage = _.AuthenticationMD5Password = _.ParameterStatusMessage = _.ParameterDescriptionMessage = _.RowDescriptionMessage = _.Field = _.CopyResponse = _.CopyDataMessage = _.DatabaseError = _.copyDone = _.emptyQuery = _.replicationStart = _.portalSuspended = _.noData = _.closeComplete = _.bindComplete = _.parseComplete = void 0;
  _.parseComplete = { name: "parseComplete", length: 5 };
  _.bindComplete = { name: "bindComplete", length: 5 };
  _.closeComplete = { name: "closeComplete", length: 5 };
  _.noData = { name: "noData", length: 5 };
  _.portalSuspended = { name: "portalSuspended", length: 5 };
  _.replicationStart = { name: "replicationStart", length: 4 };
  _.emptyQuery = { name: "emptyQuery", length: 4 };
  _.copyDone = { name: "copyDone", length: 4 };
  var zr = class zr extends Error {
    constructor(e, t, n) {
      super(e), this.length = t, this.name = n;
    }
  };
  a(zr, "DatabaseError");
  var kr = zr;
  _.DatabaseError = kr;
  var Yr = class Yr {
    constructor(e, t) {
      this.length = e, this.chunk = t, this.name = "copyData";
    }
  };
  a(Yr, "CopyDataMessage");
  var Or = Yr;
  _.CopyDataMessage = Or;
  var Zr = class Zr {
    constructor(e, t, n, i) {
      this.length = e, this.name = t, this.binary = n, this.columnTypes = new Array(i);
    }
  };
  a(Zr, "CopyResponse");
  var Ur = Zr;
  _.CopyResponse = Ur;
  var Jr = class Jr {
    constructor(e, t, n, i, s, o, u) {
      this.name = e, this.tableID = t, this.columnID = n, this.dataTypeID = i, this.dataTypeSize = s, this.dataTypeModifier = o, this.format = u;
    }
  };
  a(Jr, "Field");
  var Dr = Jr;
  _.Field = Dr;
  var Xr = class Xr {
    constructor(e, t) {
      this.length = e, this.fieldCount = t, this.name = "rowDescription", this.fields = new Array(this.fieldCount);
    }
  };
  a(Xr, "RowDescriptionMessage");
  var Qr = Xr;
  _.RowDescriptionMessage = Qr;
  var en = class en {
    constructor(e, t) {
      this.length = e, this.parameterCount = t, this.name = "parameterDescription", this.dataTypeIDs = new Array(this.parameterCount);
    }
  };
  a(en, "ParameterDescriptionMessage");
  var qr = en;
  _.ParameterDescriptionMessage = qr;
  var tn = class tn {
    constructor(e, t, n) {
      this.length = e, this.parameterName = t, this.parameterValue = n, this.name = "parameterStatus";
    }
  };
  a(tn, "ParameterStatusMessage");
  var Nr = tn;
  _.ParameterStatusMessage = Nr;
  var rn = class rn {
    constructor(e, t) {
      this.length = e, this.salt = t, this.name = "authenticationMD5Password";
    }
  };
  a(rn, "AuthenticationMD5Password");
  var Wr = rn;
  _.AuthenticationMD5Password = Wr;
  var nn = class nn {
    constructor(e, t, n) {
      this.length = e, this.processID = t, this.secretKey = n, this.name = "backendKeyData";
    }
  };
  a(nn, "BackendKeyDataMessage");
  var Hr = nn;
  _.BackendKeyDataMessage = Hr;
  var sn = class sn {
    constructor(e, t, n, i) {
      this.length = e, this.processId = t, this.channel = n, this.payload = i, this.name = "notification";
    }
  };
  a(sn, "NotificationResponseMessage");
  var jr = sn;
  _.NotificationResponseMessage = jr;
  var on = class on {
    constructor(e, t) {
      this.length = e, this.status = t, this.name = "readyForQuery";
    }
  };
  a(on, "ReadyForQueryMessage");
  var $r = on;
  _.ReadyForQueryMessage = $r;
  var an = class an {
    constructor(e, t) {
      this.length = e, this.text = t, this.name = "commandComplete";
    }
  };
  a(an, "CommandCompleteMessage");
  var Gr = an;
  _.CommandCompleteMessage = Gr;
  var un = class un {
    constructor(e, t) {
      this.length = e, this.fields = t, this.name = "dataRow", this.fieldCount = t.length;
    }
  };
  a(un, "DataRowMessage");
  var Kr = un;
  _.DataRowMessage = Kr;
  var cn = class cn {
    constructor(e, t) {
      this.length = e, this.message = t, this.name = "notice";
    }
  };
  a(cn, "NoticeMessage");
  var Vr = cn;
  _.NoticeMessage = Vr;
});
var Ks = T((Bt) => {
  "use strict";
  h();
  Object.defineProperty(Bt, "__esModule", { value: true });
  Bt.Writer = void 0;
  var hn = class hn {
    constructor(e = 256) {
      this.size = e, this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(e);
    }
    ensure(e) {
      if (this.buffer.length - this.offset < e) {
        let n = this.buffer, i = n.length + (n.length >> 1) + e;
        this.buffer = d.allocUnsafe(i), n.copy(
          this.buffer
        );
      }
    }
    addInt32(e) {
      return this.ensure(4), this.buffer[this.offset++] = e >>> 24 & 255, this.buffer[this.offset++] = e >>> 16 & 255, this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addInt16(e) {
      return this.ensure(2), this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addCString(e) {
      if (!e) this.ensure(1);
      else {
        let t = d.byteLength(e);
        this.ensure(t + 1), this.buffer.write(e, this.offset, "utf-8"), this.offset += t;
      }
      return this.buffer[this.offset++] = 0, this;
    }
    addString(e = "") {
      let t = d.byteLength(e);
      return this.ensure(t), this.buffer.write(e, this.offset), this.offset += t, this;
    }
    addInt32PrefixedString(e) {
      let t = d.byteLength(e);
      this.ensure(4 + t);
      let n = this.buffer, i = this.offset;
      return n[i++] = t >>> 24 & 255, n[i++] = t >>> 16 & 255, n[i++] = t >>> 8 & 255, n[i++] = t >>> 0 & 255, n.write(e, i, "utf-8"), this.offset = i + t, this;
    }
    add(e) {
      return this.ensure(e.length), e.copy(this.buffer, this.offset), this.offset += e.length, this;
    }
    join(e) {
      if (e) {
        this.buffer[this.headerPosition] = e;
        let t = this.offset - (this.headerPosition + 1);
        this.buffer.writeInt32BE(t, this.headerPosition + 1);
      }
      return this.buffer.slice(e ? 0 : 5, this.offset);
    }
    flush(e) {
      let t = this.join(e);
      return this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(this.size), t;
    }
    clear() {
      this.offset = 5, this.headerPosition = 0;
    }
  };
  a(hn, "Writer");
  var fn = hn;
  Bt.Writer = fn;
});
var zs = T((Mt) => {
  "use strict";
  h();
  Object.defineProperty(Mt, "__esModule", { value: true });
  Mt.serialize = void 0;
  var pn = Ks(), L = new pn.Writer(), _c = a((r) => {
    L.addInt16(3).addInt16(0);
    for (let n of Object.keys(r)) L.addCString(
      n
    ).addCString(r[n]);
    L.addCString("client_encoding").addCString("UTF8");
    let e = L.addCString("").flush(), t = e.length + 4;
    return new pn.Writer().addInt32(t).add(e).flush();
  }, "startup"), Tc = a(() => {
    let r = d.allocUnsafe(
      8
    );
    return r.writeInt32BE(8, 0), r.writeInt32BE(80877103, 4), r;
  }, "requestSsl"), Ic = a((r) => L.addCString(r).flush(
    112
  ), "password"), Pc = a(function(r, e) {
    return L.addCString(r).addInt32PrefixedString(e), L.flush(112);
  }, "sendSASLInitialResponseMessage"), Rc = a(function(r) {
    return L.addString(r).flush(112);
  }, "sendSCRAMClientFinalMessage"), Lc = a((r) => L.addCString(r).flush(81), "query"), Vs = [], Bc = a((r) => {
    let e = r.name || "";
    e.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", e, e.length), console.error("This can cause conflicts and silent errors executing queries"));
    let t = r.types || Vs, n = t.length, i = L.addCString(e).addCString(r.text).addInt16(n);
    for (let s = 0; s < n; s++) i.addInt32(t[s]);
    return L.flush(80);
  }, "parse"), Qe = new pn.Writer(), Fc = a(function(r, e) {
    for (let t = 0; t < r.length; t++) {
      let n = e ? e(r[t], t) : r[t];
      n == null ? (L.addInt16(0), Qe.addInt32(-1)) : n instanceof d ? (L.addInt16(
        1
      ), Qe.addInt32(n.length), Qe.add(n)) : (L.addInt16(0), Qe.addInt32PrefixedString(n));
    }
  }, "writeValues"), Mc = a(
    (r = {}) => {
      let e = r.portal || "", t = r.statement || "", n = r.binary || false, i = r.values || Vs, s = i.length;
      L.addCString(
        e
      ).addCString(t), L.addInt16(s);
      try {
        Fc(i, r.valueMapper);
      } catch (o) {
        throw L.clear(), Qe.clear(), o;
      }
      return L.addInt16(s), L.add(Qe.flush()), L.addInt16(1), L.addInt16(n ? 1 : 0), L.flush(66);
    },
    "bind"
  ), kc = d.from([
    69,
    0,
    0,
    0,
    9,
    0,
    0,
    0,
    0,
    0
  ]), Oc = a((r) => {
    if (!r || !r.portal && !r.rows) return kc;
    let e = r.portal || "", t = r.rows || 0, n = d.byteLength(
      e
    ), i = 4 + n + 1 + 4, s = d.allocUnsafe(1 + i);
    return s[0] = 69, s.writeInt32BE(i, 1), s.write(e, 5, "utf-8"), s[n + 5] = 0, s.writeUInt32BE(t, s.length - 4), s;
  }, "execute"), Uc = a((r, e) => {
    let t = d.allocUnsafe(16);
    return t.writeInt32BE(
      16,
      0
    ), t.writeInt16BE(1234, 4), t.writeInt16BE(5678, 6), t.writeInt32BE(r, 8), t.writeInt32BE(e, 12), t;
  }, "cancel"), dn = a((r, e) => {
    let n = 4 + d.byteLength(e) + 1, i = d.allocUnsafe(1 + n);
    return i[0] = r, i.writeInt32BE(n, 1), i.write(e, 5, "utf-8"), i[n] = 0, i;
  }, "cstringMessage"), Dc = L.addCString("P").flush(68), Qc = L.addCString("S").flush(68), qc = a((r) => r.name ? dn(68, `${r.type}${r.name || ""}`) : r.type === "P" ? Dc : Qc, "describe"), Nc = a((r) => {
    let e = `${r.type}${r.name || ""}`;
    return dn(67, e);
  }, "close"), Wc = a((r) => L.add(r).flush(100), "copyData"), Hc = a((r) => dn(
    102,
    r
  ), "copyFail"), Ft = a((r) => d.from([r, 0, 0, 0, 4]), "codeOnlyBuffer"), jc = Ft(72), $c = Ft(83), Gc = Ft(88), Kc = Ft(99), Vc = {
    startup: _c,
    password: Ic,
    requestSsl: Tc,
    sendSASLInitialResponseMessage: Pc,
    sendSCRAMClientFinalMessage: Rc,
    query: Lc,
    parse: Bc,
    bind: Mc,
    execute: Oc,
    describe: qc,
    close: Nc,
    flush: a(() => jc, "flush"),
    sync: a(() => $c, "sync"),
    end: a(() => Gc, "end"),
    copyData: Wc,
    copyDone: a(() => Kc, "copyDone"),
    copyFail: Hc,
    cancel: Uc
  };
  Mt.serialize = Vc;
});
var Ys = T((kt) => {
  "use strict";
  h();
  Object.defineProperty(kt, "__esModule", { value: true });
  kt.BufferReader = void 0;
  var mn = class mn {
    constructor(e = 0) {
      this.offset = e, this.buffer = d.allocUnsafe(0), this.encoding = "utf-8";
    }
    setBuffer(e, t) {
      this.offset = e, this.buffer = t;
    }
    int16() {
      let e = this.buffer.readInt16BE(this.offset);
      return this.offset += 2, e;
    }
    byte() {
      let e = this.buffer[this.offset];
      return this.offset++, e;
    }
    int32() {
      let e = this.buffer.readInt32BE(
        this.offset
      );
      return this.offset += 4, e;
    }
    uint32() {
      let e = this.buffer.readUInt32BE(this.offset);
      return this.offset += 4, e;
    }
    string(e) {
      let t = this.buffer.toString(this.encoding, this.offset, this.offset + e);
      return this.offset += e, t;
    }
    cstring() {
      let e = this.offset, t = e;
      for (; this.buffer[t++]; ) ;
      return this.offset = t, this.buffer.toString(this.encoding, e, t - 1);
    }
    bytes(e) {
      let t = this.buffer.slice(this.offset, this.offset + e);
      return this.offset += e, t;
    }
  };
  a(mn, "BufferReader");
  var yn = mn;
  kt.BufferReader = yn;
});
var eo = T((Ot) => {
  "use strict";
  h();
  Object.defineProperty(Ot, "__esModule", { value: true });
  Ot.Parser = void 0;
  var F = ln(), zc = Ys(), wn = 1, Yc = 4, Zs = wn + Yc, Z = -1, gn = d.allocUnsafe(0), xn = class xn {
    constructor(e) {
      if (this.buffer = gn, this.bufferLength = 0, this.bufferOffset = 0, this.reader = new zc.BufferReader(), e?.mode === "binary") throw new Error(
        "Binary mode not supported yet"
      );
      this.mode = e?.mode || "text";
    }
    parse(e, t) {
      this.mergeBuffer(e);
      let n = this.bufferOffset + this.bufferLength, i = this.bufferOffset;
      for (; i + Zs <= n; ) {
        let s = this.buffer[i], o = this.buffer.readUInt32BE(i + wn), u = wn + o;
        if (u + i <= n) {
          let c = this.handlePacket(i + Zs, s, o, this.buffer);
          t(c), i += u;
        } else break;
      }
      i === n ? (this.buffer = gn, this.bufferLength = 0, this.bufferOffset = 0) : (this.bufferLength = n - i, this.bufferOffset = i);
    }
    mergeBuffer(e) {
      if (this.bufferLength > 0) {
        let t = this.bufferLength + e.byteLength;
        if (t + this.bufferOffset > this.buffer.byteLength) {
          let i;
          if (t <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength) i = this.buffer;
          else {
            let s = this.buffer.byteLength * 2;
            for (; t >= s; ) s *= 2;
            i = d.allocUnsafe(s);
          }
          this.buffer.copy(i, 0, this.bufferOffset, this.bufferOffset + this.bufferLength), this.buffer = i, this.bufferOffset = 0;
        }
        e.copy(
          this.buffer,
          this.bufferOffset + this.bufferLength
        ), this.bufferLength = t;
      } else this.buffer = e, this.bufferOffset = 0, this.bufferLength = e.byteLength;
    }
    handlePacket(e, t, n, i) {
      let { reader: s } = this;
      s.setBuffer(e, i);
      let o;
      switch (t) {
        case 50:
          o = F.bindComplete;
          break;
        case 49:
          o = F.parseComplete;
          break;
        case 51:
          o = F.closeComplete;
          break;
        case 110:
          o = F.noData;
          break;
        case 115:
          o = F.portalSuspended;
          break;
        case 99:
          o = F.copyDone;
          break;
        case 87:
          o = F.replicationStart;
          break;
        case 73:
          o = F.emptyQuery;
          break;
        case 68:
          o = ol(s);
          break;
        case 67:
          o = Jc(s);
          break;
        case 90:
          o = Zc(s);
          break;
        case 65:
          o = rl(s);
          break;
        case 82:
          o = cl(s, n);
          break;
        case 83:
          o = al(s);
          break;
        case 75:
          o = ul(s);
          break;
        case 69:
          o = Js(s, "error");
          break;
        case 78:
          o = Js(s, "notice");
          break;
        case 84:
          o = nl(s);
          break;
        case 116:
          o = sl(s);
          break;
        case 71:
          o = el(
            s
          );
          break;
        case 72:
          o = tl(s);
          break;
        case 100:
          o = Xc(s, n);
          break;
        default:
          return new F.DatabaseError("received invalid response: " + t.toString(16), n, "error");
      }
      return s.setBuffer(0, gn), o.length = n, o;
    }
  };
  a(xn, "Parser");
  var bn = xn;
  Ot.Parser = bn;
  var Zc = a((r) => {
    let e = r.string(1);
    return new F.ReadyForQueryMessage(Z, e);
  }, "parseReadyForQueryMessage"), Jc = a((r) => {
    let e = r.cstring();
    return new F.CommandCompleteMessage(Z, e);
  }, "parseCommandCompleteMessage"), Xc = a((r, e) => {
    let t = r.bytes(e - 4);
    return new F.CopyDataMessage(Z, t);
  }, "parseCopyData"), el = a((r) => Xs(r, "copyInResponse"), "parseCopyInMessage"), tl = a((r) => Xs(r, "copyOutResponse"), "parseCopyOutMessage"), Xs = a((r, e) => {
    let t = r.byte() !== 0, n = r.int16(), i = new F.CopyResponse(Z, e, t, n);
    for (let s = 0; s < n; s++) i.columnTypes[s] = r.int16();
    return i;
  }, "parseCopyMessage"), rl = a((r) => {
    let e = r.int32(), t = r.cstring(), n = r.cstring();
    return new F.NotificationResponseMessage(Z, e, t, n);
  }, "parseNotificationMessage"), nl = a((r) => {
    let e = r.int16(), t = new F.RowDescriptionMessage(Z, e);
    for (let n = 0; n < e; n++) t.fields[n] = il(r);
    return t;
  }, "parseRowDescriptionMessage"), il = a((r) => {
    let e = r.cstring(), t = r.uint32(), n = r.int16(), i = r.uint32(), s = r.int16(), o = r.int32(), u = r.int16() === 0 ? "text" : "binary";
    return new F.Field(e, t, n, i, s, o, u);
  }, "parseField"), sl = a((r) => {
    let e = r.int16(), t = new F.ParameterDescriptionMessage(Z, e);
    for (let n = 0; n < e; n++) t.dataTypeIDs[n] = r.uint32();
    return t;
  }, "parseParameterDescriptionMessage"), ol = a((r) => {
    let e = r.int16(), t = new Array(e);
    for (let n = 0; n < e; n++) {
      let i = r.int32();
      t[n] = i === -1 ? null : r.string(i);
    }
    return new F.DataRowMessage(Z, t);
  }, "parseDataRowMessage"), al = a((r) => {
    let e = r.cstring(), t = r.cstring();
    return new F.ParameterStatusMessage(Z, e, t);
  }, "parseParameterStatusMessage"), ul = a((r) => {
    let e = r.int32(), t = r.int32();
    return new F.BackendKeyDataMessage(
      Z,
      e,
      t
    );
  }, "parseBackendKeyData"), cl = a((r, e) => {
    let t = r.int32(), n = { name: "authenticationOk", length: e };
    switch (t) {
      case 0:
        break;
      case 3:
        n.length === 8 && (n.name = "authenticationCleartextPassword");
        break;
      case 5:
        if (n.length === 12) {
          n.name = "authenticationMD5Password";
          let i = r.bytes(4);
          return new F.AuthenticationMD5Password(Z, i);
        }
        break;
      case 10:
        {
          n.name = "authenticationSASL", n.mechanisms = [];
          let i;
          do
            i = r.cstring(), i && n.mechanisms.push(i);
          while (i);
        }
        break;
      case 11:
        n.name = "authenticationSASLContinue", n.data = r.string(e - 8);
        break;
      case 12:
        n.name = "authenticationSASLFinal", n.data = r.string(e - 8);
        break;
      default:
        throw new Error("Unknown authenticationOk message type " + t);
    }
    return n;
  }, "parseAuthenticationResponse"), Js = a((r, e) => {
    let t = {}, n = r.string(1);
    for (; n !== "\0"; ) t[n] = r.cstring(), n = r.string(1);
    let i = t.M, s = e === "notice" ? new F.NoticeMessage(Z, i) : new F.DatabaseError(
      i,
      Z,
      e
    );
    return s.severity = t.S, s.code = t.C, s.detail = t.D, s.hint = t.H, s.position = t.P, s.internalPosition = t.p, s.internalQuery = t.q, s.where = t.W, s.schema = t.s, s.table = t.t, s.column = t.c, s.dataType = t.d, s.constraint = t.n, s.file = t.F, s.line = t.L, s.routine = t.R, s;
  }, "parseErrorMessage");
});
var vn = T((_e) => {
  "use strict";
  h();
  Object.defineProperty(_e, "__esModule", { value: true });
  _e.DatabaseError = _e.serialize = void 0;
  _e.parse = pl;
  var ll = ln();
  Object.defineProperty(_e, "DatabaseError", { enumerable: true, get: a(
    function() {
      return ll.DatabaseError;
    },
    "get"
  ) });
  var fl = zs();
  Object.defineProperty(_e, "serialize", {
    enumerable: true,
    get: a(function() {
      return fl.serialize;
    }, "get")
  });
  var hl = eo();
  function pl(r, e) {
    let t = new hl.Parser();
    return r.on("data", (n) => t.parse(n, e)), new Promise((n) => r.on("end", () => n()));
  }
  a(pl, "parse");
});
var to = {};
se(to, { connect: () => dl });
function dl({ socket: r, servername: e }) {
  return r.startTls(e), r;
}
var ro = K(
  () => {
    "use strict";
    h();
    a(dl, "connect");
  }
);
var An = T((qp, so) => {
  "use strict";
  h();
  var no = (Ge(), O(Ti)), yl = ve().EventEmitter, { parse: ml, serialize: D } = vn(), io = D.flush(), gl = D.sync(), wl = D.end(), En = class En extends yl {
    constructor(e) {
      super(), e = e || {}, this.stream = e.stream || new no.Socket(), this._keepAlive = e.keepAlive, this._keepAliveInitialDelayMillis = e.keepAliveInitialDelayMillis, this.lastBuffer = false, this.parsedStatements = {}, this.ssl = e.ssl || false, this._ending = false, this._emitMessage = false;
      var t = this;
      this.on("newListener", function(n) {
        n === "message" && (t._emitMessage = true);
      });
    }
    connect(e, t) {
      var n = this;
      this._connecting = true, this.stream.setNoDelay(true), this.stream.connect(e, t), this.stream.once("connect", function() {
        n._keepAlive && n.stream.setKeepAlive(true, n._keepAliveInitialDelayMillis), n.emit("connect");
      });
      let i = a(function(s) {
        n._ending && (s.code === "ECONNRESET" || s.code === "EPIPE") || n.emit("error", s);
      }, "reportStreamError");
      if (this.stream.on("error", i), this.stream.on("close", function() {
        n.emit("end");
      }), !this.ssl) return this.attachListeners(
        this.stream
      );
      this.stream.once("data", function(s) {
        var o = s.toString("utf8");
        switch (o) {
          case "S":
            break;
          case "N":
            return n.stream.end(), n.emit("error", new Error("The server does not support SSL connections"));
          default:
            return n.stream.end(), n.emit("error", new Error("There was an error establishing an SSL connection"));
        }
        var u = (ro(), O(to));
        let c = { socket: n.stream };
        n.ssl !== true && (Object.assign(c, n.ssl), "key" in n.ssl && (c.key = n.ssl.key)), no.isIP(t) === 0 && (c.servername = t);
        try {
          n.stream = u.connect(c);
        } catch (l) {
          return n.emit(
            "error",
            l
          );
        }
        n.attachListeners(n.stream), n.stream.on("error", i), n.emit("sslconnect");
      });
    }
    attachListeners(e) {
      e.on(
        "end",
        () => {
          this.emit("end");
        }
      ), ml(e, (t) => {
        var n = t.name === "error" ? "errorMessage" : t.name;
        this._emitMessage && this.emit("message", t), this.emit(n, t);
      });
    }
    requestSsl() {
      this.stream.write(D.requestSsl());
    }
    startup(e) {
      this.stream.write(D.startup(e));
    }
    cancel(e, t) {
      this._send(D.cancel(e, t));
    }
    password(e) {
      this._send(D.password(e));
    }
    sendSASLInitialResponseMessage(e, t) {
      this._send(D.sendSASLInitialResponseMessage(e, t));
    }
    sendSCRAMClientFinalMessage(e) {
      this._send(D.sendSCRAMClientFinalMessage(
        e
      ));
    }
    _send(e) {
      return this.stream.writable ? this.stream.write(e) : false;
    }
    query(e) {
      this._send(D.query(e));
    }
    parse(e) {
      this._send(D.parse(e));
    }
    bind(e) {
      this._send(D.bind(e));
    }
    execute(e) {
      this._send(D.execute(e));
    }
    flush() {
      this.stream.writable && this.stream.write(io);
    }
    sync() {
      this._ending = true, this._send(io), this._send(gl);
    }
    ref() {
      this.stream.ref();
    }
    unref() {
      this.stream.unref();
    }
    end() {
      if (this._ending = true, !this._connecting || !this.stream.writable) {
        this.stream.end();
        return;
      }
      return this.stream.write(wl, () => {
        this.stream.end();
      });
    }
    close(e) {
      this._send(D.close(e));
    }
    describe(e) {
      this._send(D.describe(e));
    }
    sendCopyFromChunk(e) {
      this._send(D.copyData(e));
    }
    endCopyFrom() {
      this._send(D.copyDone());
    }
    sendCopyFail(e) {
      this._send(D.copyFail(e));
    }
  };
  a(En, "Connection");
  var Sn = En;
  so.exports = Sn;
});
var uo = T((jp, ao) => {
  "use strict";
  h();
  var bl = ve().EventEmitter, Hp = (it(), O(nt)), xl = rt(), Cn = xs(), vl = Ls(), Sl = _t(), El = Lt(), oo = Gs(), Al = tt(), Cl = An(), _n = class _n extends bl {
    constructor(e) {
      super(), this.connectionParameters = new El(e), this.user = this.connectionParameters.user, this.database = this.connectionParameters.database, this.port = this.connectionParameters.port, this.host = this.connectionParameters.host, Object.defineProperty(
        this,
        "password",
        { configurable: true, enumerable: false, writable: true, value: this.connectionParameters.password }
      ), this.replication = this.connectionParameters.replication;
      var t = e || {};
      this._Promise = t.Promise || b.Promise, this._types = new Sl(t.types), this._ending = false, this._connecting = false, this._connected = false, this._connectionError = false, this._queryable = true, this.connection = t.connection || new Cl({ stream: t.stream, ssl: this.connectionParameters.ssl, keepAlive: t.keepAlive || false, keepAliveInitialDelayMillis: t.keepAliveInitialDelayMillis || 0, encoding: this.connectionParameters.client_encoding || "utf8" }), this.queryQueue = [], this.binary = t.binary || Al.binary, this.processID = null, this.secretKey = null, this.ssl = this.connectionParameters.ssl || false, this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this._connectionTimeoutMillis = t.connectionTimeoutMillis || 0;
    }
    _errorAllQueries(e) {
      let t = a((n) => {
        y.nextTick(() => {
          n.handleError(e, this.connection);
        });
      }, "enqueueError");
      this.activeQuery && (t(this.activeQuery), this.activeQuery = null), this.queryQueue.forEach(t), this.queryQueue.length = 0;
    }
    _connect(e) {
      var t = this, n = this.connection;
      if (this._connectionCallback = e, this._connecting || this._connected) {
        let i = new Error("Client has already been connected. You cannot reuse a client.");
        y.nextTick(
          () => {
            e(i);
          }
        );
        return;
      }
      this._connecting = true, this.connectionTimeoutHandle, this._connectionTimeoutMillis > 0 && (this.connectionTimeoutHandle = setTimeout(() => {
        n._ending = true, n.stream.destroy(new Error("timeout expired"));
      }, this._connectionTimeoutMillis)), this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
        t.ssl ? n.requestSsl() : n.startup(t.getStartupConf());
      }), n.on("sslconnect", function() {
        n.startup(t.getStartupConf());
      }), this._attachListeners(
        n
      ), n.once("end", () => {
        let i = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
        clearTimeout(this.connectionTimeoutHandle), this._errorAllQueries(i), this._ending || (this._connecting && !this._connectionError ? this._connectionCallback ? this._connectionCallback(i) : this._handleErrorEvent(i) : this._connectionError || this._handleErrorEvent(i)), y.nextTick(() => {
          this.emit("end");
        });
      });
    }
    connect(e) {
      if (e) {
        this._connect(e);
        return;
      }
      return new this._Promise((t, n) => {
        this._connect((i) => {
          i ? n(i) : t();
        });
      });
    }
    _attachListeners(e) {
      e.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this)), e.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this)), e.on("authenticationSASL", this._handleAuthSASL.bind(this)), e.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this)), e.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this)), e.on("backendKeyData", this._handleBackendKeyData.bind(this)), e.on("error", this._handleErrorEvent.bind(this)), e.on("errorMessage", this._handleErrorMessage.bind(this)), e.on("readyForQuery", this._handleReadyForQuery.bind(this)), e.on("notice", this._handleNotice.bind(this)), e.on("rowDescription", this._handleRowDescription.bind(this)), e.on("dataRow", this._handleDataRow.bind(this)), e.on("portalSuspended", this._handlePortalSuspended.bind(
        this
      )), e.on("emptyQuery", this._handleEmptyQuery.bind(this)), e.on("commandComplete", this._handleCommandComplete.bind(this)), e.on("parseComplete", this._handleParseComplete.bind(this)), e.on("copyInResponse", this._handleCopyInResponse.bind(this)), e.on("copyData", this._handleCopyData.bind(this)), e.on("notification", this._handleNotification.bind(this));
    }
    _checkPgPass(e) {
      let t = this.connection;
      typeof this.password == "function" ? this._Promise.resolve().then(() => this.password()).then((n) => {
        if (n !== void 0) {
          if (typeof n != "string") {
            t.emit("error", new TypeError(
              "Password must be a string"
            ));
            return;
          }
          this.connectionParameters.password = this.password = n;
        } else this.connectionParameters.password = this.password = null;
        e();
      }).catch((n) => {
        t.emit("error", n);
      }) : this.password !== null ? e() : vl(
        this.connectionParameters,
        (n) => {
          n !== void 0 && (this.connectionParameters.password = this.password = n), e();
        }
      );
    }
    _handleAuthCleartextPassword(e) {
      this._checkPgPass(() => {
        this.connection.password(this.password);
      });
    }
    _handleAuthMD5Password(e) {
      this._checkPgPass(
        () => {
          let t = xl.postgresMd5PasswordHash(this.user, this.password, e.salt);
          this.connection.password(t);
        }
      );
    }
    _handleAuthSASL(e) {
      this._checkPgPass(() => {
        this.saslSession = Cn.startSession(e.mechanisms), this.connection.sendSASLInitialResponseMessage(
          this.saslSession.mechanism,
          this.saslSession.response
        );
      });
    }
    _handleAuthSASLContinue(e) {
      Cn.continueSession(
        this.saslSession,
        this.password,
        e.data
      ), this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
    }
    _handleAuthSASLFinal(e) {
      Cn.finalizeSession(this.saslSession, e.data), this.saslSession = null;
    }
    _handleBackendKeyData(e) {
      this.processID = e.processID, this.secretKey = e.secretKey;
    }
    _handleReadyForQuery(e) {
      this._connecting && (this._connecting = false, this._connected = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback && (this._connectionCallback(null, this), this._connectionCallback = null), this.emit("connect"));
      let { activeQuery: t } = this;
      this.activeQuery = null, this.readyForQuery = true, t && t.handleReadyForQuery(this.connection), this._pulseQueryQueue();
    }
    _handleErrorWhileConnecting(e) {
      if (!this._connectionError) {
        if (this._connectionError = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback) return this._connectionCallback(e);
        this.emit("error", e);
      }
    }
    _handleErrorEvent(e) {
      if (this._connecting) return this._handleErrorWhileConnecting(e);
      this._queryable = false, this._errorAllQueries(e), this.emit("error", e);
    }
    _handleErrorMessage(e) {
      if (this._connecting) return this._handleErrorWhileConnecting(e);
      let t = this.activeQuery;
      if (!t) {
        this._handleErrorEvent(e);
        return;
      }
      this.activeQuery = null, t.handleError(
        e,
        this.connection
      );
    }
    _handleRowDescription(e) {
      this.activeQuery.handleRowDescription(e);
    }
    _handleDataRow(e) {
      this.activeQuery.handleDataRow(e);
    }
    _handlePortalSuspended(e) {
      this.activeQuery.handlePortalSuspended(this.connection);
    }
    _handleEmptyQuery(e) {
      this.activeQuery.handleEmptyQuery(this.connection);
    }
    _handleCommandComplete(e) {
      this.activeQuery.handleCommandComplete(e, this.connection);
    }
    _handleParseComplete(e) {
      this.activeQuery.name && (this.connection.parsedStatements[this.activeQuery.name] = this.activeQuery.text);
    }
    _handleCopyInResponse(e) {
      this.activeQuery.handleCopyInResponse(this.connection);
    }
    _handleCopyData(e) {
      this.activeQuery.handleCopyData(
        e,
        this.connection
      );
    }
    _handleNotification(e) {
      this.emit("notification", e);
    }
    _handleNotice(e) {
      this.emit("notice", e);
    }
    getStartupConf() {
      var e = this.connectionParameters, t = { user: e.user, database: e.database }, n = e.application_name || e.fallback_application_name;
      return n && (t.application_name = n), e.replication && (t.replication = "" + e.replication), e.statement_timeout && (t.statement_timeout = String(parseInt(e.statement_timeout, 10))), e.lock_timeout && (t.lock_timeout = String(parseInt(e.lock_timeout, 10))), e.idle_in_transaction_session_timeout && (t.idle_in_transaction_session_timeout = String(parseInt(e.idle_in_transaction_session_timeout, 10))), e.options && (t.options = e.options), t;
    }
    cancel(e, t) {
      if (e.activeQuery === t) {
        var n = this.connection;
        this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
          n.cancel(
            e.processID,
            e.secretKey
          );
        });
      } else e.queryQueue.indexOf(t) !== -1 && e.queryQueue.splice(e.queryQueue.indexOf(t), 1);
    }
    setTypeParser(e, t, n) {
      return this._types.setTypeParser(e, t, n);
    }
    getTypeParser(e, t) {
      return this._types.getTypeParser(e, t);
    }
    escapeIdentifier(e) {
      return '"' + e.replace(/"/g, '""') + '"';
    }
    escapeLiteral(e) {
      for (var t = false, n = "'", i = 0; i < e.length; i++) {
        var s = e[i];
        s === "'" ? n += s + s : s === "\\" ? (n += s + s, t = true) : n += s;
      }
      return n += "'", t === true && (n = " E" + n), n;
    }
    _pulseQueryQueue() {
      if (this.readyForQuery === true) if (this.activeQuery = this.queryQueue.shift(), this.activeQuery) {
        this.readyForQuery = false, this.hasExecuted = true;
        let e = this.activeQuery.submit(this.connection);
        e && y.nextTick(() => {
          this.activeQuery.handleError(e, this.connection), this.readyForQuery = true, this._pulseQueryQueue();
        });
      } else this.hasExecuted && (this.activeQuery = null, this.emit("drain"));
    }
    query(e, t, n) {
      var i, s, o, u, c;
      if (e == null) throw new TypeError(
        "Client was passed a null or undefined query"
      );
      return typeof e.submit == "function" ? (o = e.query_timeout || this.connectionParameters.query_timeout, s = i = e, typeof t == "function" && (i.callback = i.callback || t)) : (o = this.connectionParameters.query_timeout, i = new oo(e, t, n), i.callback || (s = new this._Promise((l, f) => {
        i.callback = (m, g) => m ? f(m) : l(g);
      }))), o && (c = i.callback, u = setTimeout(() => {
        var l = new Error("Query read timeout");
        y.nextTick(
          () => {
            i.handleError(l, this.connection);
          }
        ), c(l), i.callback = () => {
        };
        var f = this.queryQueue.indexOf(i);
        f > -1 && this.queryQueue.splice(f, 1), this._pulseQueryQueue();
      }, o), i.callback = (l, f) => {
        clearTimeout(u), c(l, f);
      }), this.binary && !i.binary && (i.binary = true), i._result && !i._result._types && (i._result._types = this._types), this._queryable ? this._ending ? (y.nextTick(() => {
        i.handleError(new Error("Client was closed and is not queryable"), this.connection);
      }), s) : (this.queryQueue.push(i), this._pulseQueryQueue(), s) : (y.nextTick(() => {
        i.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
      }), s);
    }
    ref() {
      this.connection.ref();
    }
    unref() {
      this.connection.unref();
    }
    end(e) {
      if (this._ending = true, !this.connection._connecting) if (e) e();
      else return this._Promise.resolve();
      if (this.activeQuery || !this._queryable ? this.connection.stream.destroy() : this.connection.end(), e) this.connection.once("end", e);
      else return new this._Promise((t) => {
        this.connection.once("end", t);
      });
    }
  };
  a(_n, "Client");
  var Ut = _n;
  Ut.Query = oo;
  ao.exports = Ut;
});
var ho = T((Kp, fo) => {
  "use strict";
  h();
  var _l = ve().EventEmitter, co = a(function() {
  }, "NOOP"), lo = a((r, e) => {
    let t = r.findIndex(e);
    return t === -1 ? void 0 : r.splice(t, 1)[0];
  }, "removeWhere"), Pn = class Pn {
    constructor(e, t, n) {
      this.client = e, this.idleListener = t, this.timeoutId = n;
    }
  };
  a(Pn, "IdleItem");
  var Tn = Pn, Rn = class Rn {
    constructor(e) {
      this.callback = e;
    }
  };
  a(Rn, "PendingItem");
  var qe = Rn;
  function Tl() {
    throw new Error("Release called on client which has already been released to the pool.");
  }
  a(Tl, "throwOnDoubleRelease");
  function Dt(r, e) {
    if (e)
      return { callback: e, result: void 0 };
    let t, n, i = a(function(o, u) {
      o ? t(o) : n(u);
    }, "cb"), s = new r(function(o, u) {
      n = o, t = u;
    }).catch((o) => {
      throw Error.captureStackTrace(o), o;
    });
    return { callback: i, result: s };
  }
  a(Dt, "promisify");
  function Il(r, e) {
    return a(function t(n) {
      n.client = e, e.removeListener("error", t), e.on("error", () => {
        r.log(
          "additional client error after disconnection due to error",
          n
        );
      }), r._remove(e), r.emit("error", n, e);
    }, "idleListener");
  }
  a(Il, "makeIdleListener");
  var Ln = class Ln extends _l {
    constructor(e, t) {
      super(), this.options = Object.assign({}, e), e != null && "password" in e && Object.defineProperty(this.options, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: e.password
      }), e != null && e.ssl && e.ssl.key && Object.defineProperty(this.options.ssl, "key", { enumerable: false }), this.options.max = this.options.max || this.options.poolSize || 10, this.options.min = this.options.min || 0, this.options.maxUses = this.options.maxUses || 1 / 0, this.options.allowExitOnIdle = this.options.allowExitOnIdle || false, this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0, this.log = this.options.log || function() {
      }, this.Client = this.options.Client || t || ot().Client, this.Promise = this.options.Promise || b.Promise, typeof this.options.idleTimeoutMillis > "u" && (this.options.idleTimeoutMillis = 1e4), this._clients = [], this._idle = [], this._expired = /* @__PURE__ */ new WeakSet(), this._pendingQueue = [], this._endCallback = void 0, this.ending = false, this.ended = false;
    }
    _isFull() {
      return this._clients.length >= this.options.max;
    }
    _isAboveMin() {
      return this._clients.length > this.options.min;
    }
    _pulseQueue() {
      if (this.log("pulse queue"), this.ended) {
        this.log("pulse queue ended");
        return;
      }
      if (this.ending) {
        this.log("pulse queue on ending"), this._idle.length && this._idle.slice().map((t) => {
          this._remove(t.client);
        }), this._clients.length || (this.ended = true, this._endCallback());
        return;
      }
      if (!this._pendingQueue.length) {
        this.log("no queued requests");
        return;
      }
      if (!this._idle.length && this._isFull()) return;
      let e = this._pendingQueue.shift();
      if (this._idle.length) {
        let t = this._idle.pop();
        clearTimeout(
          t.timeoutId
        );
        let n = t.client;
        n.ref && n.ref();
        let i = t.idleListener;
        return this._acquireClient(n, e, i, false);
      }
      if (!this._isFull()) return this.newClient(e);
      throw new Error("unexpected condition");
    }
    _remove(e) {
      let t = lo(
        this._idle,
        (n) => n.client === e
      );
      t !== void 0 && clearTimeout(t.timeoutId), this._clients = this._clients.filter(
        (n) => n !== e
      ), e.end(), this.emit("remove", e);
    }
    connect(e) {
      if (this.ending) {
        let i = new Error("Cannot use a pool after calling end on the pool");
        return e ? e(i) : this.Promise.reject(i);
      }
      let t = Dt(this.Promise, e), n = t.result;
      if (this._isFull() || this._idle.length) {
        if (this._idle.length && y.nextTick(() => this._pulseQueue()), !this.options.connectionTimeoutMillis) return this._pendingQueue.push(new qe(t.callback)), n;
        let i = a((u, c, l) => {
          clearTimeout(o), t.callback(u, c, l);
        }, "queueCallback"), s = new qe(i), o = setTimeout(() => {
          lo(
            this._pendingQueue,
            (u) => u.callback === i
          ), s.timedOut = true, t.callback(new Error("timeout exceeded when trying to connect"));
        }, this.options.connectionTimeoutMillis);
        return o.unref && o.unref(), this._pendingQueue.push(s), n;
      }
      return this.newClient(new qe(t.callback)), n;
    }
    newClient(e) {
      let t = new this.Client(this.options);
      this._clients.push(
        t
      );
      let n = Il(this, t);
      this.log("checking client timeout");
      let i, s = false;
      this.options.connectionTimeoutMillis && (i = setTimeout(() => {
        this.log("ending client due to timeout"), s = true, t.connection ? t.connection.stream.destroy() : t.end();
      }, this.options.connectionTimeoutMillis)), this.log("connecting new client"), t.connect((o) => {
        if (i && clearTimeout(i), t.on("error", n), o) this.log("client failed to connect", o), this._clients = this._clients.filter((u) => u !== t), s && (o = new Error("Connection terminated due to connection timeout", { cause: o })), this._pulseQueue(), e.timedOut || e.callback(o, void 0, co);
        else {
          if (this.log("new client connected"), this.options.maxLifetimeSeconds !== 0) {
            let u = setTimeout(() => {
              this.log("ending client due to expired lifetime"), this._expired.add(t), this._idle.findIndex((l) => l.client === t) !== -1 && this._acquireClient(
                t,
                new qe((l, f, m) => m()),
                n,
                false
              );
            }, this.options.maxLifetimeSeconds * 1e3);
            u.unref(), t.once("end", () => clearTimeout(u));
          }
          return this._acquireClient(t, e, n, true);
        }
      });
    }
    _acquireClient(e, t, n, i) {
      i && this.emit("connect", e), this.emit("acquire", e), e.release = this._releaseOnce(e, n), e.removeListener("error", n), t.timedOut ? i && this.options.verify ? this.options.verify(e, e.release) : e.release() : i && this.options.verify ? this.options.verify(e, (s) => {
        if (s) return e.release(s), t.callback(s, void 0, co);
        t.callback(void 0, e, e.release);
      }) : t.callback(void 0, e, e.release);
    }
    _releaseOnce(e, t) {
      let n = false;
      return (i) => {
        n && Tl(), n = true, this._release(e, t, i);
      };
    }
    _release(e, t, n) {
      if (e.on("error", t), e._poolUseCount = (e._poolUseCount || 0) + 1, this.emit("release", n, e), n || this.ending || !e._queryable || e._ending || e._poolUseCount >= this.options.maxUses) {
        e._poolUseCount >= this.options.maxUses && this.log("remove expended client"), this._remove(e), this._pulseQueue();
        return;
      }
      if (this._expired.has(e)) {
        this.log("remove expired client"), this._expired.delete(e), this._remove(e), this._pulseQueue();
        return;
      }
      let s;
      this.options.idleTimeoutMillis && this._isAboveMin() && (s = setTimeout(() => {
        this.log("remove idle client"), this._remove(e);
      }, this.options.idleTimeoutMillis), this.options.allowExitOnIdle && s.unref()), this.options.allowExitOnIdle && e.unref(), this._idle.push(new Tn(
        e,
        t,
        s
      )), this._pulseQueue();
    }
    query(e, t, n) {
      if (typeof e == "function") {
        let s = Dt(this.Promise, e);
        return x(function() {
          return s.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
        }), s.result;
      }
      typeof t == "function" && (n = t, t = void 0);
      let i = Dt(this.Promise, n);
      return n = i.callback, this.connect((s, o) => {
        if (s) return n(s);
        let u = false, c = a((l) => {
          u || (u = true, o.release(l), n(l));
        }, "onError");
        o.once("error", c), this.log("dispatching query");
        try {
          o.query(e, t, (l, f) => {
            if (this.log("query dispatched"), o.removeListener(
              "error",
              c
            ), !u) return u = true, o.release(l), l ? n(l) : n(void 0, f);
          });
        } catch (l) {
          return o.release(l), n(l);
        }
      }), i.result;
    }
    end(e) {
      if (this.log("ending"), this.ending) {
        let n = new Error("Called end on pool more than once");
        return e ? e(n) : this.Promise.reject(n);
      }
      this.ending = true;
      let t = Dt(this.Promise, e);
      return this._endCallback = t.callback, this._pulseQueue(), t.result;
    }
    get waitingCount() {
      return this._pendingQueue.length;
    }
    get idleCount() {
      return this._idle.length;
    }
    get expiredCount() {
      return this._clients.reduce((e, t) => e + (this._expired.has(t) ? 1 : 0), 0);
    }
    get totalCount() {
      return this._clients.length;
    }
  };
  a(Ln, "Pool");
  var In = Ln;
  fo.exports = In;
});
var po = {};
se(po, { default: () => Pl });
var Pl;
var yo = K(() => {
  "use strict";
  h();
  Pl = {};
});
var mo = T((Zp, Rl) => {
  Rl.exports = { name: "pg", version: "8.8.0", description: "PostgreSQL client - pure javascript & libpq with the same API", keywords: [
    "database",
    "libpq",
    "pg",
    "postgre",
    "postgres",
    "postgresql",
    "rdbms"
  ], homepage: "https://github.com/brianc/node-postgres", repository: { type: "git", url: "git://github.com/brianc/node-postgres.git", directory: "packages/pg" }, author: "Brian Carlson <brian.m.carlson@gmail.com>", main: "./lib", dependencies: { "buffer-writer": "2.0.0", "packet-reader": "1.0.0", "pg-connection-string": "^2.5.0", "pg-pool": "^3.5.2", "pg-protocol": "^1.5.0", "pg-types": "^2.1.0", pgpass: "1.x" }, devDependencies: {
    async: "2.6.4",
    bluebird: "3.5.2",
    co: "4.6.0",
    "pg-copy-streams": "0.3.0"
  }, peerDependencies: { "pg-native": ">=3.0.1" }, peerDependenciesMeta: { "pg-native": { optional: true } }, scripts: { test: "make test-all" }, files: ["lib", "SPONSORS.md"], license: "MIT", engines: { node: ">= 8.0.0" }, gitHead: "c99fb2c127ddf8d712500db2c7b9a5491a178655" };
});
var bo = T((Jp, wo) => {
  "use strict";
  h();
  var go = ve().EventEmitter, Ll = (it(), O(nt)), Bn = rt(), Ne = wo.exports = function(r, e, t) {
    go.call(this), r = Bn.normalizeQueryConfig(r, e, t), this.text = r.text, this.values = r.values, this.name = r.name, this.callback = r.callback, this.state = "new", this._arrayMode = r.rowMode === "array", this._emitRowEvents = false, this.on("newListener", function(n) {
      n === "row" && (this._emitRowEvents = true);
    }.bind(this));
  };
  Ll.inherits(Ne, go);
  var Bl = { sqlState: "code", statementPosition: "position", messagePrimary: "message", context: "where", schemaName: "schema", tableName: "table", columnName: "column", dataTypeName: "dataType", constraintName: "constraint", sourceFile: "file", sourceLine: "line", sourceFunction: "routine" };
  Ne.prototype.handleError = function(r) {
    var e = this.native.pq.resultErrorFields();
    if (e) for (var t in e) {
      var n = Bl[t] || t;
      r[n] = e[t];
    }
    this.callback ? this.callback(r) : this.emit("error", r), this.state = "error";
  };
  Ne.prototype.then = function(r, e) {
    return this._getPromise().then(
      r,
      e
    );
  };
  Ne.prototype.catch = function(r) {
    return this._getPromise().catch(r);
  };
  Ne.prototype._getPromise = function() {
    return this._promise ? this._promise : (this._promise = new Promise(function(r, e) {
      this._once("end", r), this._once("error", e);
    }.bind(this)), this._promise);
  };
  Ne.prototype.submit = function(r) {
    this.state = "running";
    var e = this;
    this.native = r.native, r.native.arrayMode = this._arrayMode;
    var t = a(function(s, o, u) {
      if (r.native.arrayMode = false, x(function() {
        e.emit("_done");
      }), s) return e.handleError(s);
      e._emitRowEvents && (u.length > 1 ? o.forEach(
        (c, l) => {
          c.forEach((f) => {
            e.emit("row", f, u[l]);
          });
        }
      ) : o.forEach(function(c) {
        e.emit("row", c, u);
      })), e.state = "end", e.emit("end", u), e.callback && e.callback(null, u);
    }, "after");
    if (y.domain && (t = y.domain.bind(t)), this.name) {
      this.name.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", this.name, this.name.length), console.error("This can cause conflicts and silent errors executing queries"));
      var n = (this.values || []).map(Bn.prepareValue);
      if (r.namedQueries[this.name]) {
        if (this.text && r.namedQueries[this.name] !== this.text) {
          let s = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
          return t(s);
        }
        return r.native.execute(this.name, n, t);
      }
      return r.native.prepare(this.name, this.text, n.length, function(s) {
        return s ? t(s) : (r.namedQueries[e.name] = e.text, e.native.execute(e.name, n, t));
      });
    } else if (this.values) {
      if (!Array.isArray(
        this.values
      )) {
        let s = new Error("Query values must be an array");
        return t(s);
      }
      var i = this.values.map(Bn.prepareValue);
      r.native.query(this.text, i, t);
    } else r.native.query(this.text, t);
  };
});
var Eo = T((rd, So) => {
  "use strict";
  h();
  var Fl = (yo(), O(po)), Ml = _t(), td = mo(), xo = ve().EventEmitter, kl = (it(), O(nt)), Ol = Lt(), vo = bo(), Y = So.exports = function(r) {
    xo.call(this), r = r || {}, this._Promise = r.Promise || b.Promise, this._types = new Ml(r.types), this.native = new Fl({ types: this._types }), this._queryQueue = [], this._ending = false, this._connecting = false, this._connected = false, this._queryable = true;
    var e = this.connectionParameters = new Ol(r);
    this.user = e.user, Object.defineProperty(this, "password", { configurable: true, enumerable: false, writable: true, value: e.password }), this.database = e.database, this.host = e.host, this.port = e.port, this.namedQueries = {};
  };
  Y.Query = vo;
  kl.inherits(Y, xo);
  Y.prototype._errorAllQueries = function(r) {
    let e = a((t) => {
      y.nextTick(() => {
        t.native = this.native, t.handleError(r);
      });
    }, "enqueueError");
    this._hasActiveQuery() && (e(this._activeQuery), this._activeQuery = null), this._queryQueue.forEach(e), this._queryQueue.length = 0;
  };
  Y.prototype._connect = function(r) {
    var e = this;
    if (this._connecting) {
      y.nextTick(() => r(new Error("Client has already been connected. You cannot reuse a client.")));
      return;
    }
    this._connecting = true, this.connectionParameters.getLibpqConnectionString(function(t, n) {
      if (t) return r(t);
      e.native.connect(n, function(i) {
        if (i) return e.native.end(), r(i);
        e._connected = true, e.native.on("error", function(s) {
          e._queryable = false, e._errorAllQueries(s), e.emit("error", s);
        }), e.native.on("notification", function(s) {
          e.emit("notification", { channel: s.relname, payload: s.extra });
        }), e.emit("connect"), e._pulseQueryQueue(true), r();
      });
    });
  };
  Y.prototype.connect = function(r) {
    if (r) {
      this._connect(r);
      return;
    }
    return new this._Promise((e, t) => {
      this._connect((n) => {
        n ? t(n) : e();
      });
    });
  };
  Y.prototype.query = function(r, e, t) {
    var n, i, s, o, u;
    if (r == null) throw new TypeError("Client was passed a null or undefined query");
    if (typeof r.submit == "function") s = r.query_timeout || this.connectionParameters.query_timeout, i = n = r, typeof e == "function" && (r.callback = e);
    else if (s = this.connectionParameters.query_timeout, n = new vo(r, e, t), !n.callback) {
      let c, l;
      i = new this._Promise((f, m) => {
        c = f, l = m;
      }), n.callback = (f, m) => f ? l(f) : c(m);
    }
    return s && (u = n.callback, o = setTimeout(() => {
      var c = new Error(
        "Query read timeout"
      );
      y.nextTick(() => {
        n.handleError(c, this.connection);
      }), u(c), n.callback = () => {
      };
      var l = this._queryQueue.indexOf(n);
      l > -1 && this._queryQueue.splice(l, 1), this._pulseQueryQueue();
    }, s), n.callback = (c, l) => {
      clearTimeout(o), u(c, l);
    }), this._queryable ? this._ending ? (n.native = this.native, y.nextTick(() => {
      n.handleError(
        new Error("Client was closed and is not queryable")
      );
    }), i) : (this._queryQueue.push(n), this._pulseQueryQueue(), i) : (n.native = this.native, y.nextTick(() => {
      n.handleError(new Error("Client has encountered a connection error and is not queryable"));
    }), i);
  };
  Y.prototype.end = function(r) {
    var e = this;
    this._ending = true, this._connected || this.once("connect", this.end.bind(this, r));
    var t;
    return r || (t = new this._Promise(function(n, i) {
      r = a((s) => s ? i(s) : n(), "cb");
    })), this.native.end(function() {
      e._errorAllQueries(new Error("Connection terminated")), y.nextTick(() => {
        e.emit("end"), r && r();
      });
    }), t;
  };
  Y.prototype._hasActiveQuery = function() {
    return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
  };
  Y.prototype._pulseQueryQueue = function(r) {
    if (this._connected && !this._hasActiveQuery()) {
      var e = this._queryQueue.shift();
      if (!e) {
        r || this.emit("drain");
        return;
      }
      this._activeQuery = e, e.submit(this);
      var t = this;
      e.once("_done", function() {
        t._pulseQueryQueue();
      });
    }
  };
  Y.prototype.cancel = function(r) {
    this._activeQuery === r ? this.native.cancel(function() {
    }) : this._queryQueue.indexOf(r) !== -1 && this._queryQueue.splice(this._queryQueue.indexOf(r), 1);
  };
  Y.prototype.ref = function() {
  };
  Y.prototype.unref = function() {
  };
  Y.prototype.setTypeParser = function(r, e, t) {
    return this._types.setTypeParser(
      r,
      e,
      t
    );
  };
  Y.prototype.getTypeParser = function(r, e) {
    return this._types.getTypeParser(r, e);
  };
});
var Fn = T((sd, Ao) => {
  "use strict";
  h();
  Ao.exports = Eo();
});
var ot = T((ad, at) => {
  "use strict";
  h();
  var Ul = uo(), Dl = tt(), Ql = An(), ql = ho(), { DatabaseError: Nl } = vn(), Wl = a(
    (r) => {
      var e;
      return e = class extends ql {
        constructor(n) {
          super(n, r);
        }
      }, a(e, "BoundPool"), e;
    },
    "poolFactory"
  ), Mn = a(
    function(r) {
      this.defaults = Dl, this.Client = r, this.Query = this.Client.Query, this.Pool = Wl(this.Client), this._pools = [], this.Connection = Ql, this.types = Je(), this.DatabaseError = Nl;
    },
    "PG"
  );
  typeof y.env.NODE_PG_FORCE_NATIVE < "u" ? at.exports = new Mn(Fn()) : (at.exports = new Mn(Ul), Object.defineProperty(at.exports, "native", {
    configurable: true,
    enumerable: false,
    get() {
      var r = null;
      try {
        r = new Mn(Fn());
      } catch (e) {
        if (e.code !== "MODULE_NOT_FOUND") throw e;
      }
      return Object.defineProperty(at.exports, "native", { value: r }), r;
    }
  }));
});
h();
h();
h();
var da = Object.defineProperty;
var ya = Object.defineProperties;
var ma = Object.getOwnPropertyDescriptors;
var oi = Object.getOwnPropertySymbols;
var ga = Object.prototype.hasOwnProperty;
var wa = Object.prototype.propertyIsEnumerable;
var ai = a(
  (r, e, t) => e in r ? da(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t,
  "__defNormalProp"
);
var ba = a((r, e) => {
  for (var t in e || (e = {})) ga.call(e, t) && ai(r, t, e[t]);
  if (oi) for (var t of oi(e)) wa.call(e, t) && ai(r, t, e[t]);
  return r;
}, "__spreadValues");
var xa = a((r, e) => ya(r, ma(e)), "__spreadProps");
var va = 1008e3;
var ui = new Uint8Array(
  new Uint16Array([258]).buffer
)[0] === 2;
var Sa = new TextDecoder();
var Yt = new TextEncoder();
var pt = Yt.encode("0123456789abcdef");
var dt = Yt.encode("0123456789ABCDEF");
var Ea = Yt.encode("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/");
var ci = Ea.slice();
ci[62] = 45;
ci[63] = 95;
var He;
var yt;
function Aa(r, { alphabet: e, scratchArr: t } = {}) {
  if (!He) if (He = new Uint16Array(256), yt = new Uint16Array(256), ui) for (let S = 0; S < 256; S++) He[S] = pt[S & 15] << 8 | pt[S >>> 4], yt[S] = dt[S & 15] << 8 | dt[S >>> 4];
  else for (let S = 0; S < 256; S++) He[S] = pt[S & 15] | pt[S >>> 4] << 8, yt[S] = dt[S & 15] | dt[S >>> 4] << 8;
  r.byteOffset % 4 !== 0 && (r = new Uint8Array(r));
  let n = r.length, i = n >>> 1, s = n >>> 2, o = t || new Uint16Array(n), u = new Uint32Array(
    r.buffer,
    r.byteOffset,
    s
  ), c = new Uint32Array(o.buffer, o.byteOffset, i), l = e === "upper" ? yt : He, f = 0, m = 0, g;
  if (ui)
    for (; f < s; ) g = u[f++], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255];
  else for (; f < s; )
    g = u[f++], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255];
  for (f <<= 2; f < n; ) o[f] = l[r[f++]];
  return Sa.decode(o.subarray(0, n));
}
a(Aa, "_toHex");
function Ca(r, e = {}) {
  let t = "", n = r.length, i = va >>> 1, s = Math.ceil(n / i), o = new Uint16Array(s > 1 ? i : n), u = xa(ba({}, e), { scratchArr: o });
  for (let c = 0; c < s; c++) {
    let l = c * i, f = l + i;
    t += Aa(r.subarray(l, f), u);
  }
  return t;
}
a(Ca, "_toHexChunked");
function li(r, e = {}) {
  return e.alphabet !== "upper" && typeof r.toHex == "function" ? r.toHex() : Ca(r, e);
}
a(li, "toHex");
h();
h();
var Zt = class Zt2 {
  constructor(e, t, n) {
    E(this, "execute", e);
    E(this, "queryData", t);
    E(this, "opts", n);
  }
  then(e, t) {
    return this.execute(this.queryData, this.opts).then(e, t);
  }
  catch(e) {
    return this.execute(
      this.queryData,
      this.opts
    ).catch(e);
  }
  finally(e) {
    return this.execute(this.queryData, this.opts).finally(e);
  }
};
a(Zt, "NeonQueryPromise");
var xe = Zt;
var mt = class mt2 {
  constructor(e, t) {
    E(this, "strings", e);
    E(this, "values", t);
  }
  toParameterizedQuery(e = {
    query: "",
    params: []
  }) {
    let { strings: t, values: n } = this;
    for (let i = 0, s = t.length; i < s; i++) if (e.query += t[i], i < n.length) {
      let o = n[i];
      if (o instanceof $e) e.query += o.sql;
      else if (o instanceof xe) if (o.queryData instanceof mt2) o.queryData.toParameterizedQuery(e);
      else {
        if (o.queryData.params?.length) throw new Error("This query is not composable");
        e.query += o.queryData.query;
      }
      else {
        let { params: u } = e;
        u.push(o), e.query += "$" + u.length, (o instanceof d || ArrayBuffer.isView(o)) && (e.query += "::bytea");
      }
    }
    return e;
  }
};
a(mt, "SqlTemplate");
var je = mt;
var Jt = class Jt2 {
  constructor(e) {
    E(this, "sql", e);
  }
};
a(Jt, "UnsafeRawSql");
var $e = Jt;
h();
function gt() {
  typeof window < "u" && typeof document < "u" && typeof console < "u" && typeof console.warn == "function" && console.warn(`          
        ************************************************************
        *                                                          *
        *  WARNING: Running SQL directly from the browser can have *
        *  security implications. Even if your database is         *
        *  protected by Row-Level Security (RLS), use it at your   *
        *  own risk. This approach is great for fast prototyping,  *
        *  but ensure proper safeguards are in place to prevent    *
        *  misuse or execution of expensive SQL queries by your    *
        *  end users.                                              *
        *                                                          *
        *  If you've assessed the risks, suppress this message     *
        *  using the disableWarningInBrowsers configuration        *
        *  parameter.                                              *
        *                                                          *
        ************************************************************`);
}
a(gt, "warnIfBrowser");
h();
h();
var wt = class wt2 extends Error {
  constructor(t) {
    super(t);
    E(this, "name", "NeonDbError");
    E(this, "severity");
    E(this, "code");
    E(this, "detail");
    E(this, "hint");
    E(this, "position");
    E(this, "internalPosition");
    E(
      this,
      "internalQuery"
    );
    E(this, "where");
    E(this, "schema");
    E(this, "table");
    E(this, "column");
    E(this, "dataType");
    E(this, "constraint");
    E(this, "file");
    E(this, "line");
    E(this, "routine");
    E(this, "sourceError");
    "captureStackTrace" in Error && typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, wt2);
  }
};
a(
  wt,
  "NeonDbError"
);
var N = wt;
var fi = ["severity", "code", "detail", "hint", "position", "internalPosition", "internalQuery", "where", "schema", "table", "column", "dataType", "constraint", "file", "line", "routine"];
function hi(r, e) {
  let t, n;
  try {
    t = new URL(r).protocol, n = new URL("http:" + r.slice(t.length));
  } catch {
    throw new N(
      `Database connection string provided to neon() is not a valid URL (connection string: ${r})`
    );
  }
  let {
    username: i,
    hostname: s,
    pathname: o
  } = n;
  if (t !== "postgres:" && t !== "postgresql:" || e && (!i || !s || s === "-" || !o || o === "/")) throw new N(
    "Wrong URL scheme or missing user, host or database in connection parameters"
  );
  return n;
}
a(hi, "URLFromPgConnectionString");
function _a(r) {
  return "postgresql:" + r.href.slice(r.protocol.length);
}
a(_a, "pgConnectionStringFromURL");
var Ta = ["connectionString", "user", "username", "password", "host", "hostname", "port", "database"];
var Ia = { database: "pathname", user: "username", host: "hostname" };
function pi(...r) {
  let e = {};
  for (let t of r) e = t.connectionString !== void 0 ? t : { ...e, ...t };
  return e;
}
a(pi, "mergeConnectionParams");
async function di(r = "postgresql://-", e = {}, t = {}) {
  if (e.connectionString !== void 0 && (r = e.connectionString), typeof r == "function" && (r = await r()), typeof r != "string") throw new N("Connection string must be a string or a function resolving to one");
  if (e.user !== void 0 && e.username !== void 0) throw new N("Please specify one only of user and username");
  if (e.host !== void 0 && e.hostname !== void 0) throw new N("Please specify one only of host and hostname");
  let n = hi(r, false);
  await Promise.all(Ta.map(async (u) => {
    if (u === "connectionString") return;
    let c = e[u];
    if (typeof c == "function" && (c = await c()), c === void 0) return;
    if (typeof c != "string" && !(u === "port" && typeof c == "number")) {
      let f = u === "port" ? " or a number" : "";
      throw new N(`Connection parameter "${u}" must be a string${f} or a function resolving to one`);
    }
    let l = Ia[u] ?? u;
    n[l] = c;
  }));
  let { searchParams: i } = n;
  for (let u in t) i.has(u) || i.append(u, t[u]);
  let s = _a(n), o = hi(s, true);
  return { resolvedConnectionString: s, resolvedURL: o };
}
a(di, "resolveConnectionParams");
Ge();
h();
var vt = "pkg:npm/%40neondatabase/serverless@1.2.2";
var ps = we(_t());
var ds = we(rt());
var cs = "transaction() expects an array of queries, or a function returning an array of queries";
function Wu(r) {
  return r instanceof d ? "\\x" + li(r) : r;
}
a(Wu, "encodeBuffersAsBytea");
function ls(r) {
  return typeof r != "string" ? r : String.prototype.toWellFormed ? r.toWellFormed() : r.replace(
    /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF]|[\uDC00-\uDFFF]/g,
    (e) => e.length === 2 ? e : "\uFFFD"
  );
}
a(ls, "stringToWellFormed");
function fs(r) {
  let { query: e, params: t } = r instanceof je ? r.toParameterizedQuery() : r;
  return { query: ls(e), params: t.map((n) => Wu(ls((0, ds.prepareValue)(n)))) };
}
a(
  fs,
  "prepareQuery"
);
function ys(r, e = {}) {
  typeof r != "string" && (e = r ?? {}, r = void 0);
  let {
    arrayMode: t,
    fullResults: n,
    fetchOptions: i,
    isolationLevel: s,
    readOnly: o,
    deferrable: u,
    authToken: c,
    disableWarningInBrowsers: l
  } = e;
  function f(g, ...w) {
    if (!(Array.isArray(g) && Array.isArray(g.raw) && Array.isArray(w))) throw new Error('This function can now be called only as a tagged-template function: sql`SELECT ${value}`, not sql("SELECT $1", [value], options). For a conventional function call with value placeholders ($1, $2, etc.), use sql.query("SELECT $1", [value], options).');
    return new xe(m, new je(g, w));
  }
  a(f, "templateFn"), f.query = (g, w, S) => new xe(
    m,
    { query: g, params: w ?? [] },
    S
  ), f.unsafe = (g) => new $e(g), f.transaction = async (g, w) => {
    if (typeof g == "function" && (g = g(f)), !Array.isArray(g)) throw new Error(cs);
    g.forEach((Q) => {
      if (!(Q instanceof xe)) throw new Error(cs);
    });
    let S = g.map((Q) => Q.queryData), k = g.map((Q) => Q.opts ?? {});
    return m(S, k, w);
  };
  async function m(g, w, S) {
    let {
      fetchEndpoint: k,
      fetchFunction: Q
    } = de, he = Array.isArray(g) ? { queries: g.map((G) => fs(G)) } : fs(g), I = i ?? {}, C = t ?? false, re = n ?? false, ne = s, j = o, oe = u;
    S !== void 0 && (S.fetchOptions !== void 0 && (I = { ...I, ...S.fetchOptions }), S.arrayMode !== void 0 && (C = S.arrayMode), S.fullResults !== void 0 && (re = S.fullResults), S.isolationLevel !== void 0 && (ne = S.isolationLevel), S.readOnly !== void 0 && (j = S.readOnly), S.deferrable !== void 0 && (oe = S.deferrable)), w !== void 0 && !Array.isArray(
      w
    ) && w.fetchOptions !== void 0 && (I = { ...I, ...w.fetchOptions });
    let ae = c;
    !Array.isArray(w) && w?.authToken !== void 0 && (ae = w.authToken);
    let me = pi(e, S ?? {}, Array.isArray(w) || !w ? {} : w), { resolvedConnectionString: R, resolvedURL: $ } = await di(
      r,
      me,
      { application_name: vt }
    ), Ee = typeof k == "function" ? k($.hostname, $.port, { jwtAuth: ae !== void 0 }) : k, ue = {
      "Neon-Connection-String": R,
      "Neon-Raw-Text-Output": "true",
      "Neon-Array-Mode": "true"
    }, Te = await Hu(ae);
    Te && (ue.Authorization = `Bearer ${Te}`), Array.isArray(g) && (ne !== void 0 && (ue["Neon-Batch-Isolation-Level"] = ne), j !== void 0 && (ue["Neon-Batch-Read-Only"] = String(j)), oe !== void 0 && (ue["Neon-Batch-Deferrable"] = String(
      oe
    ))), l || de.disableWarningInBrowsers || gt();
    let ce;
    try {
      ce = await (Q ?? fetch)(Ee, { method: "POST", body: JSON.stringify(he), headers: ue, ...I });
    } catch (G) {
      let q2 = new N(`Error connecting to database: ${G}`);
      throw q2.sourceError = G, q2;
    }
    if (ce.ok) {
      let G = await ce.json();
      if (Array.isArray(g)) {
        let q2 = G.results;
        if (!Array.isArray(q2)) throw new N(
          "Neon internal error: unexpected result format"
        );
        return q2.map((ge, J) => {
          let ie = w[J] ?? {}, Qt = ie.arrayMode ?? C, Po = ie.fullResults ?? re;
          return hs(ge, { arrayMode: Qt, fullResults: Po, types: ie.types });
        });
      } else {
        let q2 = w ?? {}, ge = q2.arrayMode ?? C, J = q2.fullResults ?? re;
        return hs(G, { arrayMode: ge, fullResults: J, types: q2.types });
      }
    } else {
      let { status: G } = ce;
      if (G === 400) {
        let q2 = await ce.json(), ge = new N(q2.message);
        for (let J of fi) ge[J] = q2[J] ?? void 0;
        throw ge;
      } else {
        let q2 = await ce.text();
        throw new N(`Server error (HTTP status ${G}): ${q2}`);
      }
    }
  }
  return a(
    m,
    "execute"
  ), f;
}
a(ys, "neon");
function hs(r, { arrayMode: e, fullResults: t, types: n }) {
  let i = new ps.default(
    n
  ), s = r.fields.map((c) => c.name), o = r.fields.map((c) => i.getTypeParser(c.dataTypeID)), u = e === true ? r.rows.map((c) => c.map((l, f) => l === null ? null : o[f](l))) : r.rows.map((c) => Object.fromEntries(c.map((l, f) => [s[f], l === null ? null : o[f](l)])));
  return t ? (r.viaNeonFetch = true, r.rowAsArray = e, r.rows = u, r._parsers = o, r._types = i, r) : u;
}
a(hs, "processQueryResult");
async function Hu(r) {
  if (typeof r == "string") return r;
  if (typeof r == "function") try {
    return await Promise.resolve(r());
  } catch (e) {
    let t = new N("Error getting auth token.");
    throw e instanceof Error && (t = new N(`Error getting auth token: ${e.message}`)), t;
  }
}
a(Hu, "getAuthToken");
h();
h();
var _o = we(ot());
h();
var Co = we(ot());
var kn = class kn2 extends Co.Client {
  constructor(t) {
    let n = typeof t == "string" ? { connectionString: t } : {
      ...t,
      ...t && "password" in t ? { password: t.password } : {}
    };
    super({ fallback_application_name: vt, ...n });
    E(this, "config", t);
  }
  get neonConfig() {
    return this.connection.stream;
  }
  connect(t) {
    let { neonConfig: n } = this;
    n.forceDisablePgSSL && (this.ssl = this.connection.ssl = false), this.ssl && n.useSecureWebSocket && console.warn("SSL is enabled for both Postgres (e.g. ?sslmode=require in the connection string + forceDisablePgSSL = false) and the WebSocket tunnel (useSecureWebSocket = true). Double encryption will increase latency and CPU usage. It may be appropriate to disable SSL in the Postgres connection parameters or set forceDisablePgSSL = true.");
    let i = typeof this.config != "string" && this.config?.host !== void 0 || typeof this.config != "string" && this.config?.connectionString !== void 0 || y.env.PGHOST !== void 0, s = y.env.USER ?? y.env.USERNAME;
    if (!i && this.host === "localhost" && this.user === s && this.database === s && this.password === null) throw new Error(`No database host or connection string was set, and key parameters have default values (host: localhost, user: ${s}, db: ${s}, password: null). Is an environment variable missing? Alternatively, if you intended to connect with these parameters, please set the host to 'localhost' explicitly.`);
    let o = super.connect(
      t
    ), u = n.pipelineTLS && this.ssl, c = n.pipelineConnect === "password";
    if (!u && !n.pipelineConnect) return o;
    let l = this.connection;
    if (u && l.on("connect", () => l.stream.emit("data", "S")), c) {
      l.removeAllListeners("authenticationCleartextPassword"), l.removeAllListeners("readyForQuery"), l.once("readyForQuery", () => l.on("readyForQuery", this._handleReadyForQuery.bind(this)));
      let f = this.password, m = Promise.resolve(typeof f == "function" ? f() : f), g = this.ssl ? "sslconnect" : "connect";
      l.on(g, () => {
        this.neonConfig.disableWarningInBrowsers || gt(), m.then((w) => {
          this.password = w, this._handleAuthCleartextPassword(), this._handleReadyForQuery();
        }).catch(
          (w) => l.emit("error", w)
        );
      });
    }
    return o;
  }
  async _handleAuthSASLContinue(t) {
    if (typeof crypto > "u" || crypto.subtle === void 0 || crypto.subtle.importKey === void 0) throw new Error("Cannot use SASL auth when `crypto.subtle` is not defined");
    let n = crypto.subtle, i = this.saslSession, s = this.password, o = t.data;
    if (i.message !== "SASLInitialResponse" || typeof s != "string" || typeof o != "string") throw new Error("SASL: protocol error");
    let u = Object.fromEntries(o.split(",").map((J) => {
      if (!/^.=/.test(J)) throw new Error("SASL: Invalid attribute pair entry");
      let ie = J[0], Qt = J.substring(2);
      return [ie, Qt];
    })), c = u.r, l = u.s, f = u.i;
    if (!c || !/^[!-+--~]+$/.test(c))
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing/unprintable");
    if (!l || !/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(l)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing/not base64");
    if (!f || !/^[1-9][0-9]*$/.test(f)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: missing/invalid iteration count");
    if (!c.startsWith(
      i.clientNonce
    )) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    if (c.length === i.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    let m = parseInt(f, 10), g = d.from(l, "base64"), w = new TextEncoder(), S = w.encode(s), k = await n.importKey("raw", S, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), Q = new Uint8Array(await n.sign("HMAC", k, d.concat([g, d.from([0, 0, 0, 1])]))), he = Q;
    for (var I = 0; I < m - 1; I++) Q = new Uint8Array(await n.sign("HMAC", k, Q)), he = d.from(he.map((J, ie) => he[ie] ^ Q[ie]));
    let C = he, re = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), ne = new Uint8Array(await n.sign("HMAC", re, w.encode("Client Key"))), j = await n.digest("SHA-256", ne), oe = "n=*,r=" + i.clientNonce, ae = "r=" + c + ",s=" + l + ",i=" + m, me = "c=biws,r=" + c, R = oe + "," + ae + "," + me, $ = await n.importKey("raw", j, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var Ee = new Uint8Array(await n.sign("HMAC", $, w.encode(R))), ue = d.from(ne.map((J, ie) => ne[ie] ^ Ee[ie])), Te = ue.toString("base64");
    let ce = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), G = await n.sign("HMAC", ce, w.encode("Server Key")), q2 = await n.importKey("raw", G, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var ge = d.from(await n.sign("HMAC", q2, w.encode(R)));
    i.message = "SASLResponse", i.serverSignature = ge.toString("base64"), i.response = me + ",p=" + Te, this.connection.sendSCRAMClientFinalMessage(
      this.saslSession.response
    );
  }
};
a(kn, "NeonClient");
var ut = kn;
Ge();
var To = we(Lt());
var Hl = ["options", "application_name", "fallback_application_name", "replication", "statement_timeout", "lock_timeout", "idle_in_transaction_session_timeout", "query_timeout"];
var Un = class Un2 extends _o.Pool {
  constructor() {
    super(...arguments);
    E(this, "Client", ut);
    E(this, "hasFetchUnsupportedListeners", false);
    E(this, "addListener", this.on);
  }
  on(t, n) {
    return t !== "error" && (this.hasFetchUnsupportedListeners = true), super.on(t, n);
  }
  query(t, n, i) {
    if (!de.poolQueryViaFetch || this.hasFetchUnsupportedListeners || typeof t == "function") return super.query(
      t,
      n,
      i
    );
    let s;
    try {
      s = new To.default(this.options);
    } catch {
      return super.query(t, n, i);
    }
    if (Hl.some((c) => s[c]))
      return super.query(t, n, i);
    typeof n == "function" && (i = n, n = void 0);
    let o = a(async () => {
      let c = encodeURIComponent, l = encodeURI, f = `postgresql://${c(s.user)}@${c(s.host)}/${l(s.database)}`;
      return ys(f, { password: s.password ?? void 0, fullResults: true, arrayMode: t.rowMode === "array" }).query(typeof t == "string" ? t : t.text, n ?? t.values ?? [], { types: t.types ?? this.options?.types });
    }, "queryViaFetch"), u = new this.Promise((c) => c(o()));
    if (i) {
      u.then(
        (c) => i(void 0, c),
        (c) => i(c)
      );
      return;
    }
    return u;
  }
};
a(Un, "NeonPool");
Ge();
var ct = we(ot());
h();
var Io = we(Ir());
function jl(r) {
  return Object.entries(r).reduce((t, [n, i]) => (i != null && (t[n] = i), t), /* @__PURE__ */ Object.create(null));
}
a(jl, "toConnectionOptions");
function $l(r) {
  return Object.entries(r).reduce((t, [n, i]) => {
    if (n === "ssl") {
      let s = i;
      typeof s == "boolean" && (t[n] = s), typeof s == "object" && (t[n] = jl(s));
    } else if (i != null) if (n === "port") {
      if (i !== "") {
        let s = parseInt(i, 10);
        if (isNaN(s)) throw new Error(`Invalid ${n}: ${i}`);
        t[n] = s;
      }
    } else t[n] = i;
    return t;
  }, /* @__PURE__ */ Object.create(null));
}
a($l, "toClientConfig");
function Gl(r) {
  return $l((0, Io.parse)(r));
}
a(
  Gl,
  "parseIntoClientConfig"
);
var export_DatabaseError = ct.DatabaseError;
var export_defaults = ct.defaults;
var export_escapeIdentifier = ct.escapeIdentifier;
var export_escapeLiteral = ct.escapeLiteral;
var export_types = ct.types;

// api/_lib/db.js
var sql = null;
function conn() {
  if (!sql) {
    const url = process.env.DATABASE_URL || process.env.NETLIFY_DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL manquant");
    sql = ys(url);
  }
  return sql;
}
async function rawq(text, params = []) {
  if (globalThis.__PG__) return (await globalThis.__PG__.query(text, params)).rows;
  return await conn().query(text, params);
}
var __schema = null;
function ensureSchema() {
  if (!__schema) __schema = (async () => {
    await rawq(`ALTER TABLE products ADD COLUMN IF NOT EXISTS extra_cats integer[] NOT NULL DEFAULT '{}'`);
    await rawq(`ALTER TABLE products ADD COLUMN IF NOT EXISTS extra_photos text[] NOT NULL DEFAULT '{}'`);
    await rawq(`ALTER TABLE categories ADD COLUMN IF NOT EXISTS icon_url text`);
  })().catch((e) => {
    __schema = null;
    throw e;
  });
  return __schema;
}
async function q(text, params = []) {
  await ensureSchema();
  return await rawq(text, params);
}
async function tx(list) {
  await ensureSchema();
  if (globalThis.__PG__) {
    return await globalThis.__PG__.transaction(async (t) => {
      const out = [];
      for (const [text, params] of list) out.push((await t.query(text, params || [])).rows);
      return out;
    });
  }
  const s = conn();
  return await s.transaction(list.map(([text, params]) => s.query(text, params || [])));
}

// api/_lib/data.js
var TZ = `'Europe/Paris'`;
var d10 = (col) => `to_char((${col}) AT TIME ZONE ${TZ}, 'YYYY-MM-DD')`;
var imgUrl = (col) => `CASE WHEN ${col} IS NULL THEN NULL ELSE '/api/img?id=' || ${col}::text END`;
async function shopSettings() {
  const rows = await q(`SELECT value FROM settings WHERE key = 'shop'`);
  const v2 = rows[0]?.value || {};
  return { name: v2.name || "Mwanama Schneider", tagline: v2.tagline || "La cuisine des Comores", addr: v2.address || "", wa: v2.whatsapp || "" };
}
async function hours() {
  const rows = await q(`SELECT dow, open, to_char(open_from,'HH24:MI') AS f, to_char(open_to,'HH24:MI') AS t FROM hours ORDER BY dow`);
  const out = {};
  for (const r of rows) out[r.dow] = { open: r.open, from: r.f, to: r.t };
  for (let d2 = 0; d2 < 7; d2++) if (!out[d2]) out[d2] = { open: false, from: "10:00", to: "19:00" };
  return out;
}
async function exceptions(sinceDays = 1, untilDays = 120) {
  const rows = await q(`SELECT id::text, to_char(day,'YYYY-MM-DD') AS date, open, to_char(open_from,'HH24:MI') AS f, to_char(open_to,'HH24:MI') AS t, note
    FROM exceptions WHERE day >= current_date - $1::int AND day <= current_date + $2::int ORDER BY day`, [sinceDays, untilDays]);
  return rows.map((r) => ({ id: r.id, date: r.date, open: r.open, from: r.f, to: r.t, note: r.note }));
}
async function categories() {
  return await q(`SELECT id, name, position, icon_url AS icon FROM categories ORDER BY position, id`);
}
async function products({ onlyVisible }) {
  const rows = await q(`SELECT p.id, p.name, p.local, c.name AS cat, p.category_id AS "catId",
      COALESCE((SELECT json_agg(json_build_object('id', c2.id, 'name', c2.name) ORDER BY c2.position, c2.id) FROM categories c2 WHERE c2.id = ANY(p.extra_cats) AND c2.id <> p.category_id), '[]'::json) AS extra,
      p.description, p.ingredients, p.allergens, p.keep,
      p.days, p.art, p.c1, p.c2, p.image_url, p.extra_photos, p.visible, p.featured, p.promo,
      COALESCE((SELECT json_agg(json_build_object('id', f.id::text, 'label', f.label, 'price', f.price, 'old', f.old_price, 'stock', f.stock) ORDER BY f.position, f.label)
        FROM formats f WHERE f.product_id = p.id), '[]'::json) AS formats
    FROM products p LEFT JOIN categories c ON c.id = p.category_id
    ${onlyVisible ? "WHERE p.visible" : ""}
    ORDER BY c.position NULLS LAST, p.position, p.name`);
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    local: r.local,
    cat: r.cat || "",
    catId: r.catId,
    cats: [...new Set([r.cat, ...(typeof r.extra === "string" ? JSON.parse(r.extra) : r.extra || []).map((c) => c.name)].filter(Boolean))],
    catIds: [...new Set([r.catId, ...(typeof r.extra === "string" ? JSON.parse(r.extra) : r.extra || []).map((c) => c.id)].filter((x) => x != null))],
    desc: r.description,
    ingr: r.ingredients,
    allerg: r.allergens,
    keep: r.keep,
    days: (r.days || []).map(Number),
    art: r.art,
    c1: r.c1,
    c2: r.c2,
    photo: r.image_url || null,
    photos: [r.image_url, ...(r.extra_photos || [])].filter(Boolean),
    visible: r.visible,
    feat: r.featured,
    promo: r.promo,
    formats: (typeof r.formats === "string" ? JSON.parse(r.formats) : r.formats).map((f) => ({
      id: f.id,
      label: f.label,
      price: Number(f.price),
      old: f.old === null ? null : Number(f.old),
      stock: Number(f.stock)
    }))
  }));
}
async function reviews({ onlyPublished }) {
  const rows = await q(`SELECT r.id::text, r.name, r.email, r.product_id AS pid, r.rating, r.body, r.status, r.reaction, r.reply,
      ${d10("r.created_at")} AS date, ${d10("r.replied_at")} AS "replyDate", ${imgUrl("r.photo_image_id")} AS photo, r.is_example
    FROM reviews r ${onlyPublished ? `WHERE r.status = 'published'` : ""} ORDER BY r.created_at`);
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    pid: r.pid,
    rating: Number(r.rating),
    text: r.body,
    date: r.date,
    ok: r.status === "published",
    react: r.reaction,
    reply: r.reply,
    replyDate: r.replyDate,
    photo: r.photo,
    ex: r.is_example,
    ...onlyPublished ? {} : { email: r.email }
  }));
}
async function news(limit = 20) {
  const rows = await q(`SELECT id::text, title, body, ${d10("created_at")} AS date FROM news ORDER BY created_at DESC LIMIT $1`, [limit]);
  return rows.map((r) => ({ id: r.id, title: r.title, text: r.body, date: r.date }));
}
async function publicState() {
  const [shop, h2, exc, cats, prods, revs, nws] = await Promise.all([
    shopSettings(),
    hours(),
    exceptions(1, 120),
    categories(),
    products({ onlyVisible: true }),
    reviews({ onlyPublished: true }),
    news(20)
  ]);
  return {
    settings: { name: shop.name, tagline: shop.tagline, addr: shop.addr },
    hours: h2,
    exc,
    cats: cats.map((c) => c.name),
    catIcons: Object.fromEntries(cats.filter((c) => c.icon).map((c) => [c.name, c.icon])),
    products: prods,
    reviews: revs,
    news: nws
  };
}

// api/state.js
var state_default = handler(["GET"], async (req, res) => {
  const state = await publicState();
  send(res, 200, state, { "Cache-Control": "public, s-maxage=10, stale-while-revalidate=30" });
});

// api/orders.js
import crypto2 from "node:crypto";
var MODES = ["Retrait sur place", "Livraison"];
var eur = (n) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);
var DN = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
var MO = ["janv.", "f\xE9vr.", "mars", "avr.", "mai", "juin", "juil.", "ao\xFBt", "sept.", "oct.", "nov.", "d\xE9c."];
var orders_default = handler(["POST"], async (req, res) => {
  const b2 = await body(req, 5e4);
  if (b2.website) throw new HttpError(400, "Commande refus\xE9e");
  const name = str(b2.name, 60, { required: true, label: "Pr\xE9nom" });
  const phoneRaw = str(b2.phone, 25, { required: true, label: "T\xE9l\xE9phone" });
  const phone = normPhone(phoneRaw);
  if (phone.length < 8 || phone.length > 15) throw new HttpError(400, "Num\xE9ro de t\xE9l\xE9phone invalide");
  const mode = MODES.includes(b2.mode) ? b2.mode : MODES[0];
  const slot = str(b2.slot, 60, { label: "Cr\xE9neau" }) || "D\xE8s que possible";
  const note = str(b2.note, 300, { label: "Remarque" });
  const consent = b2.consent === true;
  const day = String(b2.day || "");
  if (!DATE.test(day)) throw new HttpError(400, "Jour de commande invalide");
  if (!Array.isArray(b2.items) || b2.items.length < 1 || b2.items.length > 30) throw new HttpError(400, "Panier vide ou trop grand");
  const wanted = /* @__PURE__ */ new Map();
  for (const it2 of b2.items) {
    if (!UUID.test(String(it2.fid))) throw new HttpError(400, "Article invalide");
    wanted.set(it2.fid, (wanted.get(it2.fid) || 0) + int(it2.q, 1, 99, "Quantit\xE9"));
  }
  const now = parisNow();
  const offset = Math.round((Date.parse(day + "T12:00:00Z") - Date.parse(now.date + "T12:00:00Z")) / 864e5);
  if (offset < 0 || offset > 28) throw new HttpError(400, "Ce jour n'est plus disponible : choisissez un autre jour.");
  const dow = (/* @__PURE__ */ new Date(day + "T12:00:00Z")).getUTCDay();
  const [h2, exc, shop] = await Promise.all([hours(), exceptions(1, 40), shopSettings()]);
  const e = exc.find((x2) => x2.date === day);
  const open = e ? { open: e.open, from: e.from, to: e.to } : h2[dow];
  if (!open.open) throw new HttpError(400, "La boutique est ferm\xE9e ce jour-l\xE0.");
  if (offset === 0) {
    const [hh, mm] = open.to.split(":").map(Number);
    if (now.minutes >= hh * 60 + mm) throw new HttpError(400, "La boutique est ferm\xE9e pour aujourd'hui : choisissez un autre jour.");
  }
  const rows = await q(`SELECT f.id::text AS fid, f.label, f.price, f.old_price, f.stock, p.id AS pid, p.name, p.local, p.days, p.visible
    FROM formats f JOIN products p ON p.id = f.product_id WHERE f.id = ANY($1::uuid[])`, [[...wanted.keys()]]);
  if (rows.length !== wanted.size) throw new HttpError(409, "Un article n'existe plus : rechargez la page.");
  const lines = [];
  for (const r of rows) {
    const qty = wanted.get(r.fid);
    if (!r.visible) throw new HttpError(409, `${r.name} n'est plus propos\xE9.`);
    if (!(r.days || []).map(Number).includes(dow)) throw new HttpError(409, `${r.name} n'est pas pr\xE9par\xE9 ce jour-l\xE0.`);
    if (qty > Number(r.stock)) throw new HttpError(409, `Plus assez de ${r.name} (${r.label}) : il en reste ${r.stock}.`);
    lines.push({ fid: r.fid, id: r.pid, name: r.name, desc: r.local, label: r.label, q: qty, price: Number(r.price), old: r.old_price === null ? null : Number(r.old_price) });
  }
  const total = Math.round(lines.reduce((s, l) => s + l.price * l.q, 0) * 100) / 100;
  const savings = Math.round(lines.reduce((s, l) => s + (l.old && l.old > l.price ? (l.old - l.price) * l.q : 0), 0) * 100) / 100;
  const orderId = crypto2.randomUUID();
  const [, , numRows] = await tx([
    [`INSERT INTO clients(name, phone, consent, consent_at, orders_count, last_order_at)
      VALUES ($1, $2, $3, CASE WHEN $3 THEN now() END, 1, now())
      ON CONFLICT (phone) DO UPDATE SET name = EXCLUDED.name, orders_count = clients.orders_count + 1, last_order_at = now(),
        consent = clients.consent OR EXCLUDED.consent, consent_at = COALESCE(clients.consent_at, EXCLUDED.consent_at)`, [name, phone, consent]],
    [
      `INSERT INTO orders(id, number, client_id, client_name, phone, mode, slot, for_date, note, total, savings)
      SELECT $1, 'CMD-' || lpad(nextval('order_number_seq')::text, 4, '0'), c.id, $2, $3, $4, $5, $6, $7, $8, $9 FROM clients c WHERE c.phone = $3`,
      [orderId, name, phone, mode, slot, day, note, total, savings]
    ],
    [`SELECT number FROM orders WHERE id = $1`, [orderId]],
    [
      `INSERT INTO order_lines(order_id, product_id, format_id, product_name, product_local, format_label, qty, unit_price)
      SELECT $1, * FROM unnest($2::text[], $3::uuid[], $4::text[], $5::text[], $6::text[], $7::int[], $8::numeric[])`,
      [orderId, lines.map((l) => l.id), lines.map((l) => l.fid), lines.map((l) => l.name), lines.map((l) => l.desc), lines.map((l) => l.label), lines.map((l) => l.q), lines.map((l) => l.price)]
    ]
  ]);
  const num = numRows[0].number;
  const d2 = /* @__PURE__ */ new Date(day + "T12:00:00Z");
  const dayTxt = `${DN[dow]} ${d2.getUTCDate()} ${MO[d2.getUTCMonth()]}`;
  const base = origin(req);
  const msg = [
    `Bonjour ${shop.name}, voici ma commande ${num} :`,
    "",
    ...lines.map((l) => `\u2022 ${l.q} \xD7 ${l.name} (${l.label}) : ${eur(l.price * l.q)}${l.desc ? `
  ${l.desc}` : ""}
  Photo et d\xE9tails : ${base}/p/${l.id}`),
    "",
    `Total : ${eur(total)}${savings ? ` (dont ${eur(savings)} d'\xE9conomie)` : ""}`,
    `${mode} \xB7 ${slot.includes(DN[dow]) ? slot : `${dayTxt} \xB7 ${slot}`}`,
    `Nom : ${name} \xB7 T\xE9l. : ${phoneRaw}`,
    note ? `Remarque : ${note}` : ""
  ].join("\n").trim();
  send(res, 201, {
    number: num,
    msg,
    url: shop.wa ? `https://wa.me/${shop.wa}?text=${encodeURIComponent(msg)}` : null,
    order: { num, client: name, phone: phoneRaw, lines: lines.map(({ id, name: name2, desc, label, q: qty, price }) => ({ id, name: name2, desc, label, q: qty, price })), total, mode, slot }
  });
});

// api/reviews.js
var reviews_default = handler(["POST"], async (req, res) => {
  const b2 = await body(req, 6e5);
  if (b2.website) throw new HttpError(400, "Avis refus\xE9");
  const name = str(b2.name, 40, { required: true, label: "Pr\xE9nom" });
  const email = str(b2.email, 120, { label: "E-mail" }) || null;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Adresse e-mail invalide");
  const rating = int(b2.rating, 1, 5, "Note");
  const text = str(b2.text, 800, { required: true, label: "Commentaire" });
  if (text.length < 3) throw new HttpError(400, "Commentaire trop court");
  const pid = str(b2.pid, 80) || null;
  if (pid) {
    const p = await q(`SELECT 1 FROM products WHERE id = $1`, [pid]);
    if (!p.length) throw new HttpError(400, "Produit inconnu");
  }
  const photo = b2.photo ? dataUrlImage(b2.photo, 4e5) : null;
  await q(
    `WITH i AS (INSERT INTO images(mime, data) SELECT $1, decode($2, 'base64') WHERE $2::text IS NOT NULL RETURNING id)
    INSERT INTO reviews(product_id, name, email, photo_image_id, rating, body) VALUES ($3, $4, $5, (SELECT id FROM i), $6, $7)`,
    [photo?.mime || null, photo?.b64 || null, pid, name, email, rating, text]
  );
  send(res, 201, { ok: true });
});

// api/consent.js
var CHOICES = ["Tout accept\xE9", "Tout refus\xE9", "Personnalis\xE9"];
var consent_default = handler(["POST"], async (req, res) => {
  const b2 = await body(req, 2e3);
  const choice = CHOICES.includes(b2.choice) ? b2.choice : "Personnalis\xE9";
  await q(`INSERT INTO cookie_consents(choice, stats) VALUES ($1, $2)`, [choice, b2.stats === true]);
  send(res, 201, { ok: true });
});

// api/_lib/builtin.js
var BUILTIN = { "builtin-biscuits": { "mime": "image/jpeg", "b64": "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" }, "builtin-mkatre-foutra": { "mime": "image/jpeg", "b64": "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" }, "builtin-mini-pizza": { "mime": "image/jpeg", "b64": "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" }, "builtin-mkatre-sinia": { "mime": "image/jpeg", "b64": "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" }, "builtin-achard-mangue": { "mime": "image/jpeg", "b64": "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" }, "builtin-sauce-piment": { "mime": "image/jpeg", "b64": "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" }, "builtin-og": { "mime": "image/jpeg", "b64": "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/2wBDAQUFBQcGBw0HBw0cEhASHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBz/wAARCAJ2BLADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDn6KTNGa+BP6BuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuNzRmkopki5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAzNGaSimIXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAFzRmkooAXNGaSigBc0ZpKKAEzRmkooELmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFADaKTNGadhXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcWikzRmiwXFopM0ZosFxaKTNGaLBcZmjNNopiHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAHZozTaKAEzRmkooELmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFAC5ozSUUALmjNJRQAuaM0lFADc0ZooqhXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcM0ZoooC4ZozRRQFwzRmiigLhmjNFFAXDNGaKKAuGaM0UUBcZmjNNzRmgQ7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmjNADs0ZpuaM0AOzRmm5ozQA7NGabmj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NQf8O6NX/wCh5sf/AACf/wCKr7e1Px74X0XXLbQ9R1/TrTWLrYIbKa4VZZN5wuFJycngV0VKyHdnyH4R/wCCffgfS3jm8R63qutOuCYIitrCeOQcZcjPIwy9K+l/Bfw+8MfDzTf7O8MaLaaZak5YQJhnPqzHlj9TXS0UxXCiiigAoopksqQxvJIwSNAWZicAAdTQA+isHwx438OeNYriXw7rdhqsdswWZrOZZBGSMgHHTOK3qACiiigAooooA8k/ab/5If4p/wC3X/0qir88K/Q/9pz/AJIf4p/7df8A0qir87q8TMv4q9P1Z+gcKf7nL/E/yiOoptFedY+muOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguOoptFFguJmjNJRRYVxc0ZpKKLBcXNGaSiiwXFzRmkoosFxc0ZpKKLBcXNfol+zH/wAkP8Lf9vX/AKVS1+dlffn7Jeuf2t8H7a08jyv7Ivbiz3793m5Im3YwNv8Ar9uOfu5zzgehlrSqv0/yPm+KYuWDi10kvyZ7lRRRXuH58eN/tXf8m9eO/wDr0j/9HR18f/sS/HJPAfiKbwb4huRb+HtaJltLiZgsdvcjrljgBWAIJzwVHqa+zP2mNIv9e+BfjPTtLs57y/uLZFit4ELu581DgAcngE18s+HP2U9X+Jv7O3hu3e1/sPxrpN9dCManG0Qkt3kyVf5S3+0px6+vCY1seD/tK/GCb4x/E271GF3/ALA05jZabGT8vlq3Mnplz830wO1fXn/DQHi/4f8Axr8HeBNZh0xvB2s2tobW5MLLOkcsQVfmDEHbICvK8/rXkfx6/Zs1rwT8NvhzoHhrQrnV76B7ibVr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YB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAOzRmm5ozRYB2aM03NGaLAJRTaKoQ6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFADqKbRQA6im0UAOoptFACZozTc0ZoFcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcdmjNNzRmgLjs0ZpuaM0BcZmjNJmjNMQuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNAC5ozSZozQAuaM0maM0ALmjNJmjNACUUmaM0CuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuLRSZozQFxaKTNGaAuJRTM0ZqhD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNAD6KZmjNACUU3NGaCR1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1FNzRmgB1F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" }, "builtin-logo": { "mime": "image/png", "b64": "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" }, "builtin-icon": { "mime": "image/png", "b64": "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAABGZUlEQVR4Xu19B5hU1fn+KbdN2TLb2F0Wdpfeq4AIClixG8UaY4oplsTkn2p6MTEajcbkl2pvaNTExGgiFmwIFpAivZftZWZ32m2n/J9zz+ywgQV2Znd1jfM+Poi4zNx7znu+/n0Hcs5BDjn0BJRblhyOhBw5csiRI4fMkZMcOeQkRw6ZIyc5cshJjhwyR05y5JCTHDlkjpzkyCEnOXLIHDnJkUNOcuSQOXKSI4ec5Mghc+QkRw45yZFD5shJjhxykiOHzJGTHDnkJEcOmSMnOXLISY4cMkdOcuRwRCi5tTkIxjhnEMs1YdSMUsekdtKOR+L1m5gbZwwAqAKk6UbA5w8oxTVqfomq+ZEeABDKz+GMQoQASP3nRxow1/Em9zS9nU6sPXFgs9n4ntWwhsebgJlExNFRkjHKGcJYRVABXAEQxRhQAoW4YJivcopaMcVfNUnLC6XYwBkHEHYx5iOKjz05uNhEjx7c2rc2XrcpsXWZYjYyO0zNsA9QlVEMIMEuoRQADDlmDEIEMYaAEwIgAT49WJoEBSB/eEHFaHX0CYERxwHFfwjnPor4GJNDNglDyDmIt+5pemupf/frPrPBZWEXcMAVzBFkGHEEOCMK5RAC5mkcCDigAFKxdhwihCBDkEMNI13VW2CBXnNc/oTTgxNOB0gRegrAtNL5aOFjSQ6xqQwiDACwmndG3nkksuW5ApxwzCQEWBG7TgH3DAeOEAMcICoMdww4AtKEhxQCT2oAJv6EA8ARh4h760mRAfKHopp5xXOv8pfVSksEwI+e7f+xJIcHaputG17sWPlQiblRdRoop0mc5yKfSpEQDRwgsfFiYz2tAyHHgGPPNOHAkxwAMvFzAFChmMRPcQg0ziDjDkXUFzILxobmX1066RSIlIP666ODjxk5uk5wYv+KyLqn6M63mNWJWFJnLoIQcMy4wgASGgQwAIVAAJBDIWYoZIhxJDSEp1Y4JxAo0urkXavIhQrBCmMKdzhCNvYnjEr/mIVl8z6rhWqEuPpIyY+PEzkkMyiJrH2sc+O9OLIdJx0X+l3oA1xTGfATG3HXRcCTHR5FIGSQU8YQJsJuYF2SA1Gx00yFEEPOEWcAMMjF37ChygHwMVMFLuWQogD2B2MlUytOu9FfOeGj5eh+LMgh7EbOAUJutLHl9bvdnS+xeL0POIAhDhATZgSCQixQyBlHgHlSRBiaXGgDpGDFr0GAOVeQOPqcC2uDM+I6tktcgiFQIQZMaB0bCRMUc1dYKBwIUcSg7dNI6eSqM2/yV44TD/MRcXE/DuRIxTCiB9a1vvE7pfFdnExoLneQTrCuUNMHkpjbDHIXYxcijhTKkGYEXKibTMsLlSvBYhysgFhDCKuKjiBwqe06LqdRlmwn0TC0oqqb0KljJxIAOhQSjlQCEecQcxFTc4DrKD5QObdq8Tf18ondwyqDGf8D5PD23ovlHXYivYMPEadW85qnO9Y8EezYoVkdGFEXYgsZAKoqI5hbEBAIEQEQaD7LGALzK3HVdFw6IVg6wggWKb48qOYJo+S/wRnhToyZMTveZjZuh+Hd0d3vBOKNCo3FnDjATIEcEIA5RlznEAPVcYZOKT3nNqNktKdfhLs0mPERJYdgghdCEBZjj1I6Lb2plah/5U98+z9ILOIjpgGJC5iLFASojyUZUCyucj3PUkOmHioddULBuNO1ISORkZ/p5nFGSbLTqt8Ufv95tv9VNbFbBy5nigODACKFugAqcTXgjDl5zDk/UozCwS8/Pmrk4CwlI0QYIh2qJtROChmuGUhRZbjTizvx+I43m159ALe+5yNtnHEVIsYYQAqFHAFicItq+Y6vzCmeFJh4TsHoeUpe6cGjLL7J82O7PNVDBIf4EimyAO/OJEZJbOM/nPceZi2bXNPByHAVG3KqWQEbQbvQhydeOOK073XRevBmYQY3OdKxbS/w8F9xRsacRKcdrmPtG+2WzbG2+qRaM+bM6/X8YimxOSONq5ba6x5VO7Zr1PQYI3IiYkPFZxEH+SL+6sLa6YXjFgRr5qBAihaeyJE0yGDbuv2t1F902na0vfu49f6zvngzU0yiKoYdwNwxVZsVjcpf+JPQhFMGufAYVFlZGVLybAi5PwfVvAggUOJarbuSTRsTzZvtzlYtGUPhA0VG3EA0oVWXTZ2rBgvFX0LYatlb98aDdN9Lul2v0rCwMXkQAIS4QgC2uVJYmJcsnDj01G+GymuRqnuyJhWEyM6V6P63PInDtJLRFWd8t9VXhNc/lujYSwlwoO2Hrp+wZFu47fX78yrGKKGqnM1xJKRMB89wELt6qOC24254vxlp5h3N8eYd0eZd3DrgA1EVJJlrGVynoICWjy+aepZv1ILU0WdO+4bn2lYt9ce3g0S7ChlEOhGf7ygiEqECvbjDPyw044KiaWcqeWWpJLsIafR3eDsVcGOtqx4Kv3q/39lPtKTOuN8KEJZPQwF78nnDz7hxMFumH5LkENkNEX+ECIugYZf8Zm7CTbRbnc1uxz6zaXPiwEaQbFapGXKjIeD4GbEc4nCVIF0PlMHKyca480KTT4dYk6xy2vY2r34kufMlJXrAR6MKd10eNGERhKbGkxxoVM03aufUHP9pvWa2RwsmrNkB8hogEp+PUMnczyAC+er/i9oHAAQu0wFQIAlb+1ckw03+ovIjHh0RW0vZT10rJCTooRp2wPDB2hwHbYhuZp+VMMP1VttOJ77HbNlK63cjK5Kn2cQKE9tiEEOEVUcEmlyGmZbHCofxqvkFo+cW1s6ARlf9BCPhza+0vXWvHtkCrQ5FpMgIAkDEKIECVJUjLeEbVXj8Z0unno71QDejdWAhtZWbjGx9/OtFjSv9dsJCAUsxEAoHdAOM/0zJ4u8ApBw0PrwlOmagXfpiAx1P+6Akh6RF+gA4MbN5q1W/xuloc1qbWFudzjpUGCfJGKdc0yBNJjC3VS9rQQgnMMCNfOYfotXM1caeHBo1B8CDQQKrZXP9W/eRva+hRJNKLIOhJAokcT5l3EBuPkwk1ZBbffqwOZcHhk8/SIsPJEwp5CLnqj9UOukMHtlKnThEDocAMcQtEx5YkWw6z18xSSgXWYHmPZWXgqEk1mhHG5OJmOtQFamqovmChVrBEBgoliZOih//ZZz1JwacHFK0ynemZqdZvz6y7RXSuoslG3QWgY6LLabaFFJGOfUpWMU2JwxDxLgKsA6AjrSAnTcqf/yivDEn6BUTvHOW+ljqJNo3PtO++s/+2B7FTKpMRzxgQ4AZ80PTBbqjFLYGx5XPudw/6XzF8KdrOPpzCY8NYVoVj5pfv+YJZO5nPKlxKspECAPRvbHdq/yVkyUzRLrfjNp1Gzobtsfq30fJfYoVZm4CA+BwDUCtQwnYahEqHh0cPr6oZrxWOhZi4bofU9JkhwElh+d9IgQ4dZs2xveubdn4it+uo4kWROOAUZtpiogOASoSXwpD2GEuAsxljBuFrh6yjUqleEzZqJmhEccrBRXd35AzEt/6n9Y1S2HLjoJosy50cdDhmqNoHFIfjQUwJAXlidHnFZ/waT3gaR8vLpGRg9o/8NIxalGVOmwaiW+CVotHBD+AqmnG3K0vkQmLuJpPmjbFdq6O7VpblGzxkaRGE5wmRUyfc4SRpQAqfCCEkcYi7zv7jabVeaBiTvHkxYGa6VALDISKGSibI83lePPOttVPF9QvZ/EWJxEBzAGQEoQwVzSCuPe6DACLM8XQoOqzQR7RC/Vh05ShxxXUzPSVDO/aoa4yTzsa3flOx5Y3/XUvgM565GoKExk0YXOqDFKepxXElOLA2EUF4081RsyRwfUPhxZpeJ5LeP0z8dduVjp3K5wTEIBIJYCbSoFRMYowVGC2o4592E4wBimCDuIUIQYVUdIs6GUBShTGZMURAJwyynwlMFCBqmbnz1jiq57R74ZU/0sOSWEIEe1sal+zNLL1RT3eGLfiGDgaILLuEkCDcpUiwiBGquGqwYRWECgf46+caAyZ5iuu0vPLgGJISZuOUTKzI7HrjfjGZahts5oMk7hlcB+FzNaghbmlYBQwXBgCY04dMvGsQNXUg3vzgZgXR4PnJ/uGjGly8wq5DwKLIU4AwowbTifdswYpSoy5QWhC5DpII4ogh4Olu4Ix55gyVRSTYEaZZ70JT8+1O5FrolhjuGGDf+YVhbMvFZ5X/1Wd9Tc5uvLR0X3rGl79v/y290oTB1ygJHChyD0Is8ugHCHks7RgWA/5C0vzKif4y6eXVk1VA8UyHiXRRTJRWkM6GxP717e+909fZCM222wnpmDMFT3GAfQzV9VtVKSHxhQMnxcYf5JWOiJVU8MoGCA3NWMIsacFy5AxBCT3c+aIMhHANcA1bgPIbKYQrCWgrlJFIUiD0NCQEIOMc9sklDoAIV3x6hMVl2OGEBHHxjEARXYHat9ivv2XpBmrmHcV0nz9VXXWr+TwOOvaVsvqxzrWPuiP70WOhaiCkKJAEzDqAqSqedxXrg4ZH6yZXzHhFMOfhzwJ0Y0TMiYGAad2R6PbuiO26x2089UADQeiLYw5BADDn8/VgAP8rprnhobr1bOHjZofKKkGSopbKaU2WJiRclSxLwi1fK4A4riKsJ0h5DZAnBEKAQ/oQa6VubrmQg0GChxsEC9UoroOsGMGtCCwOEi4VhQQVyVQ59zVEHVVnSuYJZKR9XRNOBI+UHTa12B+Sb/wox/JIZLjNNbc/Npfottf0q1GlREO1CQ2KIQuo1AJwGAlqp6bP/aU4PBpyFfQnRGpOJigRSom1lm3bfcLdwzX20lnazKpRWChkh+kHOJAKSwephdU+UPD/GW1vvIxQPXiFl0SJ/Uhgw+cuIg4kBAFUEgJ4IhBZjIF5ZWauJhWTjNKxwaGjFILh6h5JUwJeEFCyF2TJ6OssyHZts/tqHP2r/Un62EyglwzaMc4UB2s2zhAuM4TSWX3i00vwLJzv4f1fpAf/WOQSn/VDR+oe+7nRtu7TsLUqSiJcpFqY83mihEswhXTiude6a+cBOX5FmJGqIwjGQROIpJs3MLNNqxgYlRgvQACF2NV9eUpRp4Qnt3NPRk6zCRV9sHDjTTuf/jaQGSNzhOEBQg0kM9nByv18YsD48/Qi4arRneW9wTG7M5Wc+c77Wv+ocb2hOJ7XRhLqqoN8hHL05ml8LATqELHfbFy0ef6HkjtD3J4AS4abdj3z1tQyypotfgYVB3GoZpU9BigWvGI0HFXFU0/D2ji5TmjXg1GX3MZIrrs9Y0Mck6kkWza0fzYtUbnNgUhAv2WUYHHnlI+5yJtyNiDr+AtjlREHrxoucxHQpRO7xEzGt2xMrHiUSW6jvBmjWnIKWIMQL1TmC/B0QWnfbNo8ql9PAD9oVYgBE6sZfkfcONbLolipFLKEMIE6hT5CyuqiuZ/Xh97jjQyZda0dw/dLU0vugsPQrYJiV+7VXUManjnh8TqADRNYChKASqfVD7/074xi7qUYarDKm0ndYvTSaGY/kERj1d8+UVTFufVzDrw0l3Bun9oHc2YRpI4YEIfYqYW29fy2p/9ZSOMISP6UhXQp+PrEZpzxlpWPGzsewWbzQYgol4bcAcjU/GRiqlFZ/xIMMNLs/1XBP3Y6BZuF4fm4D+HJfQHO+TZt5s2u26C63mo9uTSC27qYoasZextV1xK4nqZSzW/uObc79KxV8W1oTFEME6qLtVEMUu8MLm7eeWDQLR+p85kFugTOaTdEGvYHl37L7u9zgBJlVoGdbDIkQFQXFV26vV61YyUeTG4DYIBhdzRtua9/qCvcMzcyrO+phcNA5z+V/FKRvBCSZwxpPoqTvs6m/4Zp6iMQjvETIUSjIDidJg73+zY/35XF1Y26INaEX42BJGd8VduwfEDDCoU6ZSL8nzGoOMryzvhS3nVMzilEPdSj/wPQxjeBRPPAebs4gmnAaPQM+H7uiwQiRAzRKhy4ed2x/exnc/rbhwhO4kDkKJysje2+uG8qvFYSZU0ZIo+kMPzDlrX/wu1bVSRyyEmop1UHAam5OtVM0onn+5ZGH0TTv8jEItVOX5B2nDor2WBIhRCFT1YPvuTzc1bkoltBrApBxhiRDqtpg2JSFN+aToFkRmy3DlZ5esm2lt3rHLsGABE/AM5hpRSbpRWFx+3JFWm8KGHrgcPpOGVqnvrN8iQef6waYWjFij+QhcoGABEmcNVZHbEGndk/U1ZkkP6HW2bluuJA5AkEfQSJp6fquuGVTReq57lPdMHnBwf3EhVsQ/AmgibBoWmXmD5KghURX4OQgJUP7cS25YTx8puXbIkB0SIxsPWjldAolXhDmLUayRRRBGGr8g/4kSk+b062+4e6P8yBsOAJGXIWFg9hyt+hXMkWjhUbifYvpV2+77slj5LcojJFi07tfAejdk6oyLpLqr+NRdoMVhgVIzzPCgvBvoxQFdfwod5EiQ7g1POcZR8hVExCABihdvFNGzXb8luE7Inh928208TCiWAEsgVYW9wjDW/VjpSC4miWditku9/G17gMjWi48OFf0gNLijXRMsW5gBB1/HzOElEsnuqLMlBXdNqeNs12yg2bBQQKg44CNiapoGykdhXKNvBPgYQ59Vs37/1nze1bXn9Q3xfKaOx6jPKxxPdzxUbQMdVDAtoxIln92BZksM1OxONG00rAaDGFJ+QYtBBgFBOka/Y0ynSMv9YoHntM8Ud77F24Rek+gk+eHiLjRQN+Eq55qfe4CGGlIRo9m7J7nGyJAex49R1dVXhYgAj9aIb3kQsqGhBLxcvipj+10WH588nmraSfa/Eww2MOtntQT9C5DNVHUCFyhoyMbCMEitLyZFlEIwkOzlJAq/PHYk4nZAThAEVa5rMO38cTFHvHRPbX9Q7dgBX9O5/mL67nJcJAFCQGGDobQoHDAIFUJId/7KUHMmOel2MPqKiKyPlryIAMIMa7l5p8T8M763t8P7E1hdBrF3FmMv48IelS+X3ihZxgrg3nwpCyjhlHOndal8yQZbkiLfswcAVFa9AzFPzghxIeK5IRV3NiR9l9GKHPbER3vi8Fq1XxZg4HxYjNz5kXSoiS46pAgIIkUPvINa1/CN2XB4dWZIjUDaKUuoNSksxVmThIHAoYNmqKpn///COXnccy1ryxoS4nQ2tG5axRAxD7HC/Xlgpu9A+nFMhv5ZRanUQM47FrCKmqBpUDeQPZvdIWZJDw7qKdSr60hQAVDHpl4l/MQAJOlhBniG8SWqyDupDk87SmCZHdzrk3JXwO08XJvZpIMoR76R+pajG255eSJ0BgFwwYsbspj1xYpuqjllAsbkNCMr/r36w3iNLcsTqtmDIqBiJ5k3r9MboQHHtAHOIsMuyAuzYuyWy/Z2u8/eBr7LXJuJakdYDq6l8ix456rVfJFr2x95/yWe268gGGKmlNUbxMPFXPqQstDxSTrSVxxqphhxFdJJjymyo+Eu9KcqZI0ty6AVDqJjmykXFCidioi8iLqCIJZ3wgcwfQ7q+gnPkxZs63/u79wn9Ud/ae3AqW48a3ni44d1/piRHDyrCq9pyEuEV9yiJeoQB4ZCpgbyKMVjpjes3YIz3hG6yZZcKTIUzhTgMmFxRVX2IFijp/TJ0R5bk8JcOJ0xHopSJihHg0OWQcQh16PL2Pd7OZvPJxbUTkq7Z+urvW9/5Kye2p78HbDW7Q8RzMbXjDase17c+E9J0MZC6R3haI/Luk77G1zUaAdR2uGIpobwR3sCPo2hDb+D6gNqrzDXb1z3LnA7EiAoYUoirakblZD3YNagiQ2SzhQAAI1RJcBBClUPRhiWiX14PJ3aSsHMfdxJiX2UBY28h5IR/6LjAom+K8NqqOzpX3iOrRgY25uiNaBKTimN10Rd/SV++1W+H/fnDcWrw3CFPLybdJravSKx9Itm2R4EWxZjq+VZovH94t+7Lw+FViXrjGDJak17DI2Vs50qjYytkSXnZAwEO8eUpw+amekEyR5bkgJof+QuIGNyrA4ghQ4gjRBVqW07LDqezSRyjjMx2b2Ak57x46uL8mZe5ltW58r79L/yWJDtSa9r/JmqKFgAiq2173b9/xjY+U2g32oypJaNkbcrBUJ7XBiHioXvfjrz8K9i5U5hcEJgAgbzy0OQzsB5Mt4IeKpNktwEjHev+tevlB2xTxiv7VyIKwy+yaXnAblO4GFIAgM5UHjOKgjVHZe1RkSU5VN2v5VdwrBMosn/Im96oMlVlQHFiZrTD67bI9P29qlkAyhd9MTb5KsRI/prfNT/2tVjLfqGkRD2tiNP3E6RUEq+f3Lmq8W8/JbvejpN4wiAJLaiFhqZ1RJfxIR4g2ri9efntamSt6nZwqNtIp0gzjSGhEXM8Zh8mFWRZOcI01hR5/mfO679VD7yNhYnWn9wQ3wtRvK3BbtxmuBHIKedBQDVFV/XyYYEi8S7ZoTc2VA9Amk8bNtlpWQ0TrRAQBxoQIx+xNW4TNxpt3VU4cma2ZZIcYmXoqV/ZH20ge5fy+pfa/8bd4z9VOGE+0r2u2tSBzkguHaYdhMeBQGJvx+bXW5c/WmC3EpZ0VWT5ipyyCWphicgZeUPMZeE4a99p1m2of+fv/vaNWEyREL16iLusoLJo5ie1kPBTDi0YTnW7k/jud+OrHvA1rowStXTuZxS/jJX15fm7QdoxxAq/+RDu3GEB5mBF/AKoA0L+illIVbMe7ZIlOSCAStWM6IYn8kAdYJalGQyoCrc00Q4a7dj0TNmEBUb+kKw6aoSRoWpa6YlXN8bf11q3FrauIm9s277z+NLjPlVcO/Ogqds1ifbYVl76J1Pdl8KwTxxYHXn3N7Rhp2aFOXMUBBnTXNuP9GI14BM3dgHMGbVad8Z2vG5ueraQhQsjLdBNMqCKsRmc6aoOhp5QPO3Cg105UmHIRnCIqBVrffMevHuZ0biDMOyOmBOYfmF2h/gIkDO9YWTds6H6ZTEWNjFmGGESA8gw1ZqKcWf0JWabJTkAAHmlI9qDtbhznwJNRuM25C7CFlYJS+RFN3a8/3T5vGvSA1cygrBvOcurGGtOvsp86z4r3kCt7cb+/e2NbyeLJxeNPy0w+Wyg+rsOn2jfkE1w3olMfVXKcfivIZapMlfnwPrGtcvCO17X3TqFu6pCxCxKcb8KxY5rNG9tf/YmG+U73HbiDSSy0XDDTlTExVTu6BhQb1YMoVwrGDF09qXp8SHpd/R8LB7Zsar5rUf9rWv0ZLNNKSisrphxqaL4+nMEDxMq3Wzd37Dq8VBHA+JUgaoQGRRyvbhw7AKjsMKjapbGQ5bk4IxpeSVG9Qm0Zb1Gwj5mMoRdZCSBTwcJPdYYW/vP0mkXY39RNsJDtjpCMGTOlXXtrWTrY0o04oMU4v001pzo2NSw9cXQ9PMCQyaqgTJFD/Sov1Jh7DRXiO1aSbtpR8fGF+jeVardVGrHxR4qlCDX5UABChaDB6nbussO71RVriBHh7ZD4y4lOggpQm0QKmeuiNuZAIfMat6EgkNVfyES9wEK/4w4CbNla/u6ZWTvG/lOKyQxDVLHF0yUzywZc2I/MiPVvG5GG1/5Q2Fyr8riAFKXKjoHDBnRwMgRcy7ro/LKkhxSYxZPOKVh/TOa1aywuApdB/goMgxCDeqwWFvD2mXD5l+RmiCeuYqV61ix8LN72jcr0SgglABkQ2i3t+mdy3HL6wd4SaByhl4xTamcahRXKr58pChefJJxKuLfzCXEThIzQRrfp/VrIg37sNmKrQ4sGnptxCkE2BVZSy6cLSiUNxQDKh0xH4F48UWAMA8grCDuAi4jv17ZCoAKRsm27dYrv0m89aSveLhPhEaAa/FYtFlzmgyrHZphzCn0RrIktfLQ1LOxZnCRlOmH/AvnYoQ3s+P7/nOHVvem4oYBIwwrGGLCFeKrLJr7KSVLtX4QWZJDSqrAkBpl5EJzc51huZhxFTEiXD6FAQU7yfi6R2NDa/Nq52butkiLTUhn7C8sP/UbbfEm3rnHEYNbsMJVw7aNzugQrdOxmnndO2FQSPMqQV4Rg5qmmopCALMhcbDjwGSSdoT90KJuJEiYmEsqgnWMAXH3DmKi8gEzcXOfCKhARrryiExM+dQ4UAEwRGECjHUpLc8U9exiDdrAatbtFhjfjJC4oEn3GkYYI6roCSUMYwvpXDNY6fjQyFnymoc+nmbpRkGI3WSs7oU7tX0vw3g9ACZRfJRjMQ3IKHJGnjl86uKuSWjZo68harN1z+6Hry2O79BY0oU6EXXogPM8yG2sJa3SyRUX3aOHhmU9xFkcEYijO1fUP/uLYMdmH3KEZ8QVTRxBShBmGBBxvRbWFT/iCqc2gK64g08WPQNALNsBmGCkiusbBS0oAiJl6A0DxeK+HCEKGGREqAugUoVDTiAVOwnFgBXEkegNFyGslNXi3cbEHaQhQHQunBfCFTGO2bvyy+OPeAAKkQu1/IKgNvP6grlXp62h7PjRbTwasOq31C+/Fx54w3CbdWA6ihqHeYiiYmwlqxaWXHi7Fgz1fbhPlqZKl1nOfaW1eVPOJXohFRfyMo0TzBmHFCNHczt97VtaVz3EqZsaZJYNEKckf9T80PFXY385YlQBpqs4MZUlhYgQQ2x1TjQaV80W3arDdid3KHWB7fCYi9sdFMdBGxsEag5QHIgJVEQ/r8gSIlfMicAEYI8rSPBEXK+EKIMUYHG9l+jt9wYTicveRJxPmL7eVZEiAMzEG7tMdahiA93hugX9BCMKIYEaAwbkqooITbTENv07tmkZTzZKkZiqrcwgDsQBo6mUtRlObHiu8e83+uuXYdKKoSsux3ZFf7KFNTM0OjT3Ki0Y4sy7lK5v6KPkEK6UHW3d9/A1wY4NgNpi4ibQXIQUYBk07kAfLxhJp1xVtejzaScv4weWi8iS7X//trttOaO2SAULvS8uWkMiVIy9u/lcBIiLoCvu6fQugOVCKHhXfor/5akOseEiYi4u7ANMgaIeBggNQ4XLIsaRcaiIX7r2QvYvcixuEhWE8v5ROMCIMy5mhFIgJATDqvR4MLSRyBvoUNxQzDl2OLAwx/7Q8FjBCGPalYVjFihyvrYcLutdQtmVRTroa0kSegNq0v3GPLrrncTbD6ltG6xwnYKopSCFY92xOOJJJRAvnlK5+AdFNdO7FErmS/3fyNbmSEGYBXpeSfGcS8hbbWbrfqwCR2wPVpkCoYoosaN17ur7m0m8dP6nkS/kBWQya/GQFwSTtgbQGfEOkCN2BFEsNkucdSp6NFQHalJeI8rF8ecMi6VnmDuEuVxIB4Uw5IrIlqZohq6qDDJPU4jLxwmHqqJgTbOEsYnFdAMoelAZoZwx6rqKICQFrgPFRCsxi50z4FKGONUABSQpBodC6kI/BYbwr4WFixjzARBg3I6FW8xwR7K1IbbpZXXIxKLhE/zDp0BV3GretYfd9rLr0MsJadzsjO16s2PXGnvP2zjZaFELK6oLFd0VUshWFEfnqKR22Ik3FNRMzzrkdTj6KDm67kQiVuOyW5xN/4ZuO4MOgWLmssaIJsaiQYZUNVBsDVs05LSva165VLe0xZHZLQ17z/2wm3fVP3snrl+p0AhUCRMXQruijYqpopRENNsJISHa7hjEcrZ86hpgijHkCLtY51inqp8qAZg3RC8owwUVuGiE7gsizWhobt++cxdGYuSYSynGCGGMIaRcJJst29ry/uYxY0ZhBZJkAtmRkTVVeRpONG6GZht2YjpLCL3GkpA4DsUuQxw6ngrCjOuA+4WeAQnOqYisKQY1QtwosUKjUfXxeYVD9MJyPb8UGQXAEz9CmjHK7KQVaXJad8frt5hNW4Kd27Ebda2YKPGSpRoc+ggjQIv78smQ0VULr8mvOSlr265H9JkcXfwg0aZ9/7pFr3tZt1s4VLwFMkSrgjjslIib4YOkcOyQOZf6JyxGujgxXhabiiECXfPe5AQcb9JXanYFdxORza+0rHhQj+7Q3TjmxIUKh1iErsWhEtOwsRAPXkmt2EtEhSxRmB6gRp6j5mv5xTBvmFE6gil51CiGwZK1m7YToK3btHXVylWapkMAmpqbd+3cTr2bQr0sSdcwLs9GEH/KKMYKFK6O+IHRY8YMKauw422x9vqR1bXHTxpK2ndNHVFpuG1DVNPHOxhLEDfOOVO4hrlBkEYh05ipcQuIDh/dAjrUfABrDGpc8VGlgPtLGPaLmk8hn2yaDDOrHfM4ggnOHOgwTchCUwXCTSciq6UATnB+rTViydCTP6sFCvoxiCLRH+Tw9lO8c7Sp/unvFrS8S2JRLDrg/I6Y20IpcLmI6ToKoP6i6mjJbP+Mi/Krp6hGfs+M9cAS4WTDxujaf1oNa1nygMFMTUzv1VzgB1xROaFItGIqov5dGAjCnmQc+fKIFkyioFo+HldO4YUjbJS3vzGyY2/9m2+u2LdnD2Nk3ZrVWMxGRSmpJavYjpomlXKoq1zWWzgICKFEtHOJQCVW9dph5T7MZtbmza9F1WW+oXlUJ21uIomJy4UGUDXqqtyBgFGOHKRgTnzMYhxRqFKoQqxxrGOODEIAcwm1GHQZpgQ7IqvLCxAAigi3cBeqFBtA1dyCkoIpnyyZdRUQ41l6kUbIEP1Fji5+dNQdePFObedyxe1kADkYYmBiTsR1vZ6QIBwDNUj1QmXIOB4ak1cxWi+uhf5SgLFYAUo4TZDOBtq0xdn/Hm/bRROtjmtqGCqiK4S5UHOggTk1eAJxTjhmCiKqQdUCC+YHS0fnj5pD86v8RUONoqqEgz/3uc/WHdhft2+PY5veBRTp1Id48e61ORlVraZutEjRRdizouqJcpsQl8HS/EB5Sf7xk6oXji+cWhD2kyZI4sRxONAh0ETWxlOLmDNFeDyQe+4SFSIKSUNZGkxCeCJAvSHXkIgvEY440qlR5PpL/LXHFUy7yF85JX04M9z6Y6MfySEtCWTG2lr/88u8+lfMaCsVU7vFQFLAVA6EJEQcKpCpblJVIVULgVGYJAFghJCqitwGdylPqG7UcGI80SFGRomYAXSYXxV76zCMRCAM2hpIAOKHalFC9fOK8cGRJwRHnljfycOdyZnHzZSbt3f3rrmzj/MiphxjxRttJyIZ8td+h7h4Vug5YAuJwiFSSkuKJlb5Fo/3nzRKL0WdjmVxYQ+Lq63Ft4tL77E3F5GJmyPERdicIeZgiijXhNeEAcBE8In5UYIj1dUKo1qlUj2nZMoZwWFToRz+3NMVR/2CfiWHN2NUhIJizdFX/2hte55bTQ53AfYcRrEQKuQYAe/mdylshFeKFKSIwwRdDpgrRqSL22oERATTk9tAcEORBx9wzadBTU9qYwI1830TF4Rx8dtr1r388vKXlj3f3tZ0669uv+ozn4EIvfbqq5dfcjFjoo1ggAjRIyRLIACEMpsIV2vGxDFLjq+eUxqp1VtAMqJqAaSW2JRR0i7eljqQezcUe0YT5eIyOhFFwxpU8gj2QTWQNIphfk2g9rjCiafKHghvtb27bFIFiFLZdY1a7A/0Mzm6grtCsUa2rwivvD8/vJom2oWAxIAKASl6GBjUEOO6uHcNeiFqqc0JA8DGPi8WKRYXeaYAAkAFJqXcBUHkC0VhKG/cvCFjpkZxxfr9Ha++vuKVl17YvnkTRELIcABOPuXUx598CgDw/e985+67/5yRvuhfeKEK8ZEOYZShWWPLPnPyiJPGlRQOHw/zRjnJJsXaGmlrdmIdmDkGZLoCKMMdpiJWC2FF8flClXqokheN9I1Z5C9OcaKbtDjsRtV+FSR9jHP0AFnuBxAOjVsQKBuZfPdBZccrtLPJpTEOLYgdJOLUDABsY01oWYaZCE8DDnURjxLl7CLyI4ckcY5FPl3VgeFX84brY88YMvX8ThZ45Jlnn3jiD+vWvAOFlQqQuHbCIxRjLc3NlmkaPh/y3GB511X/7novIQUdAEBXMeDg7S0Ne1rshXOn/uSWS6pHjBH/w+0MmgnbjDIrTqwEdy0M1TIjX7jUqo5VXfXnYV8+6GoilCXKac5JJ487iej+dWa0Xckbklc+Ws8r6i+KDNjCycJdJHxPp/798Op/te97NwBbNBqBVkxjgDEsblVKVd5CxqBIdnAW4LZwTyFgXKTQMdIVNdgYGFY57bTCsQs3N5Clf33ypeefPbBvn3QsMVYoFcmuNA8KC/LvffCRkxYsuPKyS19Y9rx3n96HQ45DgEU9EbNctmTJhXf99nd5+d2uBjgquhWseAvW1RrDrHjHtjfD7/1NT2xnTtxmAbWgJjjr8tJpi2XstY8R9P6XHCkIvYvFIyqqXj2jvHpGUaQhvPW1ju2vGR27Fd4JzM4gSzDmuC7BirhBVCgQEcRSbQBsRqDuZ3oIBobmjzshb9Ile1qsX9569xOPL3VMU/COcYxFI7nrHtpDZdku5zwej29Yv07OwR4k5KCMK4rix3znzh2OKypJhYnmxesO+tFeoVB3gScj611jkrz/ckzaXhff+37Le//QrL2GE0ZuRAduAGBo7Wl9uQHllxaPmJlJ7qZnDBg50vaRkIVi7KYeqqyYe3n5rAuTDds66za4jZthfL+ZaENuDGNReSFi4tAgis/BGggW8OKRxaMXoMJR6w5E7v/eLU8/9Xh331O0kNMe6o0hhIS4u3btnD1ndhZFJAMNKMoE6OLFZxcXF3turLAfu6kJuWoHz1fXMop/MztuxyN242ay7TWlYQtMtgadBpu7DtAZ8ylA1RWCaaKc1yd3reC1nsvWN0dmIMmRejKR2UwvOlT0wPApgeFTACNuPBywY048YkabxThEJiZZYUUJ+AL1HQmtcPiza7c/8di3N65/LxqLyiDPMVpYuTiajNLV77xz1aeFwzLQm50FOGeVFaLtnTGm9NQkJ7q55K0jzKFWwjHjYhzggXdodE9H836DRtx4mDuWOBzYTHIVGMVlQ2ppsjPRutsnCj1MYLaJNkRxP1wWD3gQA0aOLs5azTuscB0MFCiaD6m6YgSRUQiRCFGq+WUqKPOXAq8c+yBuueW2Bx+4F3De3tKIMfYKJZEYftvrjiDDMOKxmO2IUTuDRKd4XbTiLYpLSydMnnSUfvy6Vc9ZzWt0nbNYB0zGaDLCk02FOAmZE3BdIkaiIIgVqPthYVVhQYXfX8qSptV8wC/CBIGkEsQloyAScZ0+lhYNDDnkDSzUaXrjPmvlU4VGnPmsBFeZGog4KiwYphdWKoFhRmG1ESoPllarfmGaiUQLZRjj1W+v6Ghr8vpKvCvmOSOkt7NpZNRz37699957T2dHR9/Eaj9DWj+jx4wdPXpsz3kQ73GLxs7cvvkZtXMdjEUMRWVYsTmNueJqbgQ0AJmq6logX9F8mqbZ8WhHXR1PdASwxSC1MU7oFdWjvTnaqctossfAkMOTZrGd78JN//DncTzqFKoWIEK4axY6Jrc77dZ95t4NAPMOgklo9LCFXyisGiMiYwhBhPy+gAiDeeg9LSTkcdl/oC5vw/sfgM2R/oqjfNchQfoT558YCoVc11VVkbv+L4iX5oGy6jFnXOes/I3WvJkmzRijFEFRhCg8MopFiM21k53xzrDhWBBCP1JUka8hLBDkhcMr5305UCqGQfRdqw4MOby3VJIdNB6nVRWli65XjFQAh1lR0rKFtuxK1r/ndu7ENuxgDGvyDsBUsiKd9chaI2iKGvD7jqFxpX/bt3KpVOmejPUe6fu6HGlOaVFp6VnniHuJcM83SUgTkgdqZvtCtyb2rY1sXWXuf8cAYZRMitZCzoTPA13IobhJVEcA6zKvi4wQr55bMvPC4NApXUNz+2ZxgIEih1AJgRGTwqU1bv3+ffd9NVBYgSB07KRrJphjGwjEGHArx5dNmTd+1DzVawM/yuHLFIwz23aOlGeVE+6mTJtKGd/0vhAw2QXXIQRjx03IC/pd1511/Nw5c+YczmZCyL//9dyBun2qosSiiZNPO3XixEmMMRmg6wFdZEUFw/KmDPONX2w2bY1ufNbZuwG4CUBtRpLAG2jAIIgpmuOr9BWNKB06LlA5Ua2YAFVxe0Z/reQASg5YUF1+7g9bXl2qdmyGsQ0OQBznWb5CdUitWlZdUzNLHzrt8NfoY1GClDr19XXRaFSqpCOJn6LiYpFxz2opPXqxL15z3Y9+8lMxl/eoWHLxpfL/U0Kk2ZGmY4/euFdmlLobUVG1vGFT8oZNAWbEiYUty+RmDFKTYwSRUpJXohVWKcbBqU5ZFNodBQNEjpT+10rHVl38UydywHGtoKIomm9YoAjAQ1bzYCGC10kNSR8apiUVzGTSTCaPvme2ZVMvrpqp8pKCp6Cg4Jrrrtc0LS0GjvQ56QOAPFXCubh0Wf7hEeWHp/BEIERqKwiBL6T5QkejoZc96Pu1it0xkOToCsJooWHd38qbCuelE1NKMaUa5aq1NDfv2bWjj9Gb3qRUdEP30jIZC2FJAkpIe3tbVVWV3ODDFdPhG58Kd0HYUF9vmma4vX3Zsuddx+0a5Co+WdWVU045vaSkpLqmJi2TvHBZapCNzGbLdEBXD6hsqemrhXE4BpIc6Sf27nY8GPcTCbUebrBiTPixB+oOtIcjfa9q6o086FGqHxNSL8TiiW989YZbbvv1lKlTNU07nAoytI8Qisdje3bvsW3rn/94uq2tzXXdDevXJxJJSpxoZ/TQLnDI77/7HkXTa2trZ8yYecWVV44bP17GykTQK2XGDgARerR/erOIHwzky69Zs/qKyy4Nt7UNXE5EBNYYO/vccysrht79lz9lZ5DKxwsGAtNmzpgwfuK8E0/EXmaYi1wgNk3rpWXLGpoaNV2v37dvy1ZxqUV6S9N5wB7VSiqJKCUDQqefcfoll1xx2hmnG4avGz8+CAw6cqxe/e4Vl14SCYcHjhwyxH7ZJ69cuGDhl774eSkJsjgkXdal2MTDa8sOSvmuj+7R+j58k7v/WJd5zhcvPvu7P/jh+Anj+2iwZ4RBlH2Qi6Kqougro3fIDhCAeCLLifFdBreMT4vAnYKxgr2WBu/32DM5JdISQ8qV7ujxyQ/5Ae8z0PPP//vySy564q+PycXJgspZYNCRo6a6tqKy4gOgh21bo8eO9fuynAueBmOMUko8UA/yN6wLfdxI+TEY44b6+q9+5ct33vHrVFPHwBepDC5yUEoLCgsqK6uOPazHQ9onzBQcgFg0fvzxc4dUVqbO9weF7L6OiJEQmLjk5p//7PZf3Zp2cAYUg4gcmcIrQM7+XGqG8K+J+0FfknJIS0TvQUUtvtBSt/7y5t/ceccHwI/BSA4srq2HR5cK0hgcN3bcsKphmZ5FL9DC9+ze3djQ4EmpD0iFSxh+f0FBvgyDHsKM9IscyepKe0M33/TT3//ut7LiaeD0y6AkhyJ8Qua9tqqqiiL6EA8/YZyDSVOmTJoyWTKp90dQrmZzU5NpJhcuWviBkcPn8+mG8f0f/PATFy7pWX54f6qK+X/CgeqxFEgCAnjXb+5ct/Y96Zb3/t0zQgZr+oEhEumAgIeKi1VFlcbd4f6bJ1dExKJy2FCvKyXjBTJ8Pk03qjzBM9CvJp/27HPOeWTpY9dce93xc09YdMopodDBIif5DMNrqouKiighGONv3/jdE086qcdHE5eZYNzZEbn9tlssyxo4/TK4yCHX6OJLLv7Dn+9+7Ikn73/okeu+/JXj584TgsELrqd3UZ7+de+9V1xYlF8geogz3WCMFULIGWeepcvxpgMJzzYCy5e/PHbceADAaWecseTiS3Svm1y+stQyJ5644IGHHrngExd97evf+PINNzQ3NUPRIdUDd72cInzh+WX33XP3wJF7gMPnGUJu/5VXfTqZTJqmOWLEyDPOXGxb9rJlz3/r6/8vEgljjLvHvOPx2AnzT3r+3/9+v3NjptqBEtt1HdHgne0VaL2H3L/KoUPbWlqKi4o2rF93/TVfkhmTVKbGK5Z++m9Pfe7zX/jzvfdSShsbGxob671Wzp6/x/uL8K477zjjrLNGjhg5EMGxwSU55Br96Pvfq6mqnDJh3MzJk+bOnvHHP/7feeeff/e994WKiqTFnq7ObWpu3rd376mnn+GNTc9MeBCXua4bCAbmz5+fqdWSBUSqxXY/9cnLzz/n7O3btpWUlKJudddyay3LXLPmXUmaqqphTz/z7MWXXJYXzOsxOyjfNxIO33rzLwbILB1c5JAbP3Ro1cJFi4ZVV8cS8V07d998002XX3zR3Hnz/viXuzX9YH5XHDvGOjoiF19+eRY3HIuyMyZU1aQpUwfa6JAbuW3b1vr6+tWr3/3pj34YiYQ9NzxFaKk3zz3/gksuvUzaEG2trZZlLVy0KC9PkOOIgPDlF15Yt/a9I/Vq9AWDixxSrXzpuuue+NvTK1a+dd8DDx43azZnbPnyl3/y4x+efPIpV3/+i+kyCHFcAFi58s2C/ILx4ydkugqEpeqWTzzxJM6ETTtwyjsN6awmTbN7L5bM/BWXlk2dNuOxpUtv+9WtGOPHlj561umnXXftlxoaG46kMbvyw/GXXnwxu/TQ0TG4yCFP0so331y0YP4dt9924kkLHl762CeWLAEc3HfP3Wvfe+/a6788pGxI93KNDevWI4Q+c/XV3mSvHioBjgThInuXqtTW1gaDWV6RJ5mKew1vdsB//Xzayo5Foz/98Q+/++1v3XbLL9947VVVVb0pVNrRKeuVjPH/PPdcS3PzIQZZ3zG4yCFhmuamjRtv/9Wts2dO37Jl889/8csx48YzSh995OHy8vKTFi6UaXEZKgiHw3t27z777HOGVoga5t4HPAQRPXUypLz8jLPPlGPAslhQz4/OHt5MYxHbsCwznXf81a23bnp/I6XUcZzutlT3J5RBQuHDQ7h9+/bVq9/td8k3uLwViYkTJ9bUjNi/d08kEv7aDV95Z/V73/z2t6+/9ppXXnnZNM0T5s176sm/SimKMXZde8/u3cfNmrXk0st+e+cdvanHl6q+Pdwebm8DQMSmZh43+29PPiWurMsco8eOrR0x0jYt5E2f7P0HIIyspLlj547WlmZKxTWwSLyOaPR9a9XKt1atPPyjRJeClzQQsS9Pq0o+EeKufveds84+R9or/cWSwUUO+VblFRVlQ8r27d0FITqwd+/SRx855ZRTS4uL6/Yf2L1rl4xqyKiXFB7vrnn34ksvvfyKTz7117/W1dfL5TvmJokQehcbJk+ZahiGZcrRUL3dYLkTi88664c/+skxv65HcM7Xr1u3devWd95a+eqrr9QdqOu+td2fBEI4avRoBatbt27ynDXROWclk/FEwmuP4Ht2700mk36/v/fPf0wMOrUi9/umX9w8a85c+fQv/Of50rKyESPE1VqEkpEjR4VCRbKs18uSgBWvvOrY9oiRIy+69BLZs95LSC4SQqZMmXLcrFni+uYMNQvn/PGlSzdufJ9S6rquTNn3HgCAadOnX3b55Xfc9bu/Pf3M5790Tbo8vfseSw0yvLrmyaf/fuJJCzDG3/j2jbf+6jYipt2kImxvvPpKa2trpsGeo2PQkUPq0enTZ1y05GLJFNlwPG6CiC16v8ea152RkhwA1Dc0rF+/nnN+4UUXl5SW9XzX2pFBCfH5fPNPOknWafZeJssHa21peeihB6VJKuMlvYQkoqz/YIzVjhhx8y9v+f2f/qzrxiGSzzOk+K5d2/Py8u+9/8HX3lz57e/cuGnjJtuxpO0lxsAw8Tm9PBW9xKAjh7QkOjo6Xnzx+ZRO1UScu7m5RVxLoOm7du1qam7qLv9NM7lr104AwIQJE6781FWZylXJhlmz5qi6GCbTe3KkyfT0U0+tWrVSnu/eQ/pcWMwV8Caceqrw4ksuveOuu9JjiSREbJDzUGHxpo0bC0OhsWPHbdmy5c47bpeL4FnW0Ewk3nn7rSyK6Y+CQUcOiRVvvPHSshfl7y+9/IrW1tZVK98MBgI1tbWtLS1iIF/XiZF7+fJLL8n1vfb6L1cOFVfe9X6P5cio+SeeeNJJCzOyOdJGT2dHx49/8L1oNNr7Lz0EUuRIMXnJpZedd94FcpyE/PPRo0bf+8DDL7y8fNbs2V67OR06dOgXvvglT5J6XQse6urqMnrxY2KQkmPEiNqS0iEIweNmz1p85lnL/vOfcLj9kisu13X9lZeXi2tgu5mcnPN169Y1NjRACEOh0Ne/9S05KecYEQIvIpVWTxDCxYvPlGbqMVetO1IpwLVr//KnP2bR+d0daWp++nOfLQyFUl4JY/kFBQfqDvzohz945h//kHRxHPv/feObV37qM1I3yRc5Zu9dphik5KisHFpVVXn64jMfXvrX5ubm+++/ByF07rnnNzY0rFz15uHFEM2NDWvWrJZGyaWXXn72uecduVk5LauJ4w3wSEdHzj3//KGVldmVHkKIfnPHHf965p+KIpRgptuQhuTHhAkTJ0+enH7NNavf/fEPvv/nP/z+wQcecBxn6SOPHD9zxpyZ01974zVFEcUfaYpn/b09YpCSw+f33f/QIw89spRReuO3v7lty5aLL7n0hHnz//iH33eERW42LTlSfSKW+eabK0QrpevqhvGtb99YUJBPiYgKHP7a8pyVlpaVlZWljx3nvKio6PqvfjWLUVrSUnEc+647f93U2KgoqcEpWQAh5LpuMBg8Yd78tOuRvnNj65YtmzZu/OsTj8UT8Wgsts/rlepfD6U7Bh055NHRdSMej9/w5WuXXHTBf559buq0Gd/+7vd279r1yEMPihuaDpsGBgHcunlzRySiqCpjbMLEiTf94pearssWy0M2yescQOMnTJo0WcyGlj8gz9/5F1w4dKgoHOx9pFVCujnvr1v/uU9fGQ6H+zInWWqKcHu7NyfuoOITtwtyctttv1y7Zk2/XBR3TAw6cqSX9Y3XXn3y8b/u2Lbt+q/c8OTfn9ZU7YbrrzO9ONUhb+XtK9+wbv3WrVtlBIwxdtkVn7zpF7+Qn5b2M6V3IMuSx40XDUJp31X+xeKS4i9cc60UJ5lal8I2xHj16jW/u+s30jLoTSzuEMj4TTQaXbt2bfcSfPmO4da2F5e9YJlWj1WGWXzd0TEYySFP7YVLLv7zPfeue3/zD3/yk3fefuuM0xe9/fZbaSelO7x4g5pIxN9c8YYUFXJjPnv15+/6v98XFORJusgFFb9hdPz4CZ+7+upDGCD/7llnn107ciST12ZlCFHAh9AffvfbX91ys9xmQkhGFq70PjZsWL9x44ae+7O96usen8vX5x6cQzAYySE1S1FR0dx587dt2/rNr3/t05+8/MC+/XLgWo/rInad89defc00k9InlL+KmPo//3XhkiVjx473+Xx+v3/atKlfuObaBx95tLqm5hClI/eyuqbmsssu75GFvYGk4e2/uvXrN3y5qalJFgn38kxTShVF6YhE7rrz15Z5aHFoup3/ELZJH1439PnzD5op/YIMUgkfJOTIrBu/9c377r3H+145Z/KI1rg8TKqq/PPZ/xw3a1Z6Zkb6N42NDVs3b0EITZsxo6AgNZ/uCBoKhNvDp52ysO7Agax7rGXb9OTJU772jW+e47lOxzQb5cO0tbZe+8XPv/baa+mfl38uiwIV3ENRo8za64bx+sq3amtrjzY2KEMMRsmR9iCG19QoigggHvPSIOkvEJe8+cYb3c1JqV8IIRUVlYtOOWXBokUFBQVS1PconOUfFpcU/+BHPz769TxHgdRfCOENG9Z/6fNXX3bJJa8sfyVtxxwJAIB/P/fcxUsufO3VV6XYKyoqTrMKQvjFL11z4sKT0GEJICFRIJw0eUqoUJA+C214JAxSckgResIJJwQCeYcPsD6SZuEALF36aGdHR/cfQOJSJnHrjWxnlQmRo6yglBYXXrTkvPM/0aOzI3HMslPRwIiw4zjLX3rhk5ddfMG5597+q1vXr1vb3Nzsum76YRKJxPbt2x68//6LLjjv6k9/atOG92XVAULwK1/92mNPPDlr9hzD8N3w1f/3s5t/kZ9feLjw9EwsOG/+/MJQUUb2zTExSNWKfMkD+/ddvGTJ7p07eh/VhhD+5Z77zv/EJ/pyhqRc2bljxyfOPae5pflw5dLFrWPvhZQT6RpEzll17cjjZkxXvHlRmqrt379v1co3qTdjSHIx9cOcD6+tefvd9xKJxOuvvXbmWWe1trRcdMH5u3bt6t6nk1Y6f/zL3UsuvqR/B3gMUskhF3R4dc2ECeN77zN4K8Wfe+5fvSdTj5DfPmr06Bt/8P1DhMRBkcP5lKlTj5ni734PkBymsG/P7qf//vcnH3/8b0888dijj6x44w1CDnpG6ToViND+fftv/vlN+fn555x7rkhGRiJtbW2Mpa6ISAswAEB1be3s2bOPKQkyxSAlR7pK9JRTTsvoTgzOwWuvLt+yeVMfq7G9AftkyZJLrr3+esZEy52iKLJGHEI4cdKkX//mtxdccGHvlzvlRctpcV4daeqfrmq/Q6SQuFlSZGxFVEYWC46bMOHVN1Zc/YUvlJSWHvK955173vDqmv4VGwM3h7QfIAXytOnTfX5/MpHo5ScihDo7os/+69nxEyYeW+gfGelk+o9+8rNtW7cuf/kl5nnRVVXDvnnjjS3NzQcO7F+1cqWMoWX0Rcd0a6X3MWrU6D/dfe+UqVPTGbV4PG479ue/8KX8/Pw7br89fX6CgcDis87u5fpkhEEtOUSJxsSJU6ZM9cbjHFu9pMMby196MZGI97HJOF2mevf9D37rxu/OX3DSdV+54Xd/+tPWLVt++fOfdXR22mK6dEarfWzI10QIn3/hRclE4tFHH7737r9Ypqg9vvXmX8yeMf2EuXPuuuOO7h80a86c2XPmyEDwsb8gE2TG+g8Y0jD80x9+/6MffP8oEbDukPJGVdU/3X3POeee14+SVn7UQw/e/51vfL1iaNUVV37q3rv/0t4mSpQzkhy9Afb8Keq63gh4+MRTf58xY+Zx0yd3iumD//V1+Xl5jz35N1nnkWk+6JgYvJIjjWnTp8sgYy+FB8aYEPLY0seSyWTWgc7ukCkYmS89+5zzRo0ee/LJp8ybNy/a2TkQWyKHnFLXBRBqqoYg/OvSRyKRcDwuaonTRPRsIHjdl2+YPWdOFpnC3mBwVZ/3iDFjx80+/vh333776DZmOvBAXBciuGfXzmg0Kquxe8OqY9ofsrukuLj47vsfsExz2vTp3/3BD3/z69ui0ZiiiHvm+ll+ePrFdV0IwX+e/zflXAxA7qoUkd+4aNHCL113XT9/bzcMarWSnsz629/c+Yuf/RQryiFdhHLjuwWYRVRz6NDKkxad/MVrrp04cWJvzkdGOIRqb7/99levv27P7l0yNjWA+9TN7JXx01BR6NHHnjhu1qx+VJ2HYLCTQ2YKdmzffvEnLmhobDh89eUFvxxwrCizZs2+5NLLZ846TrbO9l1m9IjulVcIoT27d9/2q1ueeuLJdLh9ICiSJof0ZYpKSv58z70LFojmvz7KxaOJzIF4k/6F5McLy57/6Y9/1Nzc5Fg2xkgzfBAhxzTHjp8w94QTysrKFixaVFFRWVgoxuVID7PfDbTDIU8tIWTF66//4Ls37ti+LTWatG/D7HpEuhKlorzyj3f/Zd78EwdOZkh8BMiRlgHJZDKRSLQ0N2uaXlxSLDcgEAjounddngeZ0+93p+4oSO9QOBx+4L57H1u6dN+e3SmvyYu09v34dS8dOvOss35y089ra0cMNDM+MuTojY5IF+kfbScHBnL7pXivr6//21NP/v1vT27euFGMve4S+9lRJJ3EAQCOGzf+0suv+PRnPxsMBvsxL//RVivdkV7igVO0fUF6z5qbm1a8seKlF/7z0osvdnR2CqvoyMUoR0KqNRKA8vLyqz77ucuu+GRVVWow5gfz+tk8dA5HgSxJlAVgtmPXH6hb+96afz79j5eXv+jYTkaxdozxiQtOOu/cCxYsWjS8ulo2xfQ4wHSAkCNHDkfERyBCmsOHhRw5cshJjhwyR05y5JCTHDlkjpzkyCEnOXLIHDnJkUNOcuSQOXKSI4ec5Mghc+QkRw45yZFD5shJjhxykiOHzJGTHDnkJEcOmSMnOXLISY4cMkdOcuSQkxw5ZI6c5MghJzlyyBw5yZHDEfH/AWSUSeZ3kaSiAAAAAElFTkSuQmCC" } };

// api/img.js
var img_default = handler(["GET"], async (req, res) => {
  const id = query(req).get("id") || "";
  if (BUILTIN[id]) {
    const buf2 = Buffer.from(BUILTIN[id].b64, "base64");
    res.statusCode = 200;
    res.setHeader("Content-Type", BUILTIN[id].mime);
    res.setHeader("Cache-Control", "public, max-age=604800");
    return res.end(buf2);
  }
  if (!UUID.test(id)) return send(res, 404, { error: "Image introuvable" });
  const rows = await q(`SELECT mime, encode(data, 'base64') AS b64 FROM images WHERE id = $1`, [id]);
  if (!rows.length) return send(res, 404, { error: "Image introuvable" });
  const buf = Buffer.from(rows[0].b64, "base64");
  res.statusCode = 200;
  res.setHeader("Content-Type", rows[0].mime);
  res.setHeader("Content-Length", buf.length);
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(buf);
});

// api/p.js
var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var p_default = handler(["GET"], async (req, res) => {
  const id = String(query(req).get("id") || "").slice(0, 80);
  const base = origin(req);
  const rows = id ? await q(`SELECT p.id, p.name, p.local, p.description, p.image_url,
      (SELECT min(price) FROM formats f WHERE f.product_id = p.id) AS price
    FROM products p WHERE p.id = $1 AND p.visible`, [id]) : [];
  const shopRows = await q(`SELECT value FROM settings WHERE key = 'shop'`);
  const shop = shopRows[0]?.value || { name: "Mwanama Schneider" };
  const p = rows[0];
  const target = p ? `/#p-${encodeURIComponent(p.id)}` : "/";
  const title = p ? `${p.name} \xB7 ${shop.name}` : shop.name;
  const desc = p ? `${p.local}${p.price !== null ? ` \xB7 d\xE8s ${Number(p.price).toFixed(2).replace(".", ",")} \u20AC` : ""}. ${p.description}` : shop.tagline || "";
  const img = p?.image_url ? p.image_url.startsWith("http") ? p.image_url : base + p.image_url : `${base}/api/img?id=builtin-og`;
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  res.end(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="product"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}"><meta property="og:url" content="${esc(base + "/p/" + (p?.id || ""))}"><meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="0;url=${esc(target)}">
</head><body style="font-family:system-ui;background:#fbf3ea;padding:24px"><p><a href="${esc(target)}">${esc(title)}</a></p>
<script>location.replace(${JSON.stringify(target)})</script></body></html>`);
});

// api/_lib/auth.js
import crypto3 from "node:crypto";
var COOKIE = "ms_admin";
var DAYS = 30;
var PARAMS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
function hashPassword(pw) {
  const salt = crypto3.randomBytes(16);
  const h2 = crypto3.scryptSync(String(pw), salt, 64, PARAMS);
  return `scrypt$${salt.toString("hex")}$${h2.toString("hex")}`;
}
function verifyPassword(pw, stored) {
  const [alg, salt, hash] = String(stored || "").split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const calc = crypto3.scryptSync(String(pw), Buffer.from(salt, "hex"), 64, PARAMS);
  const ref = Buffer.from(hash, "hex");
  return ref.length === calc.length && crypto3.timingSafeEqual(calc, ref);
}
var sha = (t) => crypto3.createHash("sha256").update(t).digest("hex");
function cookieHeader(value, maxAge, secure) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}
async function createSession(req, res) {
  const token = crypto3.randomBytes(32).toString("base64url");
  await q(`INSERT INTO admin_sessions(token_hash, expires_at) VALUES ($1, now() + interval '${DAYS} days')`, [sha(token)]);
  await q(`DELETE FROM admin_sessions WHERE expires_at < now()`);
  res.setHeader("Set-Cookie", cookieHeader(token, DAYS * 86400, isSecure(req)));
}
async function destroySession(req, res) {
  const token = cookies(req)[COOKIE];
  if (token) await q(`DELETE FROM admin_sessions WHERE token_hash = $1`, [sha(token)]);
  res.setHeader("Set-Cookie", cookieHeader("", 0, isSecure(req)));
}
async function isAdmin(req) {
  const token = cookies(req)[COOKIE];
  if (!token || token.length > 100) return false;
  const rows = await q(`SELECT 1 FROM admin_sessions WHERE token_hash = $1 AND expires_at > now()`, [sha(token)]);
  return rows.length > 0;
}
async function requireAdmin(req) {
  if (!await isAdmin(req)) throw new HttpError(401, "Session expir\xE9e : reconnectez-vous.");
  if (req.method !== "GET" && req.headers["x-ms-admin"] !== "1") throw new HttpError(403, "Requ\xEAte refus\xE9e");
}
function isSecure(req) {
  const host = String(req.headers.host || "");
  return !(host.startsWith("localhost") || host.startsWith("127.0.0.1"));
}

// api/admin.js
var STATUSES = ["Nouvelle", "Confirm\xE9e", "Pr\xEAte", "Retir\xE9e", "Annul\xE9e"];
var EMOJIS = ["\u{1F44D}", "\u2764\uFE0F", "\u{1F64F}", "\u{1F60A}", "\u{1F525}", "\u{1F60B}"];
var ARTS = ["cake", "flat", "balls", "bottle", "jar"];
var TZ2 = `'Europe/Paris'`;
var d102 = (c) => `to_char((${c}) AT TIME ZONE ${TZ2}, 'YYYY-MM-DD')`;
var ok = (res, extra = {}) => send(res, 200, { ok: true, ...extra });
var admin_default = handler(["GET", "POST"], async (req, res) => {
  const op = query(req).get("op") || "";
  res.setHeader("Cache-Control", "no-store");
  if (op === "login") return login(req, res);
  if (op === "logout") {
    await destroySession(req, res);
    return ok(res);
  }
  if (op === "me") return send(res, 200, { admin: await isAdmin(req) });
  await requireAdmin(req);
  if (op === "data") return send(res, 200, await adminData());
  if (op === "export") return send(res, 200, await exportData(query(req)));
  if (op === "action" && req.method === "POST") return action(req, res);
  throw new HttpError(404, "Op\xE9ration inconnue");
});
async function login(req, res) {
  if (req.method !== "POST") throw new HttpError(405, "M\xE9thode non autoris\xE9e");
  const ip = clientIp(req);
  const fails = await q(`SELECT count(*)::int AS n FROM login_attempts WHERE ip = $1 AND NOT ok AND at > now() - interval '15 minutes'`, [ip]);
  if (fails[0].n >= 5) throw new HttpError(429, "Trop d'essais. R\xE9essayez dans 15 minutes.");
  const b2 = await body(req, 2e3);
  const pw = String(b2.password || "").replace(/\s/g, "");
  const rows = await q(`SELECT value FROM settings WHERE key = 'admin'`);
  const stored = rows[0]?.value?.password;
  const good = !!stored && pw.length > 0 && (verifyPassword(pw, stored) || verifyPassword(pw.toUpperCase(), stored));
  await q(`INSERT INTO login_attempts(ip, ok) VALUES ($1, $2)`, [ip, good]);
  await q(`DELETE FROM login_attempts WHERE at < now() - interval '2 days'`);
  if (!good) throw new HttpError(401, "Code incorrect");
  await createSession(req, res);
  ok(res, { mustChange: !!rows[0].value.must_change });
}
async function adminData() {
  const [shop, h2, exc, cats, prods, revs, nws] = await Promise.all([
    shopSettings(),
    hours(),
    exceptions(30, 400),
    categories(),
    products({ onlyVisible: false }),
    reviews({ onlyPublished: false }),
    news(100)
  ]);
  const [orders, clients, camps, ck, adm, visits] = await Promise.all([
    q(`SELECT o.id::text, o.number, o.client_name, o.phone, o.mode, o.slot, to_char(o.for_date,'YYYY-MM-DD') AS for_date, o.status, o.total, o.note,
        ${d102("o.created_at")} AS date,
        COALESCE((SELECT json_agg(json_build_object('id', l.product_id, 'name', l.product_name, 'label', l.format_label, 'q', l.qty, 'price', l.unit_price) ORDER BY l.product_name)
          FROM order_lines l WHERE l.order_id = o.id), '[]'::json) AS lines
      FROM orders o ORDER BY o.created_at DESC LIMIT 400`),
    q(`SELECT id::text, name, phone, email, consent, orders_count, ${d102("created_at")} AS since, ${d102("COALESCE(last_order_at, created_at)")} AS last
      FROM clients ORDER BY COALESCE(last_order_at, created_at) DESC`),
    q(`SELECT title, message, segment, recipients, ${d102("created_at")} AS date FROM campaigns ORDER BY created_at DESC LIMIT 100`),
    q(`SELECT choice, stats, ${d102("created_at")} AS date, to_char(created_at AT TIME ZONE ${TZ2}, 'HH24:MI') AS time FROM cookie_consents ORDER BY created_at DESC LIMIT 500`),
    q(`SELECT value FROM settings WHERE key = 'admin'`),
    visitStats()
  ]);
  const ckTotals = await q(`SELECT count(*)::int AS n, count(*) FILTER (WHERE stats)::int AS acc FROM cookie_consents`);
  return {
    settings: { name: shop.name, tagline: shop.tagline, addr: shop.addr, wa: shop.wa, mustChange: !!adm[0]?.value?.must_change },
    hours: h2,
    exc,
    cats: cats.map((c) => c.name),
    catList: cats,
    products: prods,
    reviews: revs,
    news: nws,
    orders: orders.map((o) => ({
      id: o.id,
      num: o.number,
      client: o.client_name,
      phone: o.phone,
      mode: o.mode,
      slot: o.slot,
      forDate: o.for_date,
      status: o.status,
      total: Number(o.total),
      note: o.note,
      date: o.date,
      lines: (typeof o.lines === "string" ? JSON.parse(o.lines) : o.lines).map((l) => ({ ...l, q: Number(l.q), price: Number(l.price) }))
    })),
    clients: clients.map((c) => ({ id: c.id, name: c.name, phone: c.phone, email: c.email, consent: c.consent, orders: c.orders_count, since: c.since, last: c.last })),
    campaigns: camps.map((c) => ({ title: c.title, date: c.date, n: c.recipients, seg: c.segment })),
    ckLog: ck.map((c) => ({ date: c.date, time: c.time, how: c.choice, stats: c.stats })),
    ckTotals: ckTotals[0],
    visits
  };
}
async function exportData(params) {
  const d1 = /^\d{4}-\d{2}-\d{2}$/.test(params.get("from") || "") ? params.get("from") : "2000-01-01";
  const d2 = /^\d{4}-\d{2}-\d{2}$/.test(params.get("to") || "") ? params.get("to") : "2100-01-01";
  const [visits, orders, clients] = await Promise.all([
    q(`SELECT to_char(at AT TIME ZONE ${TZ2}, 'YYYY-MM-DD') AS date, to_char(at AT TIME ZONE ${TZ2}, 'HH24:MI') AS time, kind, path, product_id, ref, device, visitor
       FROM visits WHERE day >= $1::date AND day <= $2::date ORDER BY at LIMIT 50000`, [d1, d2]),
    q(`SELECT o.number, to_char(o.created_at AT TIME ZONE ${TZ2}, 'YYYY-MM-DD HH24:MI') AS date, o.client_name, o.phone, o.mode, o.slot, o.status, o.total, o.note,
        COALESCE((SELECT string_agg(l.qty || ' x ' || l.product_name || ' (' || l.format_label || ')', ', ' ORDER BY l.product_name) FROM order_lines l WHERE l.order_id = o.id), '') AS lines
       FROM orders o WHERE (o.created_at AT TIME ZONE ${TZ2})::date BETWEEN $1::date AND $2::date ORDER BY o.created_at`, [d1, d2]),
    q(`SELECT name, phone, email, consent, orders_count, to_char(created_at AT TIME ZONE ${TZ2}, 'YYYY-MM-DD') AS since,
        to_char(COALESCE(last_order_at, created_at) AT TIME ZONE ${TZ2}, 'YYYY-MM-DD') AS last FROM clients ORDER BY created_at`)
  ]);
  return { from: d1, to: d2, visits, orders: orders.map((o) => ({ ...o, total: Number(o.total) })), clients };
}
async function visitStats() {
  const [byDay, totals, refs, devices, prods, pages] = await Promise.all([
    q(`SELECT to_char(d,'YYYY-MM-DD') AS day, COALESCE(v.visitors,0)::int AS visitors, COALESCE(v.views,0)::int AS views
       FROM generate_series((now() AT TIME ZONE ${TZ2})::date - 29, (now() AT TIME ZONE ${TZ2})::date, interval '1 day') d
       LEFT JOIN (SELECT day, count(DISTINCT visitor) AS visitors, count(*) FILTER (WHERE kind='page') AS views FROM visits
                  WHERE day >= (now() AT TIME ZONE ${TZ2})::date - 29 GROUP BY day) v ON v.day = d::date ORDER BY d`),
    q(`SELECT
        count(DISTINCT visitor) FILTER (WHERE day = (now() AT TIME ZONE ${TZ2})::date)::int AS today,
        (SELECT count(*)::int FROM (SELECT DISTINCT day, visitor FROM visits WHERE day > (now() AT TIME ZONE ${TZ2})::date - 7) x) AS week,
        (SELECT count(*)::int FROM (SELECT DISTINCT day, visitor FROM visits WHERE day > (now() AT TIME ZONE ${TZ2})::date - 30) x) AS month,
        count(*) FILTER (WHERE kind='page' AND day > (now() AT TIME ZONE ${TZ2})::date - 30)::int AS views30,
        count(*) FILTER (WHERE kind='order' AND day > (now() AT TIME ZONE ${TZ2})::date - 30)::int AS orders30
      FROM visits WHERE day > (now() AT TIME ZONE ${TZ2})::date - 30`),
    q(`SELECT CASE WHEN ref = '' THEN 'Acc\xE8s direct' ELSE ref END AS name, count(DISTINCT (day, visitor))::int AS n FROM visits
       WHERE kind='page' AND day > (now() AT TIME ZONE ${TZ2})::date - 30 GROUP BY 1 ORDER BY n DESC LIMIT 8`),
    q(`SELECT device AS name, count(DISTINCT (day, visitor))::int AS n FROM visits WHERE day > (now() AT TIME ZONE ${TZ2})::date - 30 GROUP BY 1 ORDER BY n DESC`),
    q(`SELECT v.product_id AS id, COALESCE(p.name, v.product_id) AS name, count(*)::int AS n FROM visits v LEFT JOIN products p ON p.id = v.product_id
       WHERE v.kind='product' AND v.day > (now() AT TIME ZONE ${TZ2})::date - 30 GROUP BY 1, 2 ORDER BY n DESC LIMIT 8`),
    q(`SELECT to_char(at AT TIME ZONE ${TZ2}, 'YYYY-MM-DD') AS date, to_char(at AT TIME ZONE ${TZ2}, 'HH24:MI') AS time, kind, path, product_id, ref, device, visitor
       FROM visits ORDER BY at DESC LIMIT 60`)
  ]);
  return { byDay, totals: totals[0] || { today: 0, week: 0, month: 0, views30: 0, orders30: 0 }, refs, devices, products: prods, recent: pages };
}
var slug = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "produit";
var days = (v2) => [...new Set((Array.isArray(v2) ? v2 : []).map(Number).filter((d2) => Number.isInteger(d2) && d2 >= 0 && d2 <= 6))].sort();
var color = (v2, d2) => /^#[0-9a-f]{6}$/i.test(String(v2)) ? v2 : d2;
async function saveImage(dataUrl) {
  const img = dataUrlImage(dataUrl, 15e5);
  const rows = await q(`INSERT INTO images(mime, data) VALUES ($1, decode($2, 'base64')) RETURNING id::text`, [img.mime, img.b64]);
  return `/api/img?id=${rows[0].id}`;
}
async function catId(name) {
  const rows = await q(`SELECT id FROM categories WHERE name = $1`, [name]);
  if (!rows.length) throw new HttpError(400, "Cat\xE9gorie inconnue");
  return rows[0].id;
}
async function action(req, res) {
  const b2 = await body(req, 55e5);
  const t = String(b2.type || "");
  switch (t) {
    case "product.save": {
      const p = b2.product || {};
      const name = str(p.name, 80, { required: true, label: "Nom" });
      const catNames = [...new Set((Array.isArray(p.cats) && p.cats.length ? p.cats : [p.cat]).slice(0, 10).map((c) => str(c, 60, { label: "Cat\xE9gorie" })).filter(Boolean))];
      if (!catNames.length) throw new HttpError(400, "Choisissez au moins une cat\xE9gorie");
      const catIdList = [];
      for (const c of catNames) catIdList.push(await catId(c));
      const extraCats = catIdList.slice(1);
      const fields = [
        str(p.local, 120, { label: "Sous-titre" }),
        catIdList[0],
        str(p.desc, 1500, { label: "Description" }),
        str(p.ingr, 500, { label: "Ingr\xE9dients" }),
        str(p.allerg, 300, { label: "Allerg\xE8nes" }),
        str(p.keep, 200, { label: "Conservation" }),
        days(p.days),
        ARTS.includes(p.art) ? p.art : "cake",
        color(p.c1, "#e8c98a"),
        color(p.c2, "#9b6430"),
        p.visible !== false,
        p.promo === true,
        p.feat === true
      ];
      const okUrl = (u) => /^\/api\/img\?id=([0-9a-f-]{36}|builtin-[\w-]+)$/.test(u) || /^https:\/\//.test(u);
      const rawPhotos = (Array.isArray(p.photos) ? p.photos : [p.photo]).filter(Boolean).slice(0, 4);
      const photoList = [];
      for (const ph of rawPhotos) {
        const v2 = String(ph);
        if (v2.startsWith("data:")) photoList.push(await saveImage(v2));
        else if (okUrl(v2)) photoList.push(v2);
      }
      const photo = photoList[0] || null;
      const extraPhotos = photoList.slice(1);
      const formats = (Array.isArray(p.formats) ? p.formats : []).slice(0, 12).map((f, i) => ({
        id: UUID.test(String(f.id)) ? f.id : null,
        label: str(f.label, 60, { required: true, label: "Format" }),
        price: money(f.price),
        old: money(f.old, "Prix barr\xE9", true),
        stock: int(f.stock ?? 0, 0, 1e5, "Stock"),
        pos: i
      }));
      if (!formats.length) throw new HttpError(400, "Un produit a au moins un format");
      let id = p.id && !p._new ? String(p.id) : null;
      const list = [];
      if (id) {
        const ex = await q(`SELECT 1 FROM products WHERE id = $1`, [id]);
        if (!ex.length) throw new HttpError(404, "Produit introuvable");
        list.push([`UPDATE products SET name=$2, local=$3, category_id=$4, description=$5, ingredients=$6, allergens=$7, keep=$8, days=$9, art=$10, c1=$11, c2=$12,
          visible=$13, promo=$14, featured=$15, image_url=$16, extra_cats=$17::int[], extra_photos=$18::text[], updated_at=now() WHERE id=$1`, [id, name, ...fields, photo, extraCats, extraPhotos]]);
      } else {
        id = slug(name);
        let n = 1;
        while ((await q(`SELECT 1 FROM products WHERE id = $1`, [id])).length) id = `${slug(name)}-${++n}`;
        list.push([`INSERT INTO products(id, name, local, category_id, description, ingredients, allergens, keep, days, art, c1, c2, visible, promo, featured, image_url, extra_cats, extra_photos, position)
          VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17::int[],$18::text[],(SELECT COALESCE(max(position),0)+1 FROM products))`, [id, name, ...fields, photo, extraCats, extraPhotos]]);
      }
      const keep = formats.filter((f) => f.id).map((f) => f.id);
      list.push([`DELETE FROM formats WHERE product_id = $1 AND NOT (id = ANY($2::uuid[]))`, [id, keep]]);
      for (const f of formats) {
        if (f.id) list.push([`UPDATE formats SET label=$2, price=$3, old_price=$4, stock=$5, position=$6 WHERE id=$1 AND product_id=$7`, [f.id, f.label, f.price, f.old, f.stock, f.pos, id]]);
        else list.push([`INSERT INTO formats(product_id, label, price, old_price, stock, position) VALUES ($1,$2,$3,$4,$5,$6)`, [id, f.label, f.price, f.old, f.stock, f.pos]]);
      }
      await tx(list);
      return ok(res, { id });
    }
    case "product.delete":
      await q(`DELETE FROM products WHERE id = $1`, [str(b2.id, 80, { required: true })]);
      return ok(res);
    case "product.duplicate": {
      const src = str(b2.id, 80, { required: true });
      const rows = await q(`SELECT name FROM products WHERE id = $1`, [src]);
      if (!rows.length) throw new HttpError(404, "Produit introuvable");
      let id = slug(rows[0].name + " copie"), n = 1;
      while ((await q(`SELECT 1 FROM products WHERE id = $1`, [id])).length) id = `${slug(rows[0].name + " copie")}-${++n}`;
      await tx([
        [`INSERT INTO products(id, name, local, category_id, description, ingredients, allergens, keep, days, art, c1, c2, image_url, visible, featured, promo, extra_cats, extra_photos, position)
          SELECT $2, name || ' (copie)', local, category_id, description, ingredients, allergens, keep, days, art, c1, c2, image_url, false, false, promo, extra_cats, extra_photos, position + 1 FROM products WHERE id = $1`, [src, id]],
        [`INSERT INTO formats(product_id, label, price, old_price, stock, position) SELECT $2, label, price, old_price, stock, position FROM formats WHERE product_id = $1`, [src, id]]
      ]);
      return ok(res, { id });
    }
    case "product.days":
      await q(`UPDATE products SET days = $2, updated_at = now() WHERE id = $1`, [str(b2.id, 80, { required: true }), days(b2.days)]);
      return ok(res);
    case "product.promo":
      await q(`UPDATE products SET promo = $2, updated_at = now() WHERE id = $1`, [str(b2.id, 80, { required: true }), b2.promo === true]);
      return ok(res);
    case "product.visible":
      await q(`UPDATE products SET visible = $2, updated_at = now() WHERE id = $1`, [str(b2.id, 80, { required: true }), b2.visible === true]);
      return ok(res);
    case "format.set": {
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Format invalide");
      const col = { price: "price", old: "old_price", stock: "stock" }[b2.field];
      if (!col) throw new HttpError(400, "Champ invalide");
      const v2 = b2.field === "stock" ? int(b2.value || 0, 0, 1e5, "Stock") : money(b2.value, "Prix", b2.field === "old");
      if (b2.field === "price" && v2 === null) throw new HttpError(400, "Prix obligatoire");
      await q(`UPDATE formats SET ${col} = $2 WHERE id = $1`, [b2.id, v2]);
      return ok(res);
    }
    case "category.add": {
      const name = str(b2.name, 40, { required: true, label: "Nom" });
      await q(`INSERT INTO categories(name, position) VALUES ($1, (SELECT COALESCE(max(position),0)+1 FROM categories)) ON CONFLICT (name) DO NOTHING`, [name]);
      return ok(res);
    }
    case "category.rename": {
      const name = str(b2.name, 40, { required: true, label: "Nom" });
      const dup = await q(`SELECT 1 FROM categories WHERE name = $1 AND id <> $2`, [name, int(b2.id, 1, 1e9)]);
      if (dup.length) throw new HttpError(400, "Cette cat\xE9gorie existe d\xE9j\xE0");
      await q(`UPDATE categories SET name = $2 WHERE id = $1`, [b2.id, name]);
      return ok(res);
    }
    case "category.up": {
      const cats = await categories();
      const i = cats.findIndex((c) => c.id === Number(b2.id));
      if (i > 0) {
        const order = cats.map((c) => c.id);
        [order[i - 1], order[i]] = [order[i], order[i - 1]];
        await tx(order.map((id, pos) => [`UPDATE categories SET position = $2 WHERE id = $1`, [id, pos]]));
      }
      return ok(res);
    }
    case "category.delete": {
      const id = int(b2.id, 1, 1e9);
      const used = await q(`SELECT count(*)::int AS n FROM products WHERE category_id = $1`, [id]);
      if (used[0].n) throw new HttpError(400, "Cette cat\xE9gorie est la cat\xE9gorie principale de certains produits : changez-la d'abord");
      await tx([
        [`UPDATE products SET extra_cats = array_remove(extra_cats, $1::int) WHERE $1::int = ANY(extra_cats)`, [id]],
        [`DELETE FROM categories WHERE id = $1`, [id]]
      ]);
      return ok(res);
    }
    case "hours.set": {
      const dow = int(b2.dow, 0, 6, "Jour");
      const from = TIME.test(b2.from) ? b2.from : null, to2 = TIME.test(b2.to) ? b2.to : null;
      await q(
        `INSERT INTO hours(dow, open, open_from, open_to) VALUES ($1, $2, COALESCE($3::time,'10:00'), COALESCE($4::time,'19:00'))
        ON CONFLICT (dow) DO UPDATE SET open = $2, open_from = COALESCE($3::time, hours.open_from), open_to = COALESCE($4::time, hours.open_to)`,
        [dow, b2.open === true, from, to2]
      );
      return ok(res);
    }
    case "exception.add": {
      if (!DATE.test(b2.date)) throw new HttpError(400, "Date invalide");
      await q(
        `INSERT INTO exceptions(day, open, open_from, open_to, note) VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (day) DO UPDATE SET open = $2, open_from = $3, open_to = $4, note = $5`,
        [b2.date, b2.open === true, TIME.test(b2.from) ? b2.from : "10:00", TIME.test(b2.to) ? b2.to : "19:00", str(b2.note, 120, { label: "Message" })]
      );
      return ok(res);
    }
    case "exception.delete":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`DELETE FROM exceptions WHERE id = $1`, [b2.id]);
      return ok(res);
    case "order.status": {
      if (!UUID.test(String(b2.id)) || !STATUSES.includes(b2.status)) throw new HttpError(400, "Statut invalide");
      const rows = await q(`SELECT status, stock_taken FROM orders WHERE id = $1`, [b2.id]);
      if (!rows.length) throw new HttpError(404, "Commande introuvable");
      const list = [[`UPDATE orders SET status = $2 WHERE id = $1`, [b2.id, b2.status]]];
      let msg = "Statut mis \xE0 jour";
      const takes = ["Confirm\xE9e", "Pr\xEAte", "Retir\xE9e"].includes(b2.status);
      if (takes && !rows[0].stock_taken) {
        list.push([`UPDATE formats f SET stock = GREATEST(0, f.stock - l.qty) FROM order_lines l WHERE l.order_id = $1 AND l.format_id = f.id`, [b2.id]]);
        list.push([`UPDATE orders SET stock_taken = true WHERE id = $1`, [b2.id]]);
        msg = "Commande confirm\xE9e, stock mis \xE0 jour";
      } else if (b2.status === "Annul\xE9e" && rows[0].stock_taken) {
        list.push([`UPDATE formats f SET stock = f.stock + l.qty FROM order_lines l WHERE l.order_id = $1 AND l.format_id = f.id`, [b2.id]]);
        list.push([`UPDATE orders SET stock_taken = false WHERE id = $1`, [b2.id]]);
        msg = "Commande annul\xE9e, stock remis";
      }
      await tx(list);
      return ok(res, { msg });
    }
    case "order.delete":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`DELETE FROM orders WHERE id = $1`, [b2.id]);
      return ok(res);
    case "client.delete":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`DELETE FROM clients WHERE id = $1`, [b2.id]);
      return ok(res);
    case "client.consent":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`UPDATE clients SET consent = $2, consent_at = CASE WHEN $2 THEN COALESCE(consent_at, now()) ELSE NULL END WHERE id = $1`, [b2.id, b2.consent === true]);
      return ok(res);
    case "news.add":
      await q(`INSERT INTO news(title, body) VALUES ($1, $2)`, [str(b2.title, 80, { required: true, label: "Titre" }), str(b2.text, 600, { required: true, label: "Message" })]);
      return ok(res);
    case "news.delete":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`DELETE FROM news WHERE id = $1`, [b2.id]);
      return ok(res);
    case "review.publish":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`UPDATE reviews SET status = 'published' WHERE id = $1`, [b2.id]);
      return ok(res);
    case "review.unpublish":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`UPDATE reviews SET status = 'pending' WHERE id = $1`, [b2.id]);
      return ok(res);
    case "review.delete":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`DELETE FROM reviews WHERE id = $1`, [b2.id]);
      return ok(res);
    case "review.react":
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      await q(`UPDATE reviews SET reaction = $2 WHERE id = $1`, [b2.id, EMOJIS.includes(b2.emoji) ? b2.emoji : null]);
      return ok(res);
    case "review.reply": {
      if (!UUID.test(String(b2.id))) throw new HttpError(400, "Identifiant invalide");
      const text = str(b2.text, 600, { label: "R\xE9ponse" });
      await q(`UPDATE reviews SET reply = NULLIF($2, ''), replied_at = CASE WHEN $2 = '' THEN NULL ELSE now() END WHERE id = $1`, [b2.id, text]);
      return ok(res);
    }
    case "campaign.log":
      await q(
        `INSERT INTO campaigns(title, message, segment, recipients) VALUES ($1, $2, $3, $4)`,
        [str(b2.title, 80, { label: "Titre" }) || "Campagne", str(b2.message, 1e3, { required: true, label: "Message" }), str(b2.segment, 20), int(b2.recipients || 0, 0, 1e5)]
      );
      return ok(res);
    case "settings.save": {
      const wa2 = normPhone(b2.wa);
      if (wa2.length < 8 || wa2.length > 15) throw new HttpError(400, "Num\xE9ro WhatsApp invalide (ex. 33612345678 ou 06 12 34 56 78)");
      const value = { name: str(b2.name, 60, { required: true, label: "Nom" }), tagline: str(b2.tagline, 80, { label: "Slogan" }), address: str(b2.addr, 160, { label: "Adresse" }), whatsapp: wa2 };
      await q(`INSERT INTO settings(key, value, updated_at) VALUES ('shop', $1::jsonb, now()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = now()`, [JSON.stringify(value)]);
      return ok(res);
    }
    case "password.change": {
      const rows = await q(`SELECT value FROM settings WHERE key = 'admin'`);
      const cur = String(b2.current || "").replace(/\s/g, "");
      if (!verifyPassword(cur, rows[0]?.value?.password) && !verifyPassword(cur.toUpperCase(), rows[0]?.value?.password)) throw new HttpError(400, "Code actuel incorrect");
      const next = String(b2.next || "");
      if (next.length < 8) throw new HttpError(400, "Le nouveau code doit faire au moins 8 caract\xE8res");
      await q(`UPDATE settings SET value = $1::jsonb, updated_at = now() WHERE key = 'admin'`, [JSON.stringify({ password: hashPassword(next), must_change: false })]);
      return ok(res);
    }
    case "category.icon": {
      const id = int(b2.id, 1, 1e9);
      let icon = null;
      if (b2.image) icon = await saveImage(String(b2.image));
      await q(`UPDATE categories SET icon_url = $2 WHERE id = $1`, [id, icon]);
      return ok(res);
    }
    case "visits.delete": {
      const mode = String(b2.mode || "");
      const ts = (v2, label) => {
        const s2 = String(v2 || "");
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s2)) throw new HttpError(400, `${label} invalide`);
        return s2;
      };
      let rows;
      if (mode === "all") rows = await q(`WITH d AS (DELETE FROM visits RETURNING 1) SELECT count(*)::int AS n FROM d`);
      else if (mode === "visitor") {
        const day = String(b2.day || "");
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new HttpError(400, "Jour invalide");
        rows = await q(`WITH d AS (DELETE FROM visits WHERE visitor = $1 AND day = $2::date RETURNING 1) SELECT count(*)::int AS n FROM d`, [str(b2.visitor, 80, { required: true }), day]);
      } else if (mode === "range") {
        const from = ts(b2.from, "D\xE9but"), to = ts(b2.to, "Fin");
        if (to <= from) throw new HttpError(400, "La fin doit \xEAtre apr\xE8s le d\xE9but");
        rows = await q(`WITH d AS (DELETE FROM visits WHERE at >= ($1::timestamp AT TIME ZONE ${TZ2}) AND at < ($2::timestamp AT TIME ZONE ${TZ2}) RETURNING 1) SELECT count(*)::int AS n FROM d`, [from, to]);
      } else if (mode === "before") {
        const to = ts(b2.to, "Date");
        rows = await q(`WITH d AS (DELETE FROM visits WHERE at < ($1::timestamp AT TIME ZONE ${TZ2}) RETURNING 1) SELECT count(*)::int AS n FROM d`, [to]);
      } else throw new HttpError(400, "Choix invalide");
      const n = rows[0]?.n || 0;
      return ok(res, { msg: `${n} visite${n > 1 ? "s" : ""} supprim\xE9e${n > 1 ? "s" : ""}` });
    }
    case "visits.purge":
      await q(`DELETE FROM visits WHERE day < (now() AT TIME ZONE ${TZ2})::date - 395`);
      return ok(res);
    default:
      throw new HttpError(400, "Action inconnue");
  }
}

// api/visit.js
import crypto4 from "node:crypto";
var BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|headless|lighthouse/i;
var visit_default = handler(["POST"], async (req, res) => {
  const ua = String(req.headers["user-agent"] || "");
  if (BOT.test(ua)) return send(res, 204, {});
  const b2 = await body(req, 2e3);
  const kind = ["page", "product", "order"].includes(b2.kind) ? b2.kind : "page";
  const path = String(b2.path || "/").slice(0, 120);
  const productId = b2.pid ? String(b2.pid).slice(0, 80) : null;
  let ref = "";
  try {
    if (b2.ref) {
      const h2 = new URL(String(b2.ref)).hostname.replace(/^www\./, "");
      ref = h2 === req.headers.host ? "" : h2.slice(0, 80);
    }
  } catch {
  }
  const device = /iPad|Tablet/i.test(ua) ? "Tablette" : /Mobi|Android|iPhone/i.test(ua) ? "T\xE9l\xE9phone" : "Ordinateur";
  const day = parisNow().date;
  const secret = process.env.VISIT_SECRET || process.env.DATABASE_URL || "ms";
  const visitor = crypto4.createHash("sha256").update(`${day}|${clientIp(req)}|${ua}|${secret}`).digest("hex").slice(0, 20);
  await q(
    `INSERT INTO visits(day, visitor, kind, path, product_id, ref, device) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [day, visitor, kind, path, productId, ref, device]
  );
  send(res, 204, {});
});

// netlify/functions/api.mjs
var ROUTES = { state: state_default, orders: orders_default, reviews: reviews_default, consent: consent_default, img: img_default, p: p_default, admin: admin_default, visit: visit_default };
var api_default = async (request, context) => {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/\.netlify\/functions\/api/, "") || "/";
  let name = path.replace(/^\/api\/?/, "").replace(/^\//, "").split("/")[0];
  const pm = /^\/p\/([^/]+)/.exec(path);
  if (pm) {
    name = "p";
    url.searchParams.set("id", decodeURIComponent(pm[1]));
  }
  const fn = ROUTES[name];
  if (!fn) return new Response(JSON.stringify({ error: "Introuvable" }), { status: 404, headers: { "Content-Type": "application/json" } });
  const headers = {};
  request.headers.forEach((v2, k) => {
    headers[k] = v2;
  });
  headers.host = headers["x-forwarded-host"] || url.host;
  if (!headers["x-forwarded-proto"]) headers["x-forwarded-proto"] = url.protocol.replace(":", "");
  if (!headers["x-forwarded-for"] && context?.ip) headers["x-forwarded-for"] = context.ip;
  let body2;
  if (!["GET", "HEAD"].includes(request.method)) {
    const text = await request.text();
    try {
      body2 = text ? JSON.parse(text) : {};
    } catch {
      body2 = {};
    }
  }
  const req = { method: request.method, url: url.pathname + url.search, headers, body: body2, socket: { remoteAddress: context?.ip || "" } };
  const out = { status: 200, headers: new Headers(), chunks: [], done: false };
  const res = {
    get statusCode() {
      return out.status;
    },
    set statusCode(v2) {
      out.status = v2;
    },
    get headersSent() {
      return out.done;
    },
    setHeader(k, v2) {
      if (String(k).toLowerCase() === "set-cookie") out.headers.append(k, String(v2));
      else out.headers.set(k, String(v2));
    },
    getHeader(k) {
      return out.headers.get(k);
    },
    end(chunk) {
      if (chunk !== void 0 && chunk !== null) out.chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      out.done = true;
    }
  };
  await fn(req, res);
  const buf = Buffer.concat(out.chunks);
  return new Response(out.status === 204 || out.status === 304 ? null : buf, { status: out.status, headers: out.headers });
};
var config = { path: ["/api/*", "/p/*"] };
export {
  config,
  api_default as default
};
/*! Bundled license information:

@neondatabase/serverless/index.mjs:
  (*! Bundled license information:
  
  ieee754/index.js:
    (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  
  buffer/index.js:
    (*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     *)
  *)
*/
