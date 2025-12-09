import { d as g, e as vt, f as be } from "@nf-internal/chunk-EQDQRRRY";
var xe = g((Un, Fe) => { Fe.exports = function () { return typeof Promise == "function" && Promise.prototype && Promise.prototype.then; }; });
var M = g(q => { var ce, zt = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706]; q.getSymbolSize = function (e) { if (!e)
    throw new Error('"version" cannot be null or undefined'); if (e < 1 || e > 40)
    throw new Error('"version" should be in range from 1 to 40'); return e * 4 + 17; }; q.getSymbolTotalCodewords = function (e) { return zt[e]; }; q.getBCHDigit = function (n) { let e = 0; for (; n !== 0;)
    e++, n >>>= 1; return e; }; q.setToSJISFunction = function (e) { if (typeof e != "function")
    throw new Error('"toSJISFunc" is not a valid function.'); ce = e; }; q.isKanjiModeEnabled = function () { return typeof ce < "u"; }; q.toSJIS = function (e) { return ce(e); }; });
var G = g(w => { w.L = { bit: 1 }; w.M = { bit: 0 }; w.Q = { bit: 3 }; w.H = { bit: 2 }; function Ht(n) { if (typeof n != "string")
    throw new Error("Param is not a string"); switch (n.toLowerCase()) {
    case "l":
    case "low": return w.L;
    case "m":
    case "medium": return w.M;
    case "q":
    case "quartile": return w.Q;
    case "h":
    case "high": return w.H;
    default: throw new Error("Unknown EC Level: " + n);
} } w.isValid = function (e) { return e && typeof e.bit < "u" && e.bit >= 0 && e.bit < 4; }; w.from = function (e, t) { if (w.isValid(e))
    return e; try {
    return Ht(e);
}
catch {
    return t;
} }; });
var ke = g((Hn, _e) => { function De() { this.buffer = [], this.length = 0; } De.prototype = { get: function (n) { let e = Math.floor(n / 8); return (this.buffer[e] >>> 7 - n % 8 & 1) === 1; }, put: function (n, e) { for (let t = 0; t < e; t++)
        this.putBit((n >>> e - t - 1 & 1) === 1); }, getLengthInBits: function () { return this.length; }, putBit: function (n) { let e = Math.floor(this.length / 8); this.buffer.length <= e && this.buffer.push(0), n && (this.buffer[e] |= 128 >>> this.length % 8), this.length++; } }; _e.exports = De; });
var ve = g((Vn, Ue) => { function v(n) { if (!n || n < 1)
    throw new Error("BitMatrix size must be defined and greater than 0"); this.size = n, this.data = new Uint8Array(n * n), this.reservedBit = new Uint8Array(n * n); } v.prototype.set = function (n, e, t, r) { let o = n * this.size + e; this.data[o] = t, r && (this.reservedBit[o] = !0); }; v.prototype.get = function (n, e) { return this.data[n * this.size + e]; }; v.prototype.xor = function (n, e, t) { this.data[n * this.size + e] ^= t; }; v.prototype.isReserved = function (n, e) { return this.reservedBit[n * this.size + e]; }; Ue.exports = v; });
var ze = g(j => { var Vt = M().getSymbolSize; j.getRowColCoords = function (e) { if (e === 1)
    return []; let t = Math.floor(e / 7) + 2, r = Vt(e), o = r === 145 ? 26 : Math.ceil((r - 13) / (2 * t - 2)) * 2, i = [r - 7]; for (let s = 1; s < t - 1; s++)
    i[s] = i[s - 1] - o; return i.push(6), i.reverse(); }; j.getPositions = function (e) { let t = [], r = j.getRowColCoords(e), o = r.length; for (let i = 0; i < o; i++)
    for (let s = 0; s < o; s++)
        i === 0 && s === 0 || i === 0 && s === o - 1 || i === o - 1 && s === 0 || t.push([r[i], r[s]]); return t; }; });
var Oe = g(Ve => { var Ot = M().getSymbolSize, He = 7; Ve.getPositions = function (e) { let t = Ot(e); return [[0, 0], [t - He, 0], [0, t - He]]; }; });
var Ke = g(h => { h.Patterns = { PATTERN000: 0, PATTERN001: 1, PATTERN010: 2, PATTERN011: 3, PATTERN100: 4, PATTERN101: 5, PATTERN110: 6, PATTERN111: 7 }; var L = { N1: 3, N2: 3, N3: 40, N4: 10 }; h.isValid = function (e) { return e != null && e !== "" && !isNaN(e) && e >= 0 && e <= 7; }; h.from = function (e) { return h.isValid(e) ? parseInt(e, 10) : void 0; }; h.getPenaltyN1 = function (e) { let t = e.size, r = 0, o = 0, i = 0, s = null, c = null; for (let a = 0; a < t; a++) {
    o = i = 0, s = c = null;
    for (let u = 0; u < t; u++) {
        let l = e.get(a, u);
        l === s ? o++ : (o >= 5 && (r += L.N1 + (o - 5)), s = l, o = 1), l = e.get(u, a), l === c ? i++ : (i >= 5 && (r += L.N1 + (i - 5)), c = l, i = 1);
    }
    o >= 5 && (r += L.N1 + (o - 5)), i >= 5 && (r += L.N1 + (i - 5));
} return r; }; h.getPenaltyN2 = function (e) { let t = e.size, r = 0; for (let o = 0; o < t - 1; o++)
    for (let i = 0; i < t - 1; i++) {
        let s = e.get(o, i) + e.get(o, i + 1) + e.get(o + 1, i) + e.get(o + 1, i + 1);
        (s === 4 || s === 0) && r++;
    } return r * L.N2; }; h.getPenaltyN3 = function (e) { let t = e.size, r = 0, o = 0, i = 0; for (let s = 0; s < t; s++) {
    o = i = 0;
    for (let c = 0; c < t; c++)
        o = o << 1 & 2047 | e.get(s, c), c >= 10 && (o === 1488 || o === 93) && r++, i = i << 1 & 2047 | e.get(c, s), c >= 10 && (i === 1488 || i === 93) && r++;
} return r * L.N3; }; h.getPenaltyN4 = function (e) { let t = 0, r = e.data.length; for (let i = 0; i < r; i++)
    t += e.data[i]; return Math.abs(Math.ceil(t * 100 / r / 5) - 10) * L.N4; }; function Kt(n, e, t) { switch (n) {
    case h.Patterns.PATTERN000: return (e + t) % 2 === 0;
    case h.Patterns.PATTERN001: return e % 2 === 0;
    case h.Patterns.PATTERN010: return t % 3 === 0;
    case h.Patterns.PATTERN011: return (e + t) % 3 === 0;
    case h.Patterns.PATTERN100: return (Math.floor(e / 2) + Math.floor(t / 3)) % 2 === 0;
    case h.Patterns.PATTERN101: return e * t % 2 + e * t % 3 === 0;
    case h.Patterns.PATTERN110: return (e * t % 2 + e * t % 3) % 2 === 0;
    case h.Patterns.PATTERN111: return (e * t % 3 + (e + t) % 2) % 2 === 0;
    default: throw new Error("bad maskPattern:" + n);
} } h.applyMask = function (e, t) { let r = t.size; for (let o = 0; o < r; o++)
    for (let i = 0; i < r; i++)
        t.isReserved(i, o) || t.xor(i, o, Kt(e, i, o)); }; h.getBestMask = function (e, t) { let r = Object.keys(h.Patterns).length, o = 0, i = 1 / 0; for (let s = 0; s < r; s++) {
    t(s), h.applyMask(s, e);
    let c = h.getPenaltyN1(e) + h.getPenaltyN2(e) + h.getPenaltyN3(e) + h.getPenaltyN4(e);
    h.applyMask(s, e), c < i && (i = c, o = s);
} return o; }; });
var ue = g(ae => { var T = G(), W = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81], Q = [7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590, 1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430]; ae.getBlocksCount = function (e, t) { switch (t) {
    case T.L: return W[(e - 1) * 4 + 0];
    case T.M: return W[(e - 1) * 4 + 1];
    case T.Q: return W[(e - 1) * 4 + 2];
    case T.H: return W[(e - 1) * 4 + 3];
    default: return;
} }; ae.getTotalCodewordsCount = function (e, t) { switch (t) {
    case T.L: return Q[(e - 1) * 4 + 0];
    case T.M: return Q[(e - 1) * 4 + 1];
    case T.Q: return Q[(e - 1) * 4 + 2];
    case T.H: return Q[(e - 1) * 4 + 3];
    default: return;
} }; });
var Je = g($ => { var z = new Uint8Array(512), Z = new Uint8Array(256); (function () { let e = 1; for (let t = 0; t < 255; t++)
    z[t] = e, Z[e] = t, e <<= 1, e & 256 && (e ^= 285); for (let t = 255; t < 512; t++)
    z[t] = z[t - 255]; })(); $.log = function (e) { if (e < 1)
    throw new Error("log(" + e + ")"); return Z[e]; }; $.exp = function (e) { return z[e]; }; $.mul = function (e, t) { return e === 0 || t === 0 ? 0 : z[Z[e] + Z[t]]; }; });
var Ye = g(H => { var le = Je(); H.mul = function (e, t) { let r = new Uint8Array(e.length + t.length - 1); for (let o = 0; o < e.length; o++)
    for (let i = 0; i < t.length; i++)
        r[o + i] ^= le.mul(e[o], t[i]); return r; }; H.mod = function (e, t) { let r = new Uint8Array(e); for (; r.length - t.length >= 0;) {
    let o = r[0];
    for (let s = 0; s < t.length; s++)
        r[s] ^= le.mul(t[s], o);
    let i = 0;
    for (; i < r.length && r[i] === 0;)
        i++;
    r = r.slice(i);
} return r; }; H.generateECPolynomial = function (e) { let t = new Uint8Array([1]); for (let r = 0; r < e; r++)
    t = H.mul(t, new Uint8Array([1, le.exp(r)])); return t; }; });
var We = g((Wn, je) => { var Ge = Ye(); function fe(n) { this.genPoly = void 0, this.degree = n, this.degree && this.initialize(this.degree); } fe.prototype.initialize = function (e) { this.degree = e, this.genPoly = Ge.generateECPolynomial(this.degree); }; fe.prototype.encode = function (e) { if (!this.genPoly)
    throw new Error("Encoder not initialized"); let t = new Uint8Array(e.length + this.degree); t.set(e); let r = Ge.mod(t, this.genPoly), o = this.degree - r.length; if (o > 0) {
    let i = new Uint8Array(this.degree);
    return i.set(r, o), i;
} return r; }; je.exports = fe; });
var de = g(Qe => { Qe.isValid = function (e) { return !isNaN(e) && e >= 1 && e <= 40; }; });
var ge = g(B => {
    var Ze = "[0-9]+", Jt = "[A-Z $%*+\\-./:]+", V = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    V = V.replace(/u/g, "\\u");
    var Yt = "(?:(?![A-Z0-9 $%*+\\-./:]|" + V + `)(?:.|[\r
]))+`;
    B.KANJI = new RegExp(V, "g");
    B.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    B.BYTE = new RegExp(Yt, "g");
    B.NUMERIC = new RegExp(Ze, "g");
    B.ALPHANUMERIC = new RegExp(Jt, "g");
    var Gt = new RegExp("^" + V + "$"), jt = new RegExp("^" + Ze + "$"), Wt = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    B.testKanji = function (e) { return Gt.test(e); };
    B.testNumeric = function (e) { return jt.test(e); };
    B.testAlphanumeric = function (e) { return Wt.test(e); };
});
var N = g(p => { var Qt = de(), he = ge(); p.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }; p.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }; p.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }; p.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }; p.MIXED = { bit: -1 }; p.getCharCountIndicator = function (e, t) { if (!e.ccBits)
    throw new Error("Invalid mode: " + e); if (!Qt.isValid(t))
    throw new Error("Invalid version: " + t); return t >= 1 && t < 10 ? e.ccBits[0] : t < 27 ? e.ccBits[1] : e.ccBits[2]; }; p.getBestModeForData = function (e) { return he.testNumeric(e) ? p.NUMERIC : he.testAlphanumeric(e) ? p.ALPHANUMERIC : he.testKanji(e) ? p.KANJI : p.BYTE; }; p.toString = function (e) { if (e && e.id)
    return e.id; throw new Error("Invalid mode"); }; p.isValid = function (e) { return e && e.bit && e.ccBits; }; function Zt(n) { if (typeof n != "string")
    throw new Error("Param is not a string"); switch (n.toLowerCase()) {
    case "numeric": return p.NUMERIC;
    case "alphanumeric": return p.ALPHANUMERIC;
    case "kanji": return p.KANJI;
    case "byte": return p.BYTE;
    default: throw new Error("Unknown mode: " + n);
} } p.from = function (e, t) { if (p.isValid(e))
    return e; try {
    return Zt(e);
}
catch {
    return t;
} }; });
var nt = g(P => { var X = M(), $t = ue(), $e = G(), R = N(), me = de(), et = 7973, Xe = X.getBCHDigit(et); function Xt(n, e, t) { for (let r = 1; r <= 40; r++)
    if (e <= P.getCapacity(r, t, n))
        return r; } function tt(n, e) { return R.getCharCountIndicator(n, e) + 4; } function en(n, e) { let t = 0; return n.forEach(function (r) { let o = tt(r.mode, e); t += o + r.getBitsLength(); }), t; } function tn(n, e) { for (let t = 1; t <= 40; t++)
    if (en(n, t) <= P.getCapacity(t, e, R.MIXED))
        return t; } P.from = function (e, t) { return me.isValid(e) ? parseInt(e, 10) : t; }; P.getCapacity = function (e, t, r) { if (!me.isValid(e))
    throw new Error("Invalid QR Code version"); typeof r > "u" && (r = R.BYTE); let o = X.getSymbolTotalCodewords(e), i = $t.getTotalCodewordsCount(e, t), s = (o - i) * 8; if (r === R.MIXED)
    return s; let c = s - tt(r, e); switch (r) {
    case R.NUMERIC: return Math.floor(c / 10 * 3);
    case R.ALPHANUMERIC: return Math.floor(c / 11 * 2);
    case R.KANJI: return Math.floor(c / 13);
    case R.BYTE:
    default: return Math.floor(c / 8);
} }; P.getBestVersionForData = function (e, t) { let r, o = $e.from(t, $e.M); if (Array.isArray(e)) {
    if (e.length > 1)
        return tn(e, o);
    if (e.length === 0)
        return 1;
    r = e[0];
}
else
    r = e; return Xt(r.mode, r.getLength(), o); }; P.getEncodedBits = function (e) { if (!me.isValid(e) || e < 7)
    throw new Error("Invalid QR Code version"); let t = e << 12; for (; X.getBCHDigit(t) - Xe >= 0;)
    t ^= et << X.getBCHDigit(t) - Xe; return e << 12 | t; }; });
var st = g(it => { var Ce = M(), ot = 1335, nn = 21522, rt = Ce.getBCHDigit(ot); it.getEncodedBits = function (e, t) { let r = e.bit << 3 | t, o = r << 10; for (; Ce.getBCHDigit(o) - rt >= 0;)
    o ^= ot << Ce.getBCHDigit(o) - rt; return (r << 10 | o) ^ nn; }; });
var at = g((tr, ct) => { var rn = N(); function x(n) { this.mode = rn.NUMERIC, this.data = n.toString(); } x.getBitsLength = function (e) { return 10 * Math.floor(e / 3) + (e % 3 ? e % 3 * 3 + 1 : 0); }; x.prototype.getLength = function () { return this.data.length; }; x.prototype.getBitsLength = function () { return x.getBitsLength(this.data.length); }; x.prototype.write = function (e) { let t, r, o; for (t = 0; t + 3 <= this.data.length; t += 3)
    r = this.data.substr(t, 3), o = parseInt(r, 10), e.put(o, 10); let i = this.data.length - t; i > 0 && (r = this.data.substr(t), o = parseInt(r, 10), e.put(o, i * 3 + 1)); }; ct.exports = x; });
var lt = g((nr, ut) => { var on = N(), pe = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "$", "%", "*", "+", "-", ".", "/", ":"]; function D(n) { this.mode = on.ALPHANUMERIC, this.data = n; } D.getBitsLength = function (e) { return 11 * Math.floor(e / 2) + 6 * (e % 2); }; D.prototype.getLength = function () { return this.data.length; }; D.prototype.getBitsLength = function () { return D.getBitsLength(this.data.length); }; D.prototype.write = function (e) { let t; for (t = 0; t + 2 <= this.data.length; t += 2) {
    let r = pe.indexOf(this.data[t]) * 45;
    r += pe.indexOf(this.data[t + 1]), e.put(r, 11);
} this.data.length % 2 && e.put(pe.indexOf(this.data[t]), 6); }; ut.exports = D; });
var dt = g((rr, ft) => { var sn = N(); function _(n) { this.mode = sn.BYTE, typeof n == "string" ? this.data = new TextEncoder().encode(n) : this.data = new Uint8Array(n); } _.getBitsLength = function (e) { return e * 8; }; _.prototype.getLength = function () { return this.data.length; }; _.prototype.getBitsLength = function () { return _.getBitsLength(this.data.length); }; _.prototype.write = function (n) { for (let e = 0, t = this.data.length; e < t; e++)
    n.put(this.data[e], 8); }; ft.exports = _; });
var ht = g((or, gt) => {
    var cn = N(), an = M();
    function k(n) { this.mode = cn.KANJI, this.data = n; }
    k.getBitsLength = function (e) { return e * 13; };
    k.prototype.getLength = function () { return this.data.length; };
    k.prototype.getBitsLength = function () { return k.getBitsLength(this.data.length); };
    k.prototype.write = function (n) {
        let e;
        for (e = 0; e < this.data.length; e++) {
            let t = an.toSJIS(this.data[e]);
            if (t >= 33088 && t <= 40956)
                t -= 33088;
            else if (t >= 57408 && t <= 60351)
                t -= 49472;
            else
                throw new Error("Invalid SJIS character: " + this.data[e] + `
Make sure your charset is UTF-8`);
            t = (t >>> 8 & 255) * 192 + (t & 255), n.put(t, 13);
        }
    };
    gt.exports = k;
});
var mt = g((ir, we) => {
    "use strict";
    var O = { single_source_shortest_paths: function (n, e, t) { var r = {}, o = {}; o[e] = 0; var i = O.PriorityQueue.make(); i.push(e, 0); for (var s, c, a, u, l, C, d, E, A; !i.empty();) {
            s = i.pop(), c = s.value, u = s.cost, l = n[c] || {};
            for (a in l)
                l.hasOwnProperty(a) && (C = l[a], d = u + C, E = o[a], A = typeof o[a] > "u", (A || E > d) && (o[a] = d, i.push(a, d), r[a] = c));
        } if (typeof t < "u" && typeof o[t] > "u") {
            var S = ["Could not find a path from ", e, " to ", t, "."].join("");
            throw new Error(S);
        } return r; }, extract_shortest_path_from_predecessor_list: function (n, e) { for (var t = [], r = e, o; r;)
            t.push(r), o = n[r], r = n[r]; return t.reverse(), t; }, find_path: function (n, e, t) { var r = O.single_source_shortest_paths(n, e, t); return O.extract_shortest_path_from_predecessor_list(r, t); }, PriorityQueue: { make: function (n) { var e = O.PriorityQueue, t = {}, r; n = n || {}; for (r in e)
                e.hasOwnProperty(r) && (t[r] = e[r]); return t.queue = [], t.sorter = n.sorter || e.default_sorter, t; }, default_sorter: function (n, e) { return n.cost - e.cost; }, push: function (n, e) { var t = { value: n, cost: e }; this.queue.push(t), this.queue.sort(this.sorter); }, pop: function () { return this.queue.shift(); }, empty: function () { return this.queue.length === 0; } } };
    typeof we < "u" && (we.exports = O);
});
var At = g(U => {
    var f = N(), wt = at(), Et = lt(), yt = dt(), It = ht(), K = ge(), ee = M(), un = mt();
    function Ct(n) { return unescape(encodeURIComponent(n)).length; }
    function J(n, e, t) { let r = [], o; for (; (o = n.exec(t)) !== null;)
        r.push({ data: o[0], index: o.index, mode: e, length: o[0].length }); return r; }
    function Bt(n) { let e = J(K.NUMERIC, f.NUMERIC, n), t = J(K.ALPHANUMERIC, f.ALPHANUMERIC, n), r, o; return ee.isKanjiModeEnabled() ? (r = J(K.BYTE, f.BYTE, n), o = J(K.KANJI, f.KANJI, n)) : (r = J(K.BYTE_KANJI, f.BYTE, n), o = []), e.concat(t, r, o).sort(function (s, c) { return s.index - c.index; }).map(function (s) { return { data: s.data, mode: s.mode, length: s.length }; }); }
    function Ee(n, e) { switch (e) {
        case f.NUMERIC: return wt.getBitsLength(n);
        case f.ALPHANUMERIC: return Et.getBitsLength(n);
        case f.KANJI: return It.getBitsLength(n);
        case f.BYTE: return yt.getBitsLength(n);
    } }
    function ln(n) { return n.reduce(function (e, t) { let r = e.length - 1 >= 0 ? e[e.length - 1] : null; return r && r.mode === t.mode ? (e[e.length - 1].data += t.data, e) : (e.push(t), e); }, []); }
    function fn(n) { let e = []; for (let t = 0; t < n.length; t++) {
        let r = n[t];
        switch (r.mode) {
            case f.NUMERIC:
                e.push([r, { data: r.data, mode: f.ALPHANUMERIC, length: r.length }, { data: r.data, mode: f.BYTE, length: r.length }]);
                break;
            case f.ALPHANUMERIC:
                e.push([r, { data: r.data, mode: f.BYTE, length: r.length }]);
                break;
            case f.KANJI:
                e.push([r, { data: r.data, mode: f.BYTE, length: Ct(r.data) }]);
                break;
            case f.BYTE: e.push([{ data: r.data, mode: f.BYTE, length: Ct(r.data) }]);
        }
    } return e; }
    function dn(n, e) { let t = {}, r = { start: {} }, o = ["start"]; for (let i = 0; i < n.length; i++) {
        let s = n[i], c = [];
        for (let a = 0; a < s.length; a++) {
            let u = s[a], l = "" + i + a;
            c.push(l), t[l] = { node: u, lastCount: 0 }, r[l] = {};
            for (let C = 0; C < o.length; C++) {
                let d = o[C];
                t[d] && t[d].node.mode === u.mode ? (r[d][l] = Ee(t[d].lastCount + u.length, u.mode) - Ee(t[d].lastCount, u.mode), t[d].lastCount += u.length) : (t[d] && (t[d].lastCount = u.length), r[d][l] = Ee(u.length, u.mode) + 4 + f.getCharCountIndicator(u.mode, e));
            }
        }
        o = c;
    } for (let i = 0; i < o.length; i++)
        r[o[i]].end = 0; return { map: r, table: t }; }
    function pt(n, e) {
        let t, r = f.getBestModeForData(n);
        if (t = f.from(e, r), t !== f.BYTE && t.bit < r.bit)
            throw new Error('"' + n + '" cannot be encoded with mode ' + f.toString(t) + `.
 Suggested mode is: ` + f.toString(r));
        switch (t === f.KANJI && !ee.isKanjiModeEnabled() && (t = f.BYTE), t) {
            case f.NUMERIC: return new wt(n);
            case f.ALPHANUMERIC: return new Et(n);
            case f.KANJI: return new It(n);
            case f.BYTE: return new yt(n);
        }
    }
    U.fromArray = function (e) { return e.reduce(function (t, r) { return typeof r == "string" ? t.push(pt(r, null)) : r.data && t.push(pt(r.data, r.mode)), t; }, []); };
    U.fromString = function (e, t) { let r = Bt(e, ee.isKanjiModeEnabled()), o = fn(r), i = dn(o, t), s = un.find_path(i.map, "start", "end"), c = []; for (let a = 1; a < s.length - 1; a++)
        c.push(i.table[s[a]].node); return U.fromArray(ln(c)); };
    U.rawSplit = function (e) { return U.fromArray(Bt(e, ee.isKanjiModeEnabled())); };
});
var Mt = g(St => {
    var ne = M(), ye = G(), gn = ke(), hn = ve(), mn = ze(), Cn = Oe(), Ae = Ke(), Se = ue(), pn = We(), te = nt(), wn = st(), En = N(), Ie = At();
    function yn(n, e) { let t = n.size, r = Cn.getPositions(e); for (let o = 0; o < r.length; o++) {
        let i = r[o][0], s = r[o][1];
        for (let c = -1; c <= 7; c++)
            if (!(i + c <= -1 || t <= i + c))
                for (let a = -1; a <= 7; a++)
                    s + a <= -1 || t <= s + a || (c >= 0 && c <= 6 && (a === 0 || a === 6) || a >= 0 && a <= 6 && (c === 0 || c === 6) || c >= 2 && c <= 4 && a >= 2 && a <= 4 ? n.set(i + c, s + a, !0, !0) : n.set(i + c, s + a, !1, !0));
    } }
    function In(n) { let e = n.size; for (let t = 8; t < e - 8; t++) {
        let r = t % 2 === 0;
        n.set(t, 6, r, !0), n.set(6, t, r, !0);
    } }
    function Bn(n, e) { let t = mn.getPositions(e); for (let r = 0; r < t.length; r++) {
        let o = t[r][0], i = t[r][1];
        for (let s = -2; s <= 2; s++)
            for (let c = -2; c <= 2; c++)
                s === -2 || s === 2 || c === -2 || c === 2 || s === 0 && c === 0 ? n.set(o + s, i + c, !0, !0) : n.set(o + s, i + c, !1, !0);
    } }
    function An(n, e) { let t = n.size, r = te.getEncodedBits(e), o, i, s; for (let c = 0; c < 18; c++)
        o = Math.floor(c / 3), i = c % 3 + t - 8 - 3, s = (r >> c & 1) === 1, n.set(o, i, s, !0), n.set(i, o, s, !0); }
    function Be(n, e, t) { let r = n.size, o = wn.getEncodedBits(e, t), i, s; for (i = 0; i < 15; i++)
        s = (o >> i & 1) === 1, i < 6 ? n.set(i, 8, s, !0) : i < 8 ? n.set(i + 1, 8, s, !0) : n.set(r - 15 + i, 8, s, !0), i < 8 ? n.set(8, r - i - 1, s, !0) : i < 9 ? n.set(8, 15 - i - 1 + 1, s, !0) : n.set(8, 15 - i - 1, s, !0); n.set(r - 8, 8, 1, !0); }
    function Sn(n, e) { let t = n.size, r = -1, o = t - 1, i = 7, s = 0; for (let c = t - 1; c > 0; c -= 2)
        for (c === 6 && c--;;) {
            for (let a = 0; a < 2; a++)
                if (!n.isReserved(o, c - a)) {
                    let u = !1;
                    s < e.length && (u = (e[s] >>> i & 1) === 1), n.set(o, c - a, u), i--, i === -1 && (s++, i = 7);
                }
            if (o += r, o < 0 || t <= o) {
                o -= r, r = -r;
                break;
            }
        } }
    function Mn(n, e, t) { let r = new gn; t.forEach(function (a) { r.put(a.mode.bit, 4), r.put(a.getLength(), En.getCharCountIndicator(a.mode, n)), a.write(r); }); let o = ne.getSymbolTotalCodewords(n), i = Se.getTotalCodewordsCount(n, e), s = (o - i) * 8; for (r.getLengthInBits() + 4 <= s && r.put(0, 4); r.getLengthInBits() % 8 !== 0;)
        r.putBit(0); let c = (s - r.getLengthInBits()) / 8; for (let a = 0; a < c; a++)
        r.put(a % 2 ? 17 : 236, 8); return Tn(r, n, e); }
    function Tn(n, e, t) { let r = ne.getSymbolTotalCodewords(e), o = Se.getTotalCodewordsCount(e, t), i = r - o, s = Se.getBlocksCount(e, t), c = r % s, a = s - c, u = Math.floor(r / s), l = Math.floor(i / s), C = l + 1, d = u - l, E = new pn(d), A = 0, S = new Array(s), Le = new Array(s), oe = 0, Ut = new Uint8Array(n.buffer); for (let F = 0; F < s; F++) {
        let se = F < a ? l : C;
        S[F] = Ut.slice(A, A + se), Le[F] = E.encode(S[F]), A += se, oe = Math.max(oe, se);
    } let ie = new Uint8Array(r), Pe = 0, y, I; for (y = 0; y < oe; y++)
        for (I = 0; I < s; I++)
            y < S[I].length && (ie[Pe++] = S[I][y]); for (y = 0; y < d; y++)
        for (I = 0; I < s; I++)
            ie[Pe++] = Le[I][y]; return ie; }
    function Nn(n, e, t, r) {
        let o;
        if (Array.isArray(n))
            o = Ie.fromArray(n);
        else if (typeof n == "string") {
            let u = e;
            if (!u) {
                let l = Ie.rawSplit(n);
                u = te.getBestVersionForData(l, t);
            }
            o = Ie.fromString(n, u || 40);
        }
        else
            throw new Error("Invalid data");
        let i = te.getBestVersionForData(o, t);
        if (!i)
            throw new Error("The amount of data is too big to be stored in a QR Code");
        if (!e)
            e = i;
        else if (e < i)
            throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + i + `.
`);
        let s = Mn(e, t, o), c = ne.getSymbolSize(e), a = new hn(c);
        return yn(a, e), In(a), Bn(a, e), Be(a, t, 0), e >= 7 && An(a, e), Sn(a, s), isNaN(r) && (r = Ae.getBestMask(a, Be.bind(null, a, t))), Ae.applyMask(r, a), Be(a, t, r), { modules: a, version: e, errorCorrectionLevel: t, maskPattern: r, segments: o };
    }
    St.create = function (e, t) { if (typeof e > "u" || e === "")
        throw new Error("No input text"); let r = ye.M, o, i; return typeof t < "u" && (r = ye.from(t.errorCorrectionLevel, ye.M), o = te.from(t.version), i = Ae.from(t.maskPattern), t.toSJISFunc && ne.setToSJISFunction(t.toSJISFunc)), Nn(e, o, r, i); };
});
var Me = g(b => { function Tt(n) { if (typeof n == "number" && (n = n.toString()), typeof n != "string")
    throw new Error("Color should be defined as hex string"); let e = n.slice().replace("#", "").split(""); if (e.length < 3 || e.length === 5 || e.length > 8)
    throw new Error("Invalid hex color: " + n); (e.length === 3 || e.length === 4) && (e = Array.prototype.concat.apply([], e.map(function (r) { return [r, r]; }))), e.length === 6 && e.push("F", "F"); let t = parseInt(e.join(""), 16); return { r: t >> 24 & 255, g: t >> 16 & 255, b: t >> 8 & 255, a: t & 255, hex: "#" + e.slice(0, 6).join("") }; } b.getOptions = function (e) { e || (e = {}), e.color || (e.color = {}); let t = typeof e.margin > "u" || e.margin === null || e.margin < 0 ? 4 : e.margin, r = e.width && e.width >= 21 ? e.width : void 0, o = e.scale || 4; return { width: r, scale: r ? 4 : o, margin: t, color: { dark: Tt(e.color.dark || "#000000ff"), light: Tt(e.color.light || "#ffffffff") }, type: e.type, rendererOpts: e.rendererOpts || {} }; }; b.getScale = function (e, t) { return t.width && t.width >= e + t.margin * 2 ? t.width / (e + t.margin * 2) : t.scale; }; b.getImageWidth = function (e, t) { let r = b.getScale(e, t); return Math.floor((e + t.margin * 2) * r); }; b.qrToImageData = function (e, t, r) { let o = t.modules.size, i = t.modules.data, s = b.getScale(o, r), c = Math.floor((o + r.margin * 2) * s), a = r.margin * s, u = [r.color.light, r.color.dark]; for (let l = 0; l < c; l++)
    for (let C = 0; C < c; C++) {
        let d = (l * c + C) * 4, E = r.color.light;
        if (l >= a && C >= a && l < c - a && C < c - a) {
            let A = Math.floor((l - a) / s), S = Math.floor((C - a) / s);
            E = u[i[A * o + S] ? 1 : 0];
        }
        e[d++] = E.r, e[d++] = E.g, e[d++] = E.b, e[d] = E.a;
    } }; });
var Nt = g(re => { var Te = Me(); function Rn(n, e, t) { n.clearRect(0, 0, e.width, e.height), e.style || (e.style = {}), e.height = t, e.width = t, e.style.height = t + "px", e.style.width = t + "px"; } function qn() { try {
    return document.createElement("canvas");
}
catch {
    throw new Error("You need to specify a canvas element");
} } re.render = function (e, t, r) { let o = r, i = t; typeof o > "u" && (!t || !t.getContext) && (o = t, t = void 0), t || (i = qn()), o = Te.getOptions(o); let s = Te.getImageWidth(e.modules.size, o), c = i.getContext("2d"), a = c.createImageData(s, s); return Te.qrToImageData(a.data, e, o), Rn(c, i, s), c.putImageData(a, 0, 0), i; }; re.renderToDataURL = function (e, t, r) { let o = r; typeof o > "u" && (!t || !t.getContext) && (o = t, t = void 0), o || (o = {}); let i = re.render(e, t, o), s = o.type || "image/png", c = o.rendererOpts || {}; return i.toDataURL(s, c.quality); }; });
var Lt = g(qt => {
    var Ln = Me();
    function Rt(n, e) { let t = n.a / 255, r = e + '="' + n.hex + '"'; return t < 1 ? r + " " + e + '-opacity="' + t.toFixed(2).slice(1) + '"' : r; }
    function Ne(n, e, t) { let r = n + e; return typeof t < "u" && (r += " " + t), r; }
    function Pn(n, e, t) { let r = "", o = 0, i = !1, s = 0; for (let c = 0; c < n.length; c++) {
        let a = Math.floor(c % e), u = Math.floor(c / e);
        !a && !i && (i = !0), n[c] ? (s++, c > 0 && a > 0 && n[c - 1] || (r += i ? Ne("M", a + t, .5 + u + t) : Ne("m", o, 0), o = 0, i = !1), a + 1 < e && n[c + 1] || (r += Ne("h", s), s = 0)) : o++;
    } return r; }
    qt.render = function (e, t, r) {
        let o = Ln.getOptions(t), i = e.modules.size, s = e.modules.data, c = i + o.margin * 2, a = o.color.light.a ? "<path " + Rt(o.color.light, "fill") + ' d="M0 0h' + c + "v" + c + 'H0z"/>' : "", u = "<path " + Rt(o.color.dark, "stroke") + ' d="' + Pn(s, i, o.margin) + '"/>', l = 'viewBox="0 0 ' + c + " " + c + '"', d = '<svg xmlns="http://www.w3.org/2000/svg" ' + (o.width ? 'width="' + o.width + '" height="' + o.width + '" ' : "") + l + ' shape-rendering="crispEdges">' + a + u + `</svg>
`;
        return typeof r == "function" && r(null, d), d;
    };
});
var bt = g(Y => { var bn = xe(), Re = Mt(), Pt = Nt(), Fn = Lt(); function qe(n, e, t, r, o) { let i = [].slice.call(arguments, 1), s = i.length, c = typeof i[s - 1] == "function"; if (!c && !bn())
    throw new Error("Callback required as last argument"); if (c) {
    if (s < 2)
        throw new Error("Too few arguments provided");
    s === 2 ? (o = t, t = e, e = r = void 0) : s === 3 && (e.getContext && typeof o > "u" ? (o = r, r = void 0) : (o = r, r = t, t = e, e = void 0));
}
else {
    if (s < 1)
        throw new Error("Too few arguments provided");
    return s === 1 ? (t = e, e = r = void 0) : s === 2 && !e.getContext && (r = t, t = e, e = void 0), new Promise(function (a, u) { try {
        let l = Re.create(t, r);
        a(n(l, e, r));
    }
    catch (l) {
        u(l);
    } });
} try {
    let a = Re.create(t, r);
    o(null, n(a, e, r));
}
catch (a) {
    o(a);
} } Y.create = Re.create; Y.toCanvas = qe.bind(null, Pt.render); Y.toDataURL = qe.bind(null, Pt.renderToDataURL); Y.toString = qe.bind(null, function (n, e, t) { return Fn.render(n, t); }); });
var kt = vt(bt(), 1);
import * as Dt from "@angular/common";
import { CommonModule as _t } from "@angular/common";
import * as m from "@angular/core";
import { isDevMode as xn } from "@angular/core";
function Dn(n, e) { if (n & 1 && m.\u0275\u0275element(0, "canvas", 1), n & 2) {
    let t = m.\u0275\u0275nextContext();
    m.\u0275\u0275classMap(t.styleClass), m.\u0275\u0275property("qrCode", t.value)("qrCodeErrorCorrectionLevel", t.errorCorrectionLevel)("qrCodeCenterImageSrc", t.centerImageSrc)("qrCodeCenterImageWidth", t.centerImageSize)("qrCodeCenterImageHeight", t.centerImageSize)("qrCodeMargin", t.margin)("qrScale", t.scale)("qrCodeMaskPattern", t.maskPattern)("width", t.size)("height", t.size)("ngStyle", t.style)("darkColor", t.darkColor)("lightColor", t.lightColor);
} }
var Ft = /^#(?:[0-9a-fA-F]{3,4}){1,2}$/, _n = (() => { let e = class e {
    constructor(r) { this.viewContainerRef = r, this.errorCorrectionLevel = e.DEFAULT_ERROR_CORRECTION_LEVEL, this.darkColor = "#000000FF", this.lightColor = "#FFFFFFFF", this.margin = 16; }
    ngOnChanges() { return be(this, null, function* () { if (!this.value)
        return; this.version && this.version > 40 ? (console.warn("[qrCode] max version is 40, clamping"), this.version = 40) : this.version && this.version < 1 ? (console.warn("[qrCode] min version is 1, clamping"), this.version = 1) : this.version !== void 0 && isNaN(this.version) && (console.warn("[qrCode] version should be set to a number, defaulting to auto"), this.version = void 0); let r = this.viewContainerRef.element.nativeElement; if (!r)
        return; let o = r.getContext("2d"); o && o.clearRect(0, 0, o.canvas.width, o.canvas.height); let i = this.errorCorrectionLevel ?? e.DEFAULT_ERROR_CORRECTION_LEVEL, s = Ft.test(this.darkColor) ? this.darkColor : void 0, c = Ft.test(this.lightColor) ? this.lightColor : void 0; xn() && (!s && this.darkColor && console.error("[ng-qrcode] darkColor set to invalid value, must be RGBA hex color string, eg: #3050A1FF"), !c && this.lightColor && console.error("[ng-qrcode] lightColor set to invalid value, must be RGBA hex color string, eg: #3050A130")), yield kt.default.toCanvas(r, this.value, { version: this.version, errorCorrectionLevel: i, width: this.width, margin: this.margin, scale: this.qrScale, maskPattern: this.qrCodeMaskPattern, color: { dark: s, light: c } }); let a = this.centerImageSrc, u = xt(this.centerImageWidth, e.DEFAULT_CENTER_IMAGE_SIZE), l = xt(this.centerImageHeight, e.DEFAULT_CENTER_IMAGE_SIZE); if (a && o) {
        this.centerImage || (this.centerImage = new Image(u, l));
        let C = this.centerImage;
        a !== this.centerImage.src && (C.src = a), u !== this.centerImage.width && (C.width = u), l !== this.centerImage.height && (C.height = l);
        let d = () => { o.drawImage(C, r.width / 2 - u / 2, r.height / 2 - l / 2, u, l); };
        C.onload = d, C.complete && d();
    } }); }
}; e.DEFAULT_ERROR_CORRECTION_LEVEL = "M", e.DEFAULT_CENTER_IMAGE_SIZE = 40, e.\u0275fac = function (o) { return new (o || e)(m.\u0275\u0275directiveInject(m.ViewContainerRef)); }, e.\u0275dir = m.\u0275\u0275defineDirective({ type: e, selectors: [["canvas", "qrCode", ""]], inputs: { value: [0, "qrCode", "value"], version: [0, "qrCodeVersion", "version"], errorCorrectionLevel: [0, "qrCodeErrorCorrectionLevel", "errorCorrectionLevel"], width: "width", height: "height", darkColor: "darkColor", lightColor: "lightColor", centerImageSrc: [0, "qrCodeCenterImageSrc", "centerImageSrc"], centerImageWidth: [0, "qrCodeCenterImageWidth", "centerImageWidth"], centerImageHeight: [0, "qrCodeCenterImageHeight", "centerImageHeight"], margin: [0, "qrCodeMargin", "margin"], qrScale: "qrScale", qrCodeMaskPattern: "qrCodeMaskPattern" }, features: [m.\u0275\u0275NgOnChangesFeature] }); let n = e; return n; })();
function xt(n, e) { return n === void 0 || n === "" ? e : typeof n == "string" ? parseInt(n, 10) : n; }
var kn = (() => { let e = class e {
}; e.\u0275fac = function (o) { return new (o || e); }, e.\u0275cmp = m.\u0275\u0275defineComponent({ type: e, selectors: [["qr-code"]], inputs: { value: "value", size: "size", style: "style", styleClass: "styleClass", darkColor: "darkColor", lightColor: "lightColor", errorCorrectionLevel: "errorCorrectionLevel", centerImageSrc: "centerImageSrc", centerImageSize: "centerImageSize", margin: "margin", scale: "scale", maskPattern: "maskPattern" }, decls: 1, vars: 1, consts: [[3, "qrCode", "qrCodeErrorCorrectionLevel", "qrCodeCenterImageSrc", "qrCodeCenterImageWidth", "qrCodeCenterImageHeight", "qrCodeMargin", "qrScale", "qrCodeMaskPattern", "width", "height", "class", "ngStyle", "darkColor", "lightColor"], [3, "qrCode", "qrCodeErrorCorrectionLevel", "qrCodeCenterImageSrc", "qrCodeCenterImageWidth", "qrCodeCenterImageHeight", "qrCodeMargin", "qrScale", "qrCodeMaskPattern", "width", "height", "ngStyle", "darkColor", "lightColor"]], template: function (o, i) { o & 1 && m.\u0275\u0275conditionalCreate(0, Dn, 1, 15, "canvas", 0), o & 2 && m.\u0275\u0275conditional(i.value ? 0 : -1); }, dependencies: [_n, _t, Dt.NgStyle], encapsulation: 2 }); let n = e; return n; })(), wr = (() => { let e = class e {
}; e.\u0275fac = function (o) { return new (o || e); }, e.\u0275mod = m.\u0275\u0275defineNgModule({ type: e }), e.\u0275inj = m.\u0275\u0275defineInjector({ imports: [_t, kn] }); let n = e; return n; })();
export { kn as QrCodeComponent, _n as QrCodeDirective, wr as QrCodeModule };
