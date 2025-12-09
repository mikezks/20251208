import { a as hc, b as Ke, f as gc } from "@nf-internal/chunk-ACJKCDG4";
import { C as vc, D as Ec, E as $p, F as Up, G as qp, H as Gp, I as Wp, J as nM, b as re, c as A, d as Ii, g as mc, h as Di, o as $o, p as Ti, q as Ci, r as Ot, u as Mi, v as Hp, w as Bp, z as yc } from "@nf-internal/chunk-VXB7DLWE";
import { a as U, b as Me, f as At } from "@nf-internal/chunk-EQDQRRRY";
import { BehaviorSubject as oM, Observable as rM } from "rxjs";
import { setActiveConsumer as bn } from "@angular/core/primitives/signals";
import { isNotFound as iM } from "@angular/core/primitives/di";
var _i = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss", T = class extends Error {
    code;
    constructor(t, n) { super(An(t, n)), this.code = t; }
};
function sM(e) { return `NG0${Math.abs(e)}`; }
function An(e, t) { return `${sM(e)}${t ? ": " + t : ""}`; }
var Re = globalThis;
function P(e) { for (let t in e)
    if (e[t] === P)
        return t; throw Error(""); }
function Yp(e, t) { for (let n in t)
    t.hasOwnProperty(n) && !e.hasOwnProperty(n) && (e[n] = t[n]); }
function He(e) {
    if (typeof e == "string")
        return e;
    if (Array.isArray(e))
        return `[${e.map(He).join(", ")}]`;
    if (e == null)
        return "" + e;
    let t = e.overriddenName || e.name;
    if (t)
        return `${t}`;
    let n = e.toString();
    if (n == null)
        return "" + n;
    let o = n.indexOf(`
`);
    return o >= 0 ? n.slice(0, o) : n;
}
function Si(e, t) { return e ? t ? `${e} ${t}` : e : t || ""; }
function aM(e, t = 100) { if (!e || t < 1 || e.length <= t)
    return e; if (t == 1)
    return e.substring(0, 1) + "..."; let n = Math.round(t / 2); return e.substring(0, n) + "..." + e.substring(e.length - n); }
var cM = P({ __forward_ref__: P });
function Qo(e) { return e.__forward_ref__ = Qo, e.toString = function () { return He(this()); }, e; }
function O(e) { return Zo(e) ? e() : e; }
function Zo(e) { return typeof e == "function" && e.hasOwnProperty(cM) && e.__forward_ref__ === Qo; }
function Kp(e, t, n) { e != t && Yo(n, e, t, "=="); }
function Jp(e, t) { e == null && Yo(t, e, null, "!="); }
function Yo(e, t, n, o) { throw new Error(`ASSERTION ERROR: ${e}` + (o == null ? "" : ` [Expected=> ${n} ${o} ${t} <=Actual]`)); }
function F(e) { return { token: e.token, providedIn: e.providedIn || null, factory: e.factory, value: void 0 }; }
var lM = F;
function Ko(e) { return { providers: e.providers || [], imports: e.imports || [] }; }
function Jo(e) { return dM(e, On); }
function uM(e) { return Jo(e) !== null; }
function dM(e, t) { return e.hasOwnProperty(t) && e[t] || null; }
function fM(e) { let t = e?.[On] ?? null; return t || null; }
function Dc(e) { return e && e.hasOwnProperty(Go) ? e[Go] : null; }
var On = P({ \u0275prov: P }), Go = P({ \u0275inj: P }), C = class {
    _desc;
    ngMetadataName = "InjectionToken";
    \u0275prov;
    constructor(t, n) { this._desc = t, this.\u0275prov = void 0, typeof n == "number" ? this.__NG_ELEMENT_ID__ = n : n !== void 0 && (this.\u0275prov = F({ token: this, providedIn: n.providedIn || "root", factory: n.factory })); }
    get multi() { return this; }
    toString() { return `InjectionToken ${this._desc}`; }
}, zp;
function pM(e) { Yo("setInjectorProfilerContext should never be called in production mode"); let t = zp; return zp = e, t; }
function Oc(e) { return e && !!e.\u0275providers; }
var Xt = P({ \u0275cmp: P }), Xo = P({ \u0275dir: P }), er = P({ \u0275pipe: P }), bi = P({ \u0275mod: P }), Je = P({ \u0275fac: P }), en = P({ __NG_ELEMENT_ID__: P }), Qp = P({ __NG_ENV_ID__: P });
function b(e) { return typeof e == "string" ? e : e == null ? "" : String(e); }
function De(e) { return typeof e == "function" ? e.name || e.toString() : typeof e == "object" && e != null && typeof e.type == "function" ? e.type.name || e.type.toString() : b(e); }
var kc = P({ ngErrorCode: P }), Xp = P({ ngErrorMessage: P }), qo = P({ ngTokenPath: P });
function xc(e, t) { return eh("", -200, t); }
function Ri(e, t) { throw new T(-201, !1); }
function hM(e, t) { e[qo] ??= []; let n = e[qo], o; typeof t == "object" && "multi" in t && t?.multi === !0 ? (Jp(t.provide, "Token with multi: true should have a provide property"), o = De(t.provide)) : o = De(t), n[0] !== o && e[qo].unshift(o); }
function gM(e, t) { let n = e[qo], o = e[kc], r = e[Xp] || e.message; return e.message = yM(r, o, n, t), e; }
function eh(e, t, n) { let o = new T(t, e); return o[kc] = t, o[Xp] = e, n && (o[qo] = n), o; }
function mM(e) { return e[kc]; }
function yM(e, t, n = [], o = null) { let r = ""; n && n.length > 1 && (r = ` Path: ${n.join(" -> ")}.`); let i = o ? ` Source: ${o}.` : ""; return An(t, `${e}${i}${r}`); }
var Tc;
function th() { return Tc; }
function Ie(e) { let t = Tc; return Tc = e, t; }
function Pc(e, t, n) { let o = Jo(e); if (o && o.providedIn == "root")
    return o.value === void 0 ? o.value = o.factory() : o.value; if (n & 8)
    return null; if (t !== void 0)
    return t; Ri(e, "Injector"); }
var vM = {}, Zt = vM, Cc = "__NG_DI_FLAG__", Mc = class {
    injector;
    constructor(t) { this.injector = t; }
    retrieve(t, n) { let o = Yt(n) || 0; try {
        return this.injector.get(t, o & 8 ? null : Zt, o);
    }
    catch (r) {
        if (gc(r))
            return r;
        throw r;
    } }
};
function EM(e, t = 0) { let n = hc(); if (n === void 0)
    throw new T(-203, !1); if (n === null)
    return Pc(e, void 0, t); {
    let o = IM(t), r = n.retrieve(e, o);
    if (gc(r)) {
        if (o.optional)
            return null;
        throw r;
    }
    return r;
} }
function de(e, t = 0) { return (th() || EM)(O(e), t); }
function Ai(e) { throw new T(202, !1); }
function E(e, t) { return de(e, Yt(t)); }
function Yt(e) { return typeof e > "u" || typeof e == "number" ? e : 0 | (e.optional && 8) | (e.host && 1) | (e.self && 2) | (e.skipSelf && 4); }
function IM(e) { return { optional: !!(e & 8), host: !!(e & 1), self: !!(e & 2), skipSelf: !!(e & 4) }; }
function Nc(e) { let t = []; for (let n = 0; n < e.length; n++) {
    let o = O(e[n]);
    if (Array.isArray(o)) {
        if (o.length === 0)
            throw new T(900, !1);
        let r, i = 0;
        for (let s = 0; s < o.length; s++) {
            let a = o[s], c = DM(a);
            typeof c == "number" ? c === -1 ? r = a.token : i |= c : r = a;
        }
        t.push(de(r, i));
    }
    else
        t.push(de(o));
} return t; }
function kn(e, t) { return e[Cc] = t, e.prototype[Cc] = t, e; }
function DM(e) { return e[Cc]; }
function kt(e, t) { let n = e.hasOwnProperty(Je); return n ? e[Je] : null; }
function nh(e, t, n) { if (e.length !== t.length)
    return !1; for (let o = 0; o < e.length; o++) {
    let r = e[o], i = t[o];
    if (n && (r = n(r), i = n(i)), i !== r)
        return !1;
} return !0; }
function Be(e) { return e.flat(Number.POSITIVE_INFINITY); }
function Oi(e, t) { e.forEach(n => Array.isArray(n) ? Oi(n, t) : t(n)); }
function Lc(e, t, n) { t >= e.length ? e.push(n) : e.splice(t, 0, n); }
function tr(e, t) { return t >= e.length - 1 ? e.pop() : e.splice(t, 1)[0]; }
function nr(e, t) { let n = []; for (let o = 0; o < e; o++)
    n.push(t); return n; }
function Fc(e, t, n) { let o = e.length - n; for (; t < o;)
    e[t] = e[t + n], t++; for (; n--;)
    e.pop(); }
function jc(e, t, n, o) { let r = e.length; if (r == t)
    e.push(n, o);
else if (r === 1)
    e.push(o, e[0]), e[0] = n;
else {
    for (r--, e.push(e[r - 1], e[r]); r > t;) {
        let i = r - 2;
        e[r] = e[i], r--;
    }
    e[t] = n, e[t + 1] = o;
} }
function or(e, t, n) { let o = xn(e, t); return o >= 0 ? e[o | 1] = n : (o = ~o, jc(e, o, t, n)), o; }
function ki(e, t) { let n = xn(e, t); if (n >= 0)
    return e[n | 1]; }
function xn(e, t) { return TM(e, t, 1); }
function TM(e, t, n) { let o = 0, r = e.length >> n; for (; r !== o;) {
    let i = o + (r - o >> 1), s = e[i << n];
    if (t === s)
        return i << n;
    s > t ? r = i : o = i + 1;
} return ~(r << n); }
var Pe = {}, x = [], Le = new C(""), Vc = new C("", -1), Hc = new C(""), Wo = class {
    get(t, n = Zt) { if (n === Zt) {
        let r = eh("", -201);
        throw r.name = "\u0275NotFound", r;
    } return n; }
};
function tn(e) { return e[bi] || null; }
function xi(e) { let t = tn(e); if (!t)
    throw new T(915, !1); return t; }
function q(e) { return e[Xt] || null; }
function Ae(e) { return e[Xo] || null; }
function $e(e) { return e[er] || null; }
function rr(e) { let t = q(e) || Ae(e) || $e(e); return t !== null && t.standalone; }
function Ue(e) { return { \u0275providers: e }; }
function oh(e) { return Ue([{ provide: Le, multi: !0, useValue: e }]); }
function rh(...e) { return { \u0275providers: Pi(!0, e), \u0275fromNgModule: !0 }; }
function Pi(e, ...t) { let n = [], o = new Set, r, i = s => { n.push(s); }; return Oi(t, s => { let a = s; wi(a, i, [], o) && (r ||= [], r.push(a)); }), r !== void 0 && ih(r, i), n; }
function ih(e, t) { for (let n = 0; n < e.length; n++) {
    let { ngModule: o, providers: r } = e[n];
    Bc(r, i => { t(i, o); });
} }
function wi(e, t, n, o) { if (e = O(e), !e)
    return !1; let r = null, i = Dc(e), s = !i && q(e); if (!i && !s) {
    let c = e.ngModule;
    if (i = Dc(c), i)
        r = c;
    else
        return !1;
}
else {
    if (s && !s.standalone)
        return !1;
    r = e;
} let a = o.has(r); if (s) {
    if (a)
        return !1;
    if (o.add(r), s.dependencies) {
        let c = typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
        for (let l of c)
            wi(l, t, n, o);
    }
}
else if (i) {
    if (i.imports != null && !a) {
        o.add(r);
        let l;
        try {
            Oi(i.imports, u => { wi(u, t, n, o) && (l ||= [], l.push(u)); });
        }
        finally { }
        l !== void 0 && ih(l, t);
    }
    if (!a) {
        let l = kt(r) || (() => new r);
        t({ provide: r, useFactory: l, deps: x }, r), t({ provide: Hc, useValue: r, multi: !0 }, r), t({ provide: Le, useValue: () => de(r), multi: !0 }, r);
    }
    let c = i.providers;
    if (c != null && !a) {
        let l = e;
        Bc(c, u => { t(u, l); });
    }
}
else
    return !1; return r !== e && e.providers !== void 0; }
function Bc(e, t) { for (let n of e)
    Oc(n) && (n = n.\u0275providers), Array.isArray(n) ? Bc(n, t) : t(n); }
var CM = P({ provide: String, useValue: P });
function sh(e) { return e !== null && typeof e == "object" && CM in e; }
function MM(e) { return !!(e && e.useExisting); }
function NM(e) { return !!(e && e.useFactory); }
function Kt(e) { return typeof e == "function"; }
function ah(e) { return !!e.useClass; }
var $c = new C(""), Ni = {}, Zp = {}, Ic;
function Pn() { return Ic === void 0 && (Ic = new Wo), Ic; }
var be = class {
}, Jt = class extends be {
    parent;
    source;
    scopes;
    records = new Map;
    _ngOnDestroyHooks = new Set;
    _onDestroyHooks = [];
    get destroyed() { return this._destroyed; }
    _destroyed = !1;
    injectorDefTypes;
    constructor(t, n, o, r) { super(), this.parent = n, this.source = o, this.scopes = r, _c(t, s => this.processProvider(s)), this.records.set(Vc, Rn(void 0, this)), r.has("environment") && this.records.set(be, Rn(void 0, this)); let i = this.records.get($c); i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(Hc, x, { self: !0 })); }
    retrieve(t, n) { let o = Yt(n) || 0; try {
        return this.get(t, Zt, o);
    }
    catch (r) {
        if (iM(r))
            return r;
        throw r;
    } }
    destroy() { Uo(this), this._destroyed = !0; let t = bn(null); try {
        for (let o of this._ngOnDestroyHooks)
            o.ngOnDestroy();
        let n = this._onDestroyHooks;
        this._onDestroyHooks = [];
        for (let o of n)
            o();
    }
    finally {
        this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), bn(t);
    } }
    onDestroy(t) { return Uo(this), this._onDestroyHooks.push(t), () => this.removeOnDestroy(t); }
    runInContext(t) { Uo(this); let n = Ke(this), o = Ie(void 0), r; try {
        return t();
    }
    finally {
        Ke(n), Ie(o);
    } }
    get(t, n = Zt, o) { if (Uo(this), t.hasOwnProperty(Qp))
        return t[Qp](this); let r = Yt(o), i, s = Ke(this), a = Ie(void 0); try {
        if (!(r & 4)) {
            let l = this.records.get(t);
            if (l === void 0) {
                let u = RM(t) && Jo(t);
                u && this.injectableDefInScope(u) ? l = Rn(wc(t), Ni) : l = null, this.records.set(t, l);
            }
            if (l != null)
                return this.hydrate(t, l, r);
        }
        let c = r & 2 ? Pn() : this.parent;
        return n = r & 8 && n === Zt ? null : n, c.get(t, n);
    }
    catch (c) {
        let l = mM(c);
        throw l === -200 || l === -201 ? new T(l, null) : c;
    }
    finally {
        Ie(a), Ke(s);
    } }
    resolveInjectorInitializers() { let t = bn(null), n = Ke(this), o = Ie(void 0), r; try {
        let i = this.get(Le, x, { self: !0 });
        for (let s of i)
            s();
    }
    finally {
        Ke(n), Ie(o), bn(t);
    } }
    toString() { let t = [], n = this.records; for (let o of n.keys())
        t.push(He(o)); return `R3Injector[${t.join(", ")}]`; }
    processProvider(t) { t = O(t); let n = Kt(t) ? t : O(t && t.provide), o = _M(t); if (!Kt(t) && t.multi === !0) {
        let r = this.records.get(n);
        r || (r = Rn(void 0, Ni, !0), r.factory = () => Nc(r.multi), this.records.set(n, r)), n = t, r.multi.push(t);
    } this.records.set(n, o); }
    hydrate(t, n, o) { let r = bn(null); try {
        if (n.value === Zp)
            throw xc(He(t));
        return n.value === Ni && (n.value = Zp, n.value = n.factory(void 0, o)), typeof n.value == "object" && n.value && bM(n.value) && this._ngOnDestroyHooks.add(n.value), n.value;
    }
    finally {
        bn(r);
    } }
    injectableDefInScope(t) { if (!t.providedIn)
        return !1; let n = O(t.providedIn); return typeof n == "string" ? n === "any" || this.scopes.has(n) : this.injectorDefTypes.has(n); }
    removeOnDestroy(t) { let n = this._onDestroyHooks.indexOf(t); n !== -1 && this._onDestroyHooks.splice(n, 1); }
};
function wc(e) { let t = Jo(e), n = t !== null ? t.factory : kt(e); if (n !== null)
    return n; if (e instanceof C)
    throw new T(204, !1); if (e instanceof Function)
    return wM(e); throw new T(204, !1); }
function wM(e) { if (e.length > 0)
    throw new T(204, !1); let n = fM(e); return n !== null ? () => n.factory(e) : () => new e; }
function _M(e) { if (sh(e))
    return Rn(void 0, e.useValue); {
    let t = Uc(e);
    return Rn(t, Ni);
} }
function Uc(e, t, n) { let o; if (Kt(e)) {
    let r = O(e);
    return kt(r) || wc(r);
}
else if (sh(e))
    o = () => O(e.useValue);
else if (NM(e))
    o = () => e.useFactory(...Nc(e.deps || []));
else if (MM(e))
    o = (r, i) => de(O(e.useExisting), i !== void 0 && i & 8 ? 8 : void 0);
else {
    let r = O(e && (e.useClass || e.provide));
    if (SM(e))
        o = () => new r(...Nc(e.deps));
    else
        return kt(r) || wc(r);
} return o; }
function Uo(e) { if (e.destroyed)
    throw new T(205, !1); }
function Rn(e, t, n = !1) { return { factory: e, value: t, multi: n ? [] : void 0 }; }
function SM(e) { return !!e.deps; }
function bM(e) { return e !== null && typeof e == "object" && typeof e.ngOnDestroy == "function"; }
function RM(e) { return typeof e == "function" || typeof e == "object" && e.ngMetadataName === "InjectionToken"; }
function _c(e, t) { for (let n of e)
    Array.isArray(n) ? _c(n, t) : n && Oc(n) ? _c(n.\u0275providers, t) : t(n); }
function Li(e, t) { let n; e instanceof Jt ? (Uo(e), n = e) : n = new Mc(e); let o, r = Ke(n), i = Ie(void 0); try {
    return t();
}
finally {
    Ke(r), Ie(i);
} }
function Fi() { return th() !== void 0 || hc() != null; }
function AM(e) { if (!Fi())
    throw new T(-203, !1); }
var B = 0, y = 1, M = 2, G = 3, fe = 4, se = 5, ae = 6, xt = 7, V = 8, W = 9, qe = 10, w = 11, Pt = 12, ir = 13, nn = 14, J = 15, ft = 16, on = 17, et = 18, Ln = 19, qc = 20, ut = 21, ji = 22, pt = 23, Oe = 24, rn = 25, I = 26, Gc = 1, ke = 6, Ge = 7, sr = 8, sn = 9, Z = 10;
function X(e) { return Array.isArray(e) && typeof e[Gc] == "object"; }
function Y(e) { return Array.isArray(e) && e[Gc] === !0; }
function Wc(e) { return (e.flags & 4) !== 0; }
function we(e) { return e.componentOffset > -1; }
function Fn(e) { return (e.flags & 1) === 1; }
function _e(e) { return !!e.template; }
function tt(e) { return (e[M] & 512) !== 0; }
function zc(e) { return (e.type & 16) === 16; }
function ch(e) { return (e[M] & 32) === 32; }
function nt(e) { return (e[M] & 256) === 256; }
var Qc = "svg", Zc = "math";
function k(e) { for (; Array.isArray(e);)
    e = e[B]; return e; }
function ar(e) { for (; Array.isArray(e);) {
    if (typeof e[Gc] == "object")
        return e;
    e = e[B];
} return null; }
function an(e, t) { return k(t[e]); }
function ce(e, t) { return k(t[e.index]); }
function lh(e, t) { let n = e === null ? -1 : e.index; return n !== -1 ? k(t[n]) : null; }
function ht(e, t) { return e.data[t]; }
function Lt(e, t) { return e[t]; }
function cr(e, t, n, o) { n >= e.data.length && (e.data[n] = null, e.blueprint[n] = null), t[n] = o; }
function ge(e, t) { let n = t[e]; return X(n) ? n : n[B]; }
function uh(e) { return (e[M] & 4) === 4; }
function Vi(e) { return (e[M] & 128) === 128; }
function dh(e) { return Y(e[G]); }
function pe(e, t) { return t == null ? null : e[t]; }
function Yc(e) { e[on] = 0; }
function Hi(e) { e[M] & 1024 || (e[M] |= 1024, Vi(e) && Ft(e)); }
function Kc(e, t) { for (; e > 0;)
    t = t[nn], e--; return t; }
function jn(e) { return !!(e[M] & 9216 || e[Oe]?.dirty); }
function Bi(e) { e[qe].changeDetectionScheduler?.notify(8), e[M] & 64 && (e[M] |= 1024), jn(e) && Ft(e); }
function Ft(e) { e[qe].changeDetectionScheduler?.notify(0); let t = dt(e); for (; t !== null && !(t[M] & 8192 || (t[M] |= 8192, !Vi(t)));)
    t = dt(t); }
function lr(e, t) { if (nt(e))
    throw new T(911, !1); e[ut] === null && (e[ut] = []), e[ut].push(t); }
function $i(e, t) { if (e[ut] === null)
    return; let n = e[ut].indexOf(t); n !== -1 && e[ut].splice(n, 1); }
function dt(e) { let t = e[G]; return Y(t) ? t[G] : t; }
function Jc(e) { return e[xt] ??= []; }
function Xc(e) { return e.cleanup ??= []; }
function el(e, t, n, o) { let r = Jc(t); r.push(n), e.firstCreatePass && Xc(e).push(o, r.length - 1); }
var S = { lFrame: Eh(null), bindingsEnabled: !0, skipHydrationRootTNode: null }, ur = (function (e) { return e[e.Off = 0] = "Off", e[e.Exhaustive = 1] = "Exhaustive", e[e.OnlyDirtyViews = 2] = "OnlyDirtyViews", e; })(ur || {}), OM = 0, Sc = !1;
function fh() { return S.lFrame.elementDepthCount; }
function ph() { S.lFrame.elementDepthCount++; }
function tl() { S.lFrame.elementDepthCount--; }
function Ui() { return S.bindingsEnabled; }
function dr() { return S.skipHydrationRootTNode !== null; }
function nl(e) { return S.skipHydrationRootTNode === e; }
function ol() { S.bindingsEnabled = !0; }
function hh(e) { S.skipHydrationRootTNode = e; }
function rl() { S.bindingsEnabled = !1; }
function il() { S.skipHydrationRootTNode = null; }
function g() { return S.lFrame.lView; }
function R() { return S.lFrame.tView; }
function sl(e) { return S.lFrame.contextLView = e, e[V]; }
function al(e) { return S.lFrame.contextLView = null, e; }
function _() { let e = cl(); for (; e !== null && e.type === 64;)
    e = e.parent; return e; }
function cl() { return S.lFrame.currentTNode; }
function Vn() { let e = S.lFrame, t = e.currentTNode; return e.isParent ? t : t.parent; }
function ot(e, t) { let n = S.lFrame; n.currentTNode = e, n.isParent = t; }
function ll() { return S.lFrame.isParent; }
function ul() { S.lFrame.isParent = !1; }
function dl() { return S.lFrame.contextLView; }
function fl(e) { Yo("Must never be called in production mode"), OM = e; }
function pl() { return Sc; }
function Hn(e) { let t = Sc; return Sc = e, t; }
function me() { let e = S.lFrame, t = e.bindingRootIndex; return t === -1 && (t = e.bindingRootIndex = e.tView.bindingStartIndex), t; }
function rt() { return S.lFrame.bindingIndex; }
function hl(e) { return S.lFrame.bindingIndex = e; }
function ye() { return S.lFrame.bindingIndex++; }
function it(e) { let t = S.lFrame, n = t.bindingIndex; return t.bindingIndex = t.bindingIndex + e, n; }
function gh() { return S.lFrame.inI18n; }
function gl(e) { S.lFrame.inI18n = e; }
function mh(e, t) { let n = S.lFrame; n.bindingIndex = n.bindingRootIndex = e, qi(t); }
function yh() { return S.lFrame.currentDirectiveIndex; }
function qi(e) { S.lFrame.currentDirectiveIndex = e; }
function Gi(e) { let t = S.lFrame.currentDirectiveIndex; return t === -1 ? null : e[t]; }
function Wi() { return S.lFrame.currentQueryIndex; }
function fr(e) { S.lFrame.currentQueryIndex = e; }
function kM(e) { let t = e[y]; return t.type === 2 ? t.declTNode : t.type === 1 ? e[se] : null; }
function ml(e, t, n) { if (n & 4) {
    let r = t, i = e;
    for (; r = r.parent, r === null && !(n & 1);)
        if (r = kM(i), r === null || (i = i[nn], r.type & 10))
            break;
    if (r === null)
        return !1;
    t = r, e = i;
} let o = S.lFrame = vh(); return o.currentTNode = t, o.lView = e, !0; }
function zi(e) { let t = vh(), n = e[y]; S.lFrame = t, t.currentTNode = n.firstChild, t.lView = e, t.tView = n, t.contextLView = e, t.bindingIndex = n.bindingStartIndex, t.inI18n = !1; }
function vh() { let e = S.lFrame, t = e === null ? null : e.child; return t === null ? Eh(e) : t; }
function Eh(e) { let t = { currentTNode: null, isParent: !0, lView: null, tView: null, selectedIndex: -1, contextLView: null, elementDepthCount: 0, currentNamespace: null, currentDirectiveIndex: -1, bindingRootIndex: -1, bindingIndex: -1, currentQueryIndex: 0, parent: e, child: null, inI18n: !1 }; return e !== null && (e.child = t), t; }
function Ih() { let e = S.lFrame; return S.lFrame = e.parent, e.currentTNode = null, e.lView = null, e; }
var yl = Ih;
function Qi() { let e = Ih(); e.isParent = !0, e.tView = null, e.selectedIndex = -1, e.contextLView = null, e.elementDepthCount = 0, e.currentDirectiveIndex = -1, e.currentNamespace = null, e.bindingRootIndex = -1, e.bindingIndex = -1, e.currentQueryIndex = 0; }
function Dh(e) { return (S.lFrame.contextLView = Kc(e, S.lFrame.contextLView))[V]; }
function le() { return S.lFrame.selectedIndex; }
function jt(e) { S.lFrame.selectedIndex = e; }
function xe() { let e = S.lFrame; return ht(e.tView, e.selectedIndex); }
function vl() { S.lFrame.currentNamespace = Qc; }
function El() { S.lFrame.currentNamespace = Zc; }
function Il() { xM(); }
function xM() { S.lFrame.currentNamespace = null; }
function Dl() { return S.lFrame.currentNamespace; }
var Th = !0;
function pr() { return Th; }
function We(e) { Th = e; }
var bc = { elements: void 0 };
function Ch(e) { bc.elements === void 0 && (bc.elements = e); }
function Zi() { return bc; }
function Rc(e, t = null, n = null, o) { let r = Tl(e, t, n, o); return r.resolveInjectorInitializers(), r; }
function Tl(e, t = null, n = null, o, r = new Set) { let i = [n || x, rh(e)]; return o = o || (typeof e == "object" ? void 0 : He(e)), new Jt(i, t || Pn(), o || null, r); }
var ie = class e {
    static THROW_IF_NOT_FOUND = Zt;
    static NULL = new Wo;
    static create(t, n) { if (Array.isArray(t))
        return Rc({ name: "" }, n, t, ""); {
        let o = t.name ?? "";
        return Rc({ name: o }, t.parent, t.providers, o);
    } }
    static \u0275prov = F({ token: e, providedIn: "any", factory: () => de(Vc) });
    static __NG_ELEMENT_ID__ = -1;
}, Mh = new C(""), Fe = (() => { class e {
    static __NG_ELEMENT_ID__ = PM;
    static __NG_ENV_ID__ = n => n;
} return e; })(), zo = class extends Fe {
    _lView;
    constructor(t) { super(), this._lView = t; }
    get destroyed() { return nt(this._lView); }
    onDestroy(t) { let n = this._lView; return lr(n, t), () => $i(n, t); }
};
function PM() { return new zo(g()); }
var Xe = class {
    _console = console;
    handleError(t) { this._console.error("ERROR", t); }
}, st = new C("", { providedIn: "root", factory: () => { let e = E(be), t; return n => { e.destroyed && !t ? setTimeout(() => { throw n; }) : (t ??= e.get(Xe), t.handleError(n)); }; } }), Cl = { provide: Le, useValue: () => void E(Xe), multi: !0 }, LM = new C("", { providedIn: "root", factory: () => { if (typeof ngServerMode < "u" && ngServerMode)
        return; let e = E(Mh).defaultView; if (!e)
        return; let t = E(st), n = i => { t(i.reason), i.preventDefault(); }, o = i => { i.error ? t(i.error) : t(new Error(i.message, { cause: i })), i.preventDefault(); }, r = () => { e.addEventListener("unhandledrejection", n), e.addEventListener("error", o); }; typeof Zone < "u" ? Zone.root.run(r) : r(), E(Fe).onDestroy(() => { e.removeEventListener("error", o), e.removeEventListener("unhandledrejection", n); }); } });
function FM() { return Ue([oh(() => void E(LM))]); }
function Ml(e) { return typeof e == "function" && e[re] !== void 0; }
function jM(e) { return null; }
function Vt(e, t) { let [n, o, r] = Bp(e, t?.equal), i = n, s = i[re]; return i.set = o, i.update = r, i.asReadonly = Bn.bind(i), i; }
function Bn() { let e = this[re]; if (e.readonlyFn === void 0) {
    let t = () => this();
    t[re] = e, e.readonlyFn = t;
} return e.readonlyFn; }
function Nl(e) { return Ml(e) && typeof e.set == "function"; }
var Ne = class {
}, $n = new C("", { providedIn: "root", factory: () => !1 });
var wl = new C(""), Yi = new C("");
function VM(e, t) { if (Ii() !== null)
    throw new T(-602, !1); }
var cn = (() => { class e {
    view;
    node;
    constructor(n, o) { this.view = n, this.node = o; }
    static __NG_ELEMENT_ID__ = HM;
} return e; })();
function HM() { return new cn(g(), _()); }
var gt = (() => { class e {
    taskId = 0;
    pendingTasks = new Set;
    destroyed = !1;
    pendingTask = new oM(!1);
    get hasPendingTasks() { return this.destroyed ? !1 : this.pendingTask.value; }
    get hasPendingTasksObservable() { return this.destroyed ? new rM(n => { n.next(!1), n.complete(); }) : this.pendingTask; }
    add() { !this.hasPendingTasks && !this.destroyed && this.pendingTask.next(!0); let n = this.taskId++; return this.pendingTasks.add(n), n; }
    has(n) { return this.pendingTasks.has(n); }
    remove(n) { this.pendingTasks.delete(n), this.pendingTasks.size === 0 && this.hasPendingTasks && this.pendingTask.next(!1); }
    ngOnDestroy() { this.pendingTasks.clear(), this.hasPendingTasks && this.pendingTask.next(!1), this.destroyed = !0, this.pendingTask.unsubscribe(); }
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), hr = (() => { class e {
    internalPendingTasks = E(gt);
    scheduler = E(Ne);
    errorHandler = E(st);
    add() { let n = this.internalPendingTasks.add(); return () => { this.internalPendingTasks.has(n) && (this.scheduler.notify(11), this.internalPendingTasks.remove(n)); }; }
    run(n) { let o = this.add(); n().catch(this.errorHandler).finally(o); }
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
function ln(...e) { }
var gr = (() => { class e {
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new Ac });
} return e; })(), Ac = class {
    dirtyEffectCount = 0;
    queues = new Map;
    add(t) { this.enqueue(t), this.schedule(t); }
    schedule(t) { t.dirty && this.dirtyEffectCount++; }
    remove(t) { let n = t.zone, o = this.queues.get(n); o.has(t) && (o.delete(t), t.dirty && this.dirtyEffectCount--); }
    enqueue(t) { let n = t.zone; this.queues.has(n) || this.queues.set(n, new Set); let o = this.queues.get(n); o.has(t) || o.add(t); }
    flush() { for (; this.dirtyEffectCount > 0;) {
        let t = !1;
        for (let [n, o] of this.queues)
            n === null ? t ||= this.flushQueue(o) : t ||= n.run(() => this.flushQueue(o));
        t || (this.dirtyEffectCount = 0);
    } }
    flushQueue(t) { let n = !1; for (let o of t)
        o.dirty && (this.dirtyEffectCount--, n = !0, o.run()); return n; }
};
import { Subject as ed, Subscription as td } from "rxjs";
import { setActiveConsumer as Nh } from "@angular/core/primitives/signals";
import { map as BM } from "rxjs/operators";
var Un = { JSACTION: "jsaction" };
function ct(e) { return { toString: e }.toString(); }
var Wn = "__annotations__", zn = "__parameters__", Qn = "__prop__metadata__";
function zr(e, t, n, o, r) { return ct(() => { let i = nd(t); function s(...a) { if (this instanceof s)
    return i.call(this, ...a), this; let c = new s(...a); return function (u) { return r && r(u, ...a), (u.hasOwnProperty(Wn) ? u[Wn] : Object.defineProperty(u, Wn, { value: [] })[Wn]).push(c), u; }; } return n && (s.prototype = Object.create(n.prototype)), s.prototype.ngMetadataName = e, s.annotationCls = s, s; }); }
function nd(e) { return function (...n) { if (e) {
    let o = e(...n);
    for (let r in o)
        this[r] = o[r];
} }; }
function Do(e, t, n) { return ct(() => { let o = nd(t); function r(...i) { if (this instanceof r)
    return o.apply(this, i), this; let s = new r(...i); return a.annotation = s, a; function a(c, l, u) { let d = c.hasOwnProperty(zn) ? c[zn] : Object.defineProperty(c, zn, { value: [] })[zn]; for (; d.length <= u;)
    d.push(null); return (d[u] = d[u] || []).push(s), c; } } return r.prototype.ngMetadataName = e, r.annotationCls = r, r; }); }
function Tt(e, t, n, o) { return ct(() => { let r = nd(t); function i(...s) { if (this instanceof i)
    return r.apply(this, s), this; let a = new i(...s); function c(l, u) { if (l === void 0)
    throw new Error("Standard Angular field decorators are not supported in JIT mode."); let d = l.constructor, f = d.hasOwnProperty(Qn) ? d[Qn] : Object.defineProperty(d, Qn, { value: {} })[Qn]; f[u] = f.hasOwnProperty(u) && f[u] || [], f[u].unshift(a); } return c; } return n && (i.prototype = Object.create(n.prototype)), i.prototype.ngMetadataName = e, i.annotationCls = i, i; }); }
var Lg = kn(Do("Inject", e => ({ token: e })), -1), Fg = kn(Do("Optional"), 8), jg = kn(Do("Self"), 2), Vg = kn(Do("SkipSelf"), 4), Hg = kn(Do("Host"), 1);
function ne(e) { let t = Re.ng; if (t && t.\u0275compilerFacade)
    return t.\u0275compilerFacade; throw new Error("JIT compiler unavailable"); }
var wh = { \u0275\u0275defineInjectable: F, \u0275\u0275defineInjector: Ko, \u0275\u0275inject: de, \u0275\u0275invalidFactoryDep: Ai, resolveForwardRef: O }, Bg = Function;
function yr(e) { return typeof e == "function"; }
var $M = /^function\s+\S+\(\)\s*{[\s\S]+\.apply\(this,\s*(arguments|(?:[^()]+\(\[\],)?[^()]+\(arguments\).*)\)/, UM = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{/, qM = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(/, GM = /^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(\)\s*{[^}]*super\(\.\.\.arguments\)/;
function WM(e) { return $M.test(e) || GM.test(e) || UM.test(e) && !qM.test(e); }
var gs = class {
    _reflect;
    constructor(t) { this._reflect = t || Re.Reflect; }
    factory(t) { return (...n) => new t(...n); }
    _zipTypesAndAnnotations(t, n) { let o; typeof t > "u" ? o = nr(n.length) : o = nr(t.length); for (let r = 0; r < o.length; r++)
        typeof t > "u" ? o[r] = [] : t[r] && t[r] != Object ? o[r] = [t[r]] : o[r] = [], n && n[r] != null && (o[r] = o[r].concat(n[r])); return o; }
    _ownParameters(t, n) { let o = t.toString(); if (WM(o))
        return null; if (t.parameters && t.parameters !== n.parameters)
        return t.parameters; let r = t.ctorParameters; if (r && r !== n.ctorParameters) {
        let a = typeof r == "function" ? r() : r, c = a.map(u => u && u.type), l = a.map(u => u && _l(u.decorators));
        return this._zipTypesAndAnnotations(c, l);
    } let i = t.hasOwnProperty(zn) && t[zn], s = this._reflect && this._reflect.getOwnMetadata && this._reflect.getOwnMetadata("design:paramtypes", t); return s || i ? this._zipTypesAndAnnotations(s, i) : nr(t.length); }
    parameters(t) { if (!yr(t))
        return []; let n = Ki(t), o = this._ownParameters(t, n); return !o && n !== Object && (o = this.parameters(n)), o || []; }
    _ownAnnotations(t, n) { if (t.annotations && t.annotations !== n.annotations) {
        let o = t.annotations;
        return typeof o == "function" && o.annotations && (o = o.annotations), o;
    } return t.decorators && t.decorators !== n.decorators ? _l(t.decorators) : t.hasOwnProperty(Wn) ? t[Wn] : null; }
    annotations(t) { if (!yr(t))
        return []; let n = Ki(t), o = this._ownAnnotations(t, n) || []; return (n !== Object ? this.annotations(n) : []).concat(o); }
    _ownPropMetadata(t, n) { if (t.propMetadata && t.propMetadata !== n.propMetadata) {
        let o = t.propMetadata;
        return typeof o == "function" && o.propMetadata && (o = o.propMetadata), o;
    } if (t.propDecorators && t.propDecorators !== n.propDecorators) {
        let o = t.propDecorators, r = {};
        return Object.keys(o).forEach(i => { r[i] = _l(o[i]); }), r;
    } return t.hasOwnProperty(Qn) ? t[Qn] : null; }
    propMetadata(t) { if (!yr(t))
        return {}; let n = Ki(t), o = {}; if (n !== Object) {
        let i = this.propMetadata(n);
        Object.keys(i).forEach(s => { o[s] = i[s]; });
    } let r = this._ownPropMetadata(t, n); return r && Object.keys(r).forEach(i => { let s = []; o.hasOwnProperty(i) && s.push(...o[i]), s.push(...r[i]), o[i] = s; }), o; }
    ownPropMetadata(t) { return yr(t) ? this._ownPropMetadata(t, Ki(t)) || {} : {}; }
    hasLifecycleHook(t, n) { return t instanceof Bg && n in t.prototype; }
};
function _l(e) { return e ? e.map(t => { let o = t.type.annotationCls, r = t.args ? t.args : []; return new o(...r); }) : []; }
function Ki(e) { let t = e.prototype ? Object.getPrototypeOf(e.prototype) : null; return (t ? t.constructor : null) || Object; }
var ms = class {
    previousValue;
    currentValue;
    firstChange;
    constructor(t, n, o) { this.previousValue = t, this.currentValue = n, this.firstChange = o; }
    isFirstChange() { return this.firstChange; }
};
function $g(e, t, n, o) { t !== null ? t.applyValueToInputSignal(t, o) : e[n] = o; }
var Ug = (() => { let e = () => qg; return e.ngInherit = !0, e; })();
function qg(e) { return e.type.prototype.ngOnChanges && (e.setInput = QM), zM; }
function zM() { let e = Wg(this), t = e?.current; if (t) {
    let n = e.previous;
    if (n === Pe)
        e.previous = t;
    else
        for (let o in t)
            n[o] = t[o];
    e.current = null, this.ngOnChanges(t);
} }
function QM(e, t, n, o, r) { let i = this.declaredInputs[o], s = Wg(e) || ZM(e, { previous: Pe, current: null }), a = s.current || (s.current = {}), c = s.previous, l = c[i]; a[i] = new ms(l && l.currentValue, n, c === Pe), $g(e, t, r, n); }
var Gg = "__ngSimpleChanges__";
function Wg(e) { return e[Gg] || null; }
function ZM(e, t) { return e[Gg] = t; }
var _h = [];
var j = function (e, t = null, n) { for (let o = 0; o < _h.length; o++) {
    let r = _h[o];
    r(e, t, n);
} };
function YM(e, t, n) { let { ngOnChanges: o, ngOnInit: r, ngDoCheck: i } = t.type.prototype; if (o) {
    let s = qg(t);
    (n.preOrderHooks ??= []).push(e, s), (n.preOrderCheckHooks ??= []).push(e, s);
} r && (n.preOrderHooks ??= []).push(0 - e, r), i && ((n.preOrderHooks ??= []).push(e, i), (n.preOrderCheckHooks ??= []).push(e, i)); }
function zg(e, t) { for (let n = t.directiveStart, o = t.directiveEnd; n < o; n++) {
    let i = e.data[n].type.prototype, { ngAfterContentInit: s, ngAfterContentChecked: a, ngAfterViewInit: c, ngAfterViewChecked: l, ngOnDestroy: u } = i;
    s && (e.contentHooks ??= []).push(-n, s), a && ((e.contentHooks ??= []).push(n, a), (e.contentCheckHooks ??= []).push(n, a)), c && (e.viewHooks ??= []).push(-n, c), l && ((e.viewHooks ??= []).push(n, l), (e.viewCheckHooks ??= []).push(n, l)), u != null && (e.destroyHooks ??= []).push(n, u);
} }
function is(e, t, n) { Qg(e, t, 3, n); }
function ss(e, t, n, o) { (e[M] & 3) === n && Qg(e, t, n, o); }
function Sl(e, t) { let n = e[M]; (n & 3) === t && (n &= 16383, n += 1, e[M] = n); }
function Qg(e, t, n, o) { let r = o !== void 0 ? e[on] & 65535 : 0, i = o ?? -1, s = t.length - 1, a = 0; for (let c = r; c < s; c++)
    if (typeof t[c + 1] == "number") {
        if (a = t[c], o != null && a >= o)
            break;
    }
    else
        t[c] < 0 && (e[on] += 65536), (a < i || i == -1) && (KM(e, n, t, c), e[on] = (e[on] & 4294901760) + c + 2), c++; }
function Sh(e, t) { j(4, e, t); let n = A(null); try {
    t.call(e);
}
finally {
    A(n), j(5, e, t);
} }
function KM(e, t, n, o) { let r = n[o] < 0, i = n[o + 1], s = r ? -n[o] : n[o], a = e[s]; r ? e[M] >> 14 < e[on] >> 16 && (e[M] & 3) === t && (e[M] += 16384, Sh(a, i)) : Sh(a, i); }
var Xn = -1, gn = class {
    factory;
    name;
    injectImpl;
    resolving = !1;
    canSeeViewProviders;
    multi;
    componentProviders;
    index;
    providerFactory;
    constructor(t, n, o, r) { this.factory = t, this.name = r, this.canSeeViewProviders = n, this.injectImpl = o; }
};
function Ws(e) { return e != null && typeof e == "object" && (e.insertBeforeIndex === null || typeof e.insertBeforeIndex == "number" || Array.isArray(e.insertBeforeIndex)); }
function Zg(e) { return !!(e.type & 128); }
function JM(e) { return (e.flags & 8) !== 0; }
function XM(e) { return (e.flags & 16) !== 0; }
function eN(e, t, n) { let o = 0; for (; o < n.length;) {
    let r = n[o];
    if (typeof r == "number") {
        if (r !== 0)
            break;
        o++;
        let i = n[o++], s = n[o++], a = n[o++];
        e.setAttribute(t, s, a, i);
    }
    else {
        let i = r, s = n[++o];
        tN(i) ? e.setProperty(t, i, s) : e.setAttribute(t, i, s), o++;
    }
} return o; }
function Yg(e) { return e === 3 || e === 4 || e === 6; }
function tN(e) { return e.charCodeAt(0) === 64; }
function ao(e, t) { if (!(t === null || t.length === 0))
    if (e === null || e.length === 0)
        e = t.slice();
    else {
        let n = -1;
        for (let o = 0; o < t.length; o++) {
            let r = t[o];
            typeof r == "number" ? n = r : n === 0 || (n === -1 || n === 2 ? bh(e, n, r, null, t[++o]) : bh(e, n, r, null, null));
        }
    } return e; }
function bh(e, t, n, o, r) { let i = 0, s = e.length; if (t === -1)
    s = -1;
else
    for (; i < e.length;) {
        let a = e[i++];
        if (typeof a == "number") {
            if (a === t) {
                s = -1;
                break;
            }
            else if (a > t) {
                s = i - 1;
                break;
            }
        }
    } for (; i < e.length;) {
    let a = e[i];
    if (typeof a == "number")
        break;
    if (a === n) {
        r !== null && (e[i + 1] = r);
        return;
    }
    i++, r !== null && i++;
} s !== -1 && (e.splice(s, 0, t), i = s + 1), e.splice(i++, 0, n), r !== null && e.splice(i++, 0, r); }
function Kg(e) { return e !== Xn; }
function ys(e) { return e & 32767; }
function nN(e) { return e >> 16; }
function vs(e, t) { let n = nN(e), o = t; for (; n > 0;)
    o = o[nn], n--; return o; }
var eu = !0;
function Es(e) { let t = eu; return eu = e, t; }
var oN = 256, Jg = oN - 1, Xg = 5, rN = 0, at = {};
function iN(e, t, n) { let o; typeof n == "string" ? o = n.charCodeAt(0) || 0 : n.hasOwnProperty(en) && (o = n[en]), o == null && (o = n[en] = rN++); let r = o & Jg, i = 1 << r; t.data[e + (r >> Xg)] |= i; }
function Is(e, t) { let n = em(e, t); if (n !== -1)
    return n; let o = t[y]; o.firstCreatePass && (e.injectorIndex = t.length, bl(o.data, e), bl(t, null), bl(o.blueprint, null)); let r = od(e, t), i = e.injectorIndex; if (Kg(r)) {
    let s = ys(r), a = vs(r, t), c = a[y].data;
    for (let l = 0; l < 8; l++)
        t[i + l] = a[s + l] | c[s + l];
} return t[i + 8] = r, i; }
function bl(e, t) { e.push(0, 0, 0, 0, 0, 0, 0, 0, t); }
function em(e, t) { return e.injectorIndex === -1 || e.parent && e.parent.injectorIndex === e.injectorIndex || t[e.injectorIndex + 8] === null ? -1 : e.injectorIndex; }
function od(e, t) { if (e.parent && e.parent.injectorIndex !== -1)
    return e.parent.injectorIndex; let n = 0, o = null, r = t; for (; r !== null;) {
    if (o = sm(r), o === null)
        return Xn;
    if (n++, r = r[nn], o.injectorIndex !== -1)
        return o.injectorIndex | n << 16;
} return Xn; }
function tu(e, t, n) { iN(e, t, n); }
function sN(e, t) { if (t === "class")
    return e.classes; if (t === "style")
    return e.styles; let n = e.attrs; if (n) {
    let o = n.length, r = 0;
    for (; r < o;) {
        let i = n[r];
        if (Yg(i))
            break;
        if (i === 0)
            r = r + 2;
        else if (typeof i == "number")
            for (r++; r < o && typeof n[r] == "string";)
                r++;
        else {
            if (i === t)
                return n[r + 1];
            r = r + 2;
        }
    }
} return null; }
function tm(e, t, n) { if (n & 8 || e !== void 0)
    return e; Ri(t, "NodeInjector"); }
function nm(e, t, n, o) { if (n & 8 && o === void 0 && (o = null), (n & 3) === 0) {
    let r = e[W], i = Ie(void 0);
    try {
        return r ? r.get(t, o, n & 8) : Pc(t, o, n & 8);
    }
    finally {
        Ie(i);
    }
} return tm(o, t, n); }
function om(e, t, n, o = 0, r) { if (e !== null) {
    if (t[M] & 2048 && !(o & 2)) {
        let s = uN(e, t, n, o, at);
        if (s !== at)
            return s;
    }
    let i = rm(e, t, n, o, at);
    if (i !== at)
        return i;
} return nm(t, n, o, r); }
function rm(e, t, n, o, r) { let i = cN(n); if (typeof i == "function") {
    if (!ml(t, e, o))
        return o & 1 ? tm(r, n, o) : nm(t, n, o, r);
    try {
        let s;
        if (s = i(o), s == null && !(o & 8))
            Ri(n);
        else
            return s;
    }
    finally {
        yl();
    }
}
else if (typeof i == "number") {
    let s = null, a = em(e, t), c = Xn, l = o & 1 ? t[J][se] : null;
    for ((a === -1 || o & 4) && (c = a === -1 ? od(e, t) : t[a + 8], c === Xn || !Ah(o, !1) ? a = -1 : (s = t[y], a = ys(c), t = vs(c, t))); a !== -1;) {
        let u = t[y];
        if (Rh(i, a, u.data)) {
            let d = aN(a, t, n, s, o, l);
            if (d !== at)
                return d;
        }
        c = t[a + 8], c !== Xn && Ah(o, t[y].data[a + 8] === l) && Rh(i, a, t) ? (s = u, a = ys(c), t = vs(c, t)) : a = -1;
    }
} return r; }
function aN(e, t, n, o, r, i) { let s = t[y], a = s.data[e + 8], c = o == null ? we(a) && eu : o != s && (a.type & 3) !== 0, l = r & 1 && i === a, u = as(a, s, n, c, l); return u !== null ? Ar(t, s, u, a, r) : at; }
function as(e, t, n, o, r) { let i = e.providerIndexes, s = t.data, a = i & 1048575, c = e.directiveStart, l = e.directiveEnd, u = i >> 20, d = o ? a : a + u, f = r ? a + u : l; for (let p = d; p < f; p++) {
    let h = s[p];
    if (p < c && n === h || p >= c && h.type === n)
        return p;
} if (r) {
    let p = s[c];
    if (p && _e(p) && p.type === n)
        return c;
} return null; }
function Ar(e, t, n, o, r) { let i = e[n], s = t.data; if (i instanceof gn) {
    let a = i;
    if (a.resolving) {
        let p = De(s[n]);
        throw xc(p);
    }
    let c = Es(a.canSeeViewProviders);
    a.resolving = !0;
    let l = s[n].type || s[n], u, d = a.injectImpl ? Ie(a.injectImpl) : null, f = ml(e, o, 0);
    try {
        i = e[n] = a.factory(void 0, r, s, e, o), t.firstCreatePass && n >= o.directiveStart && YM(n, s[n], t);
    }
    finally {
        d !== null && Ie(d), Es(c), a.resolving = !1, yl();
    }
} return i; }
function cN(e) { if (typeof e == "string")
    return e.charCodeAt(0) || 0; let t = e.hasOwnProperty(en) ? e[en] : void 0; return typeof t == "number" ? t >= 0 ? t & Jg : lN : t; }
function Rh(e, t, n) { let o = 1 << e; return !!(n[t + (e >> Xg)] & o); }
function Ah(e, t) { return !(e & 2) && !(e & 1 && t); }
var $t = class {
    _tNode;
    _lView;
    constructor(t, n) { this._tNode = t, this._lView = n; }
    get(t, n, o) { return om(this._tNode, this._lView, t, Yt(o), n); }
};
function lN() { return new $t(_(), g()); }
function im(e) { return ct(() => { let t = e.prototype.constructor, n = t[Je] || nu(t), o = Object.prototype, r = Object.getPrototypeOf(e.prototype).constructor; for (; r && r !== o;) {
    let i = r[Je] || nu(r);
    if (i && i !== n)
        return i;
    r = Object.getPrototypeOf(r);
} return i => new i; }); }
function nu(e) { return Zo(e) ? () => { let t = nu(O(e)); return t && t(); } : kt(e); }
function uN(e, t, n, o, r) { let i = e, s = t; for (; i !== null && s !== null && s[M] & 2048 && !tt(s);) {
    let a = rm(i, s, n, o | 2, at);
    if (a !== at)
        return a;
    let c = i.parent;
    if (!c) {
        let l = s[qc];
        if (l) {
            let u = l.get(n, at, o);
            if (u !== at)
                return u;
        }
        c = sm(s), s = s[nn];
    }
    i = c;
} return r; }
function sm(e) { let t = e[y], n = t.type; return n === 2 ? t.declTNode : n === 1 ? e[se] : null; }
function zs(e) { return sN(_(), e); }
var am = Do("Attribute", e => ({ attributeName: e, __NG_ELEMENT_ID__: () => zs(e) })), Oh = null;
function rd() { return Oh = Oh || new gs; }
function Qs(e) { return cm(rd().parameters(e)); }
function cm(e) { return e.map(t => dN(t)); }
function dN(e) { let t = { token: null, attribute: null, host: !1, optional: !1, self: !1, skipSelf: !1 }; if (Array.isArray(e) && e.length > 0)
    for (let n = 0; n < e.length; n++) {
        let o = e[n];
        if (o === void 0)
            continue;
        let r = Object.getPrototypeOf(o);
        if (o instanceof Fg || r.ngMetadataName === "Optional")
            t.optional = !0;
        else if (o instanceof Vg || r.ngMetadataName === "SkipSelf")
            t.skipSelf = !0;
        else if (o instanceof jg || r.ngMetadataName === "Self")
            t.self = !0;
        else if (o instanceof Hg || r.ngMetadataName === "Host")
            t.host = !0;
        else if (o instanceof Lg)
            t.token = o.token;
        else if (o instanceof am) {
            if (o.attributeName === void 0)
                throw new T(204, !1);
            t.attribute = o.attributeName;
        }
        else
            t.token = o;
    }
else
    e === void 0 || Array.isArray(e) && e.length === 0 ? t.token = null : t.token = e; return t; }
function fN(e, t) { let n = null, o = null; e.hasOwnProperty(On) || Object.defineProperty(e, On, { get: () => (n === null && (n = ne({ usage: 0, kind: "injectable", type: e }).compileInjectable(wh, `ng:///${e.name}/\u0275prov.js`, mN(e, t))), n) }), e.hasOwnProperty(Je) || Object.defineProperty(e, Je, { get: () => { if (o === null) {
        let r = ne({ usage: 0, kind: "injectable", type: e });
        o = r.compileFactory(wh, `ng:///${e.name}/\u0275fac.js`, { name: e.name, type: e, typeArgumentCount: 0, deps: Qs(e), target: r.FactoryTarget.Injectable });
    } return o; }, configurable: !0 }); }
var pN = P({ provide: String, useValue: P });
function kh(e) { return e.useClass !== void 0; }
function hN(e) { return pN in e; }
function xh(e) { return e.useFactory !== void 0; }
function gN(e) { return e.useExisting !== void 0; }
function mN(e, t) { let n = t || { providedIn: null }, o = { name: e.name, type: e, typeArgumentCount: 0, providedIn: n.providedIn }; return (kh(n) || xh(n)) && n.deps !== void 0 && (o.deps = cm(n.deps)), kh(n) ? o.useClass = n.useClass : hN(n) ? o.useValue = n.useValue : xh(n) ? o.useFactory = n.useFactory : gN(n) && (o.useExisting = n.useExisting), o; }
var yN = zr("Injectable", void 0, void 0, void 0, (e, t) => fN(e, t));
function vN() { return To(_(), g()); }
function To(e, t) { return new Qr(ce(e, t)); }
var Qr = (() => { class e {
    nativeElement;
    constructor(n) { this.nativeElement = n; }
    static __NG_ELEMENT_ID__ = vN;
} return e; })();
function lm(e) { return e instanceof Qr ? e.nativeElement : e; }
function EN() { return this._results[Symbol.iterator](); }
var Ds = class {
    _emitDistinctChangesOnly;
    dirty = !0;
    _onDirty = void 0;
    _results = [];
    _changesDetected = !1;
    _changes = void 0;
    length = 0;
    first = void 0;
    last = void 0;
    get changes() { return this._changes ??= new ed; }
    constructor(t = !1) { this._emitDistinctChangesOnly = t; }
    get(t) { return this._results[t]; }
    map(t) { return this._results.map(t); }
    filter(t) { return this._results.filter(t); }
    find(t) { return this._results.find(t); }
    reduce(t, n) { return this._results.reduce(t, n); }
    forEach(t) { this._results.forEach(t); }
    some(t) { return this._results.some(t); }
    toArray() { return this._results.slice(); }
    toString() { return this._results.toString(); }
    reset(t, n) { this.dirty = !1; let o = Be(t); (this._changesDetected = !nh(this._results, o, n)) && (this._results = o, this.length = o.length, this.last = o[this.length - 1], this.first = o[0]); }
    notifyOnChanges() { this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly) && this._changes.next(this); }
    onDirty(t) { this._onDirty = t; }
    setDirty() { this.dirty = !0, this._onDirty?.(); }
    destroy() { this._changes !== void 0 && (this._changes.complete(), this._changes.unsubscribe()); }
    [Symbol.iterator] = EN;
}, Co = "ngSkipHydration", IN = "ngskiphydration";
function id(e) { let t = e.mergedAttrs; if (t === null)
    return !1; for (let n = 0; n < t.length; n += 2) {
    let o = t[n];
    if (typeof o == "number")
        return !1;
    if (typeof o == "string" && o.toLowerCase() === IN)
        return !0;
} return !1; }
function um(e) { return e.hasAttribute(Co); }
function Or(e) { return (e.flags & 128) === 128; }
function Mo(e) { if (Or(e))
    return !0; let t = e.parent; for (; t;) {
    if (Or(e) || id(t))
        return !0;
    t = t.parent;
} return !1; }
function dm(e) { return Or(e) || id(e) || Mo(e); }
var Zs = (function (e) { return e[e.OnPush = 0] = "OnPush", e[e.Default = 1] = "Default", e; })(Zs || {}), Ys = new Map, DN = 0;
function TN() { return DN++; }
function CN(e) { Ys.set(e[Ln], e); }
function fm(e) { return Ys.get(e) || null; }
function ou(e) { Ys.delete(e[Ln]); }
function MN() { return Ys; }
var Ts = class {
    lViewId;
    nodeIndex;
    native;
    component;
    directives;
    localRefs;
    get lView() { return fm(this.lViewId); }
    constructor(t, n, o) { this.lViewId = t, this.nodeIndex = n, this.native = o; }
};
function Se(e) { let t = cs(e); if (t) {
    if (X(t)) {
        let n = t, o, r, i;
        if (hm(e)) {
            if (o = _N(n, e), o == -1)
                throw new Error("The provided component was not found in the application");
            r = e;
        }
        else if (NN(e)) {
            if (o = SN(n, e), o == -1)
                throw new Error("The provided directive was not found in the application");
            i = gm(o, n);
        }
        else if (o = Lh(n, e), o == -1)
            return null;
        let s = k(n[o]), a = cs(s), c = a && !Array.isArray(a) ? a : Ph(n, o, s);
        if (r && c.component === void 0 && (c.component = r, je(c.component, c)), i && c.directives === void 0) {
            c.directives = i;
            for (let l = 0; l < i.length; l++)
                je(i[l], c);
        }
        je(c.native, c), t = c;
    }
}
else {
    let n = e, o = n;
    for (; o = o.parentNode;) {
        let r = cs(o);
        if (r) {
            let i = Array.isArray(r) ? r : r.lView;
            if (!i)
                return null;
            let s = Lh(i, n);
            if (s >= 0) {
                let a = k(i[s]), c = Ph(i, s, a);
                je(a, c), t = c;
                break;
            }
        }
    }
} return t || null; }
function Ph(e, t, n) { return new Ts(e[Ln], t, n); }
var ru = "__ngContext__";
function je(e, t) { X(t) ? (e[ru] = t[Ln], CN(t)) : e[ru] = t; }
function cs(e) { let t = e[ru]; return typeof t == "number" ? fm(t) : t || null; }
function pm(e) { let t = cs(e); return t ? X(t) ? t : t.lView : null; }
function hm(e) { return e && e.constructor && e.constructor.\u0275cmp; }
function NN(e) { return e && e.constructor && e.constructor.\u0275dir; }
function Lh(e, t) { let n = e[y]; for (let o = I; o < n.bindingStartIndex; o++)
    if (k(e[o]) === t)
        return o; return -1; }
function wN(e) { if (e.child)
    return e.child; if (e.next)
    return e.next; for (; e.parent && !e.parent.next;)
    e = e.parent; return e.parent && e.parent.next; }
function _N(e, t) { let n = e[y].components; if (n)
    for (let o = 0; o < n.length; o++) {
        let r = n[o];
        if (ge(r, e)[V] === t)
            return r;
    }
else if (ge(I, e)[V] === t)
    return I; return -1; }
function SN(e, t) { let n = e[y].firstChild; for (; n;) {
    let o = n.directiveStart, r = n.directiveEnd;
    for (let i = o; i < r; i++)
        if (e[i] === t)
            return n.index;
    n = wN(n);
} return -1; }
function gm(e, t) { let n = t[y].data[e]; if (n.directiveStart === 0)
    return x; let o = []; for (let r = n.directiveStart; r < n.directiveEnd; r++) {
    let i = t[r];
    hm(i) || o.push(i);
} return o; }
function bN(e, t) { let n = t[y].data[e]; return we(n) ? t[n.directiveStart + n.componentOffset] : null; }
function RN(e, t) { let n = e[y].data[t]; if (n && n.localNames) {
    let o = {}, r = n.index + 1;
    for (let i = 0; i < n.localNames.length; i += 2)
        o[n.localNames[i]] = e[r], r++;
    return o;
} return null; }
function mm(e) { return vm(e[Pt]); }
function ym(e) { return vm(e[fe]); }
function vm(e) { for (; e !== null && !Y(e);)
    e = e[fe]; return e; }
function Fh(e) { let t = Se(e); if (t === null)
    return null; if (t.component === void 0) {
    let n = t.lView;
    if (n === null)
        return null;
    t.component = bN(t.nodeIndex, n);
} return t.component; }
function AN(e) { BN(e); let t = Se(e), n = t ? t.lView : null; return n === null ? null : n[V]; }
function ON(e) { let t = Se(e), n = t ? t.lView : null; if (n === null)
    return null; let o; for (; n[y].type === 2 && (o = dt(n));)
    n = o; return tt(n) ? null : n[V]; }
function kN(e) { let t = Se(e), n = t ? t.lView : null; if (n === null)
    return ie.NULL; let o = n[y].data[t.nodeIndex]; return new $t(o, n); }
function xN(e) { let t = Se(e), n = t ? t.lView : null; if (n === null)
    return []; let o = n[y], r = o.data[t.nodeIndex], i = [], s = r.providerIndexes & 1048575, a = r.directiveEnd; for (let c = s; c < a; c++) {
    let l = o.data[c];
    HN(l) && (l = l.type), i.push(l);
} return i; }
function PN(e) { if (e instanceof Text)
    return []; let t = Se(e), n = t ? t.lView : null; if (n === null)
    return []; let o = n[y], r = t.nodeIndex; return o?.data[r] ? (t.directives === void 0 && (t.directives = gm(r, n)), t.directives === null ? [] : [...t.directives]) : []; }
var Em = (function (e) { return e.Angular = "angular", e.ACX = "acx", e.Wiz = "wiz", e; })(Em || {}), Im = (function (e) { return e[e.Default = 0] = "Default", e[e.OnPush = 1] = "OnPush", e; })(Im || {}), Dm = (function (e) { return e[e.Emulated = 0] = "Emulated", e[e.None = 1] = "None", e; })(Dm || {});
function LN(e) { let t = Se(e); if (t === null)
    return {}; if (t.localRefs === void 0) {
    let n = t.lView;
    if (n === null)
        return {};
    t.localRefs = RN(n, t.nodeIndex);
} return t.localRefs || {}; }
function FN(e) { return Se(e).native; }
function jN(e) { let t = Se(e), n = t === null ? null : t.lView; if (n === null)
    return []; let o = n[y], r = n[xt], i = o.cleanup, s = []; if (i && r)
    for (let a = 0; a < i.length;) {
        let c = i[a++], l = i[a++];
        if (typeof c == "string") {
            let u = c, d = k(n[l]), f = r[i[a++]], p = i[a++], h = typeof p == "boolean" || p >= 0 ? "dom" : "output", m = typeof p == "boolean" ? p : !1;
            e == d && s.push({ element: e, name: u, callback: f, useCapture: m, type: h });
        }
    } return s.sort(VN), s; }
function VN(e, t) { return e.name == t.name ? 0 : e.name < t.name ? -1 : 1; }
function HN(e) { return e.type !== void 0 && e.declaredInputs !== void 0 && e.resolveHostDirectives !== void 0; }
function BN(e) { if (typeof Element < "u" && !(e instanceof Element))
    throw new Error("Expecting instance of DOM Element"); }
var iu;
function $N(e) { iu = e; }
function Ct() { if (iu !== void 0)
    return iu; if (typeof document < "u")
    return document; throw new T(210, !1); }
var Mt = new C("", { providedIn: "root", factory: () => UN }), UN = "ng", sd = new C(""), qN = new C("", { providedIn: "platform", factory: () => "unknown" }), GN = new C(""), WN = new C(""), zN = new C("", { providedIn: "root", factory: () => Ct().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null }), Tm = { breakpoints: [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840], placeholderResolution: 30, disableImageSizeWarning: !1, disableImageLazyLoadWarning: !1 }, QN = new C("", { providedIn: "root", factory: () => Tm });
function ZN(e) { return e; }
function YN() { let e = new Cn; return (typeof ngServerMode > "u" || !ngServerMode) && (e.store = Cm(Ct(), E(Mt))), e; }
var Cn = (() => { class e {
    static \u0275prov = F({ token: e, providedIn: "root", factory: YN });
    store = {};
    onSerializeCallbacks = {};
    get(n, o) { return this.store[n] !== void 0 ? this.store[n] : o; }
    set(n, o) { this.store[n] = o; }
    remove(n) { delete this.store[n]; }
    hasKey(n) { return this.store.hasOwnProperty(n); }
    get isEmpty() { return Object.keys(this.store).length === 0; }
    onSerialize(n, o) { this.onSerializeCallbacks[n] = o; }
    toJson() { for (let n in this.onSerializeCallbacks)
        if (this.onSerializeCallbacks.hasOwnProperty(n))
            try {
                this.store[n] = this.onSerializeCallbacks[n]();
            }
            catch (o) {
                console.warn("Exception in onSerialize callback: ", o);
            } return JSON.stringify(this.store).replace(/</g, "\\u003C"); }
} return e; })();
function Cm(e, t) { let n = e.getElementById(t + "-state"); if (n?.textContent)
    try {
        return JSON.parse(n.textContent);
    }
    catch (o) {
        console.warn("Exception while restoring TransferState for app " + t, o);
    } return {}; }
var ad = "h", cd = "b", Mm = "f", Nm = "n", Zr = "e", Ks = "t", No = "c", Yr = "x", Et = "r", Js = "i", Kr = "n", wo = "d", Xs = "l", ea = "di", Jr = "s", ld = "p", ta = "t", Mn = new C(""), wm = !1, ud = new C("", { providedIn: "root", factory: () => wm }), dd = new C(""), na = new C(""), fd = !1, pd = new C(""), Xr = new C("", { providedIn: "root", factory: () => new Map }), KN = new C("");
var Cs = { passive: !0, capture: !0 }, Rl = new WeakMap, Al = new WeakMap, Zn = new WeakMap, Ms = ["click", "keydown"], Ns = ["mouseenter", "mouseover", "focusin"], qn = null, Ol = 0, kr = class {
    callbacks = new Set;
    listener = () => { for (let t of this.callbacks)
        t(); };
};
function _m(e, t) { let n = Al.get(e); if (!n) {
    n = new kr, Al.set(e, n);
    for (let o of Ms)
        e.addEventListener(o, n.listener, Cs);
} return n.callbacks.add(t), () => { let { callbacks: o, listener: r } = n; if (o.delete(t), o.size === 0) {
    Al.delete(e);
    for (let i of Ms)
        e.removeEventListener(i, r, Cs);
} }; }
function Sm(e, t) { let n = Rl.get(e); if (!n) {
    n = new kr, Rl.set(e, n);
    for (let o of Ns)
        e.addEventListener(o, n.listener, Cs);
} return n.callbacks.add(t), () => { let { callbacks: o, listener: r } = n; if (o.delete(t), o.size === 0) {
    for (let i of Ns)
        e.removeEventListener(i, r, Cs);
    Rl.delete(e);
} }; }
function JN() { return new IntersectionObserver(e => { for (let t of e)
    t.isIntersecting && Zn.has(t.target) && Zn.get(t.target).listener(); }); }
function XN(e, t, n) { let o = Zn.get(e); return qn = qn || n(), o || (o = new kr, qn.observe(e), Zn.set(e, o), Ol++), o.callbacks.add(t), () => { Zn.has(e) && (o.callbacks.delete(t), o.callbacks.size === 0 && (qn?.unobserve(e), Zn.delete(e), Ol--), Ol === 0 && (qn?.disconnect(), qn = null)); }; }
var _o = "ngb";
function hd(e, t, n = null) { if (t.length === 0 || e.nodeType !== Node.ELEMENT_NODE)
    return; let o = e.getAttribute(Un.JSACTION), r = t.reduce((s, a) => (o?.indexOf(a) ?? -1) === -1 ? s + a + ":;" : s, ""); e.setAttribute(Un.JSACTION, `${o ?? ""}${r}`); let i = n ?? ""; i !== "" && r.length > 0 && e.setAttribute(_o, i); }
var bm = (e, t, n) => { let o = e, r = o.__jsaction_fns ?? new Map, i = r.get(t) ?? []; i.push(n), r.set(t, i), o.__jsaction_fns = r; }, gd = (e, t) => { let n = e, o = n.getAttribute(_o) ?? "", r = t.get(o) ?? new Set; r.has(n) || r.add(n), t.set(o, r); };
function ew(e, t) { if (e.length > 0) {
    let n = [];
    for (let r of e)
        t.has(r) && (n = [...n, ...t.get(r)]);
    new Set(n).forEach(md);
} }
var md = e => { e.removeAttribute(Un.JSACTION), e.removeAttribute(_o), e.__jsaction_fns = void 0; }, yd = new C("", { providedIn: "root", factory: () => ({}) });
function vd(e, t) { let n = t?.__jsaction_fns?.get(e.type); if (!(!n || !t?.isConnected))
    for (let o of n)
        o(e); }
var su = new Map;
function Rm(e, t) { return su.set(e, t), () => su.delete(e); }
var jh = !1, Am = (e, t, n, o) => { };
function tw(e, t, n, o) { Am(e, t, n, o); }
function Om() { jh || (Am = (e, t, n, o) => { let r = e[W].get(Mt); su.get(r)?.(t, n, o); }, jh = !0); }
var Nt = new C(""), km = (() => { class e {
    registry = new Map;
    cleanupFns = new Map;
    jsActionMap = E(Xr);
    contract = E(yd);
    add(n, o) { if (this.registry.set(n, o), this.awaitingCallbacks.has(n)) {
        let r = this.awaitingCallbacks.get(n);
        for (let i of r)
            i();
    } }
    get(n) { return this.registry.get(n) ?? null; }
    has(n) { return this.registry.has(n); }
    cleanup(n) { ew(n, this.jsActionMap); for (let o of n)
        this.registry.delete(o), this.jsActionMap.delete(o), this.invokeTriggerCleanupFns(o), this.hydrating.delete(o), this.awaitingCallbacks.delete(o); this.size === 0 && this.contract.instance?.cleanUp(); }
    get size() { return this.registry.size; }
    addCleanupFn(n, o) { let r = []; this.cleanupFns.has(n) && (r = this.cleanupFns.get(n)), r.push(o), this.cleanupFns.set(n, r); }
    invokeTriggerCleanupFns(n) { let o = this.cleanupFns.get(n) ?? []; for (let r of o)
        r(); this.cleanupFns.delete(n); }
    hydrating = new Map;
    awaitingCallbacks = new Map;
    awaitParentBlock(n, o) { let r = this.awaitingCallbacks.get(n) ?? []; r.push(o), this.awaitingCallbacks.set(n, r); }
    static \u0275prov = F({ token: e, providedIn: null, factory: () => new e });
} return e; })();
function So(e) { return (e.flags & 32) === 32; }
var xm = "__nghData__", oa = xm, Pm = "__nghDeferData__", ra = Pm;
function nw(e) { return e === xm || e === Pm; }
var eo = "ngh", Lm = "nghm", Fm = () => null;
function ow(e, t, n = !1) { let o = e.getAttribute(eo); if (o == null)
    return null; let [r, i] = o.split("|"); if (o = n ? i : r, !o)
    return null; let s = i ? `|${i}` : "", a = n ? r : s, c = {}; if (o !== "") {
    let u = t.get(Cn, null, { optional: !0 });
    u !== null && (c = u.get(oa, [])[Number(o)]);
} let l = { data: c, firstChild: e.firstChild ?? null }; return n && (l.firstChild = e, ia(l, 0, e.nextSibling)), a ? e.setAttribute(eo, a) : e.removeAttribute(eo), l; }
function jm() { Fm = ow; }
function Vm(e, t, n = !1) { return Fm(e, t, n); }
function Ed(e) { let t = e._lView; return t[y].type === 2 ? null : (tt(t) && (t = t[I]), t); }
function rw(e) { return e.textContent?.replace(/\s/gm, ""); }
function iw(e) { let t = Ct(), n = t.createNodeIterator(e, NodeFilter.SHOW_COMMENT, { acceptNode(i) { let s = rw(i); return s === "ngetn" || s === "ngtns" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } }), o, r = []; for (; o = n.nextNode();)
    r.push(o); for (let i of r)
    i.textContent === "ngetn" ? i.replaceWith(t.createTextNode("")) : i.remove(); }
var Hm = (function (e) { return e.Hydrated = "hydrated", e.Skipped = "skipped", e.Mismatched = "mismatched", e; })(Hm || {}), sw = "__ngDebugHydrationInfo__";
function aw(e) { return e[sw] ?? null; }
function ia(e, t, n) { e.segmentHeads ??= {}, e.segmentHeads[t] = n; }
function au(e, t) { return e.segmentHeads?.[t] ?? null; }
function sa(e) { return e.get(pd, !1, { optional: !0 }); }
function Bm(e, t) { let n = e.data, o = n[Zr]?.[t] ?? null; return o === null && n[No]?.[t] && (o = Id(e, t)), o; }
function cw(e, t) { return e.data[Zr]?.[t] !== void 0; }
function $m(e, t) { return e.data[No]?.[t] ?? null; }
function Id(e, t) { let n = $m(e, t) ?? [], o = 0; for (let r of n)
    o += r[Et] * (r[Yr] ?? 1); return o; }
function Um(e) { if (typeof e.disconnectedNodes > "u") {
    let t = e.data[wo];
    e.disconnectedNodes = t ? new Set(t) : null;
} return e.disconnectedNodes; }
function aa(e, t) { if (typeof e.disconnectedNodes > "u") {
    let n = e.data[wo];
    e.disconnectedNodes = n ? new Set(n) : null;
} return !!Um(e)?.has(t); }
function ca(e, t) { let n = e[ae]; return n !== null && !dr() && !So(t) && !aa(n, t.index - I); }
function Dd(e, t) { let n = t, o = e.corruptedTextNodes; n.textContent === "" ? o.set(n, "ngetn") : n.nextSibling?.nodeType === Node.TEXT_NODE && o.set(n, "ngtns"); }
function qm(e) { let t = []; return e !== null && (e.has(4) && t.push(...Ns), e.has(3) && t.push(...Ms)), t; }
function lw(e, t) { let n = t.get(Nt), r = t.get(Cn).get(ra, {}), i = !1, s = e, a = null, c = []; for (; !i && s;) {
    i = n.has(s);
    let l = n.hydrating.get(s);
    if (a === null && l != null) {
        a = l.promise;
        break;
    }
    c.unshift(s), s = r[s][ld];
} return { parentBlockPromise: a, hydrationQueue: c }; }
function uw(e) { let t = e.body.querySelectorAll("[jsaction]"), n = new Set, o = [Ns.join(":;"), Ms.join(":;")].join("|"); for (let r of t) {
    let i = r.getAttribute("jsaction"), s = r.getAttribute("ngb");
    i?.match(o) && s !== null && n.add(r);
} return n; }
function Gm(e, t) { let n = uw(e), o = t.get(Xr); for (let r of n)
    gd(r, o); }
var Wm = () => ({});
function dw(e) { let t = e.get(Cn, null, { optional: !0 }); return t !== null ? t.get(ra, {}) : {}; }
function zm() { Wm = dw; }
function fw(e) { return Wm(e); }
function pw(e) { return typeof e == "object" && e.trigger === 5; }
function hw(e) { return e[ta]?.find(n => pw(n))?.delay ?? null; }
function kl(e, t) { return e[ta]?.includes(t) ?? !1; }
function gw(e) { return { data: e, hydrate: { idle: kl(e, 0), immediate: kl(e, 1), timer: hw(e), viewport: kl(e, 2) } }; }
function Qm(e) { let t = fw(e), n = new Map; for (let o in t)
    n.set(o, gw(t[o])); return n; }
function xl(e) { return !!e && e.nodeType === Node.COMMENT_NODE && e.textContent?.trim() === Lm; }
function Vh(e) { for (; e && e.nodeType === Node.TEXT_NODE;)
    e = e.previousSibling; return e; }
function Zm(e) { for (let o of e.body.childNodes)
    if (xl(o))
        return; let t = Vh(e.body.previousSibling); if (xl(t))
    return; let n = Vh(e.head.lastChild); if (!xl(n))
    throw new T(-507, !1); }
function Ym(e, t) { let n = e.contentQueries; if (n !== null) {
    let o = A(null);
    try {
        for (let r = 0; r < n.length; r += 2) {
            let i = n[r], s = n[r + 1];
            if (s !== -1) {
                let a = e.data[s];
                fr(i), a.contentQueries(2, t[s], s);
            }
        }
    }
    finally {
        A(o);
    }
} }
function cu(e, t, n) { fr(0); let o = A(null); try {
    t(e, n);
}
finally {
    A(o);
} }
function Td(e, t, n) { if (Wc(t)) {
    let o = A(null);
    try {
        let r = t.directiveStart, i = t.directiveEnd;
        for (let s = r; s < i; s++) {
            let a = e.data[s];
            if (a.contentQueries) {
                let c = n[s];
                a.contentQueries(1, c, s);
            }
        }
    }
    finally {
        A(o);
    }
} }
var It = (function (e) { return e[e.Emulated = 0] = "Emulated", e[e.None = 2] = "None", e[e.ShadowDom = 3] = "ShadowDom", e; })(It || {}), Ji;
function Km() { if (Ji === void 0 && (Ji = null, Re.trustedTypes))
    try {
        Ji = Re.trustedTypes.createPolicy("angular", { createHTML: e => e, createScript: e => e, createScriptURL: e => e });
    }
    catch { } return Ji; }
function bo(e) { return Km()?.createHTML(e) || e; }
function mw(e) { return Km()?.createScriptURL(e) || e; }
var Xi;
function Cd() { if (Xi === void 0 && (Xi = null, Re.trustedTypes))
    try {
        Xi = Re.trustedTypes.createPolicy("angular#unsafe-bypass", { createHTML: e => e, createScript: e => e, createScriptURL: e => e });
    }
    catch { } return Xi; }
function Hh(e) { return Cd()?.createHTML(e) || e; }
function Bh(e) { return Cd()?.createScript(e) || e; }
function $h(e) { return Cd()?.createScriptURL(e) || e; }
var Dt = class {
    changingThisBreaksApplicationSecurity;
    constructor(t) { this.changingThisBreaksApplicationSecurity = t; }
    toString() { return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${_i})`; }
}, lu = class extends Dt {
    getTypeName() { return "HTML"; }
}, uu = class extends Dt {
    getTypeName() { return "Style"; }
}, du = class extends Dt {
    getTypeName() { return "Script"; }
}, fu = class extends Dt {
    getTypeName() { return "URL"; }
}, pu = class extends Dt {
    getTypeName() { return "ResourceURL"; }
};
function wt(e) { return e instanceof Dt ? e.changingThisBreaksApplicationSecurity : e; }
function Ro(e, t) { let n = Jm(e); if (n != null && n !== t) {
    if (n === "ResourceURL" && t === "URL")
        return !0;
    throw new Error(`Required a safe ${t}, got a ${n} (see ${_i})`);
} return n === t; }
function Jm(e) { return e instanceof Dt && e.getTypeName() || null; }
function yw(e) { return new lu(e); }
function vw(e) { return new uu(e); }
function Ew(e) { return new du(e); }
function Iw(e) { return new fu(e); }
function Dw(e) { return new pu(e); }
function Xm(e) { let t = new gu(e); return Tw() ? new hu(t) : t; }
var hu = class {
    inertDocumentHelper;
    constructor(t) { this.inertDocumentHelper = t; }
    getInertBodyElement(t) { t = "<body><remove></remove>" + t; try {
        let n = new window.DOMParser().parseFromString(bo(t), "text/html").body;
        return n === null ? this.inertDocumentHelper.getInertBodyElement(t) : (n.firstChild?.remove(), n);
    }
    catch {
        return null;
    } }
}, gu = class {
    defaultDoc;
    inertDocument;
    constructor(t) { this.defaultDoc = t, this.inertDocument = this.defaultDoc.implementation.createHTMLDocument("sanitization-inert"); }
    getInertBodyElement(t) { let n = this.inertDocument.createElement("template"); return n.innerHTML = bo(t), n; }
};
function Tw() { try {
    return !!new window.DOMParser().parseFromString(bo(""), "text/html");
}
catch {
    return !1;
} }
var Cw = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
function la(e) { return e = String(e), e.match(Cw) ? e : "unsafe:" + e; }
function _t(e) { let t = {}; for (let n of e.split(","))
    t[n] = !0; return t; }
function ei(...e) { let t = {}; for (let n of e)
    for (let o in n)
        n.hasOwnProperty(o) && (t[o] = !0); return t; }
var ey = _t("area,br,col,hr,img,wbr"), ty = _t("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"), ny = _t("rp,rt"), Mw = ei(ny, ty), Nw = ei(ty, _t("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")), ww = ei(ny, _t("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")), mu = ei(ey, Nw, ww, Mw), Md = _t("background,cite,href,itemtype,longdesc,poster,src,xlink:href"), _w = _t("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"), Sw = _t("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"), oy = ei(Md, _w, Sw), bw = _t("script,style,template"), yu = class {
    sanitizedSomething = !1;
    buf = [];
    sanitizeChildren(t) { let n = t.firstChild, o = !0, r = []; for (; n;) {
        if (n.nodeType === Node.ELEMENT_NODE ? o = this.startElement(n) : n.nodeType === Node.TEXT_NODE ? this.chars(n.nodeValue) : this.sanitizedSomething = !0, o && n.firstChild) {
            r.push(n), n = Ow(n);
            continue;
        }
        for (; n;) {
            n.nodeType === Node.ELEMENT_NODE && this.endElement(n);
            let i = Aw(n);
            if (i) {
                n = i;
                break;
            }
            n = r.pop();
        }
    } return this.buf.join(""); }
    startElement(t) { let n = Uh(t).toLowerCase(); if (!mu.hasOwnProperty(n))
        return this.sanitizedSomething = !0, !bw.hasOwnProperty(n); this.buf.push("<"), this.buf.push(n); let o = t.attributes; for (let r = 0; r < o.length; r++) {
        let i = o.item(r), s = i.name, a = s.toLowerCase();
        if (!oy.hasOwnProperty(a)) {
            this.sanitizedSomething = !0;
            continue;
        }
        let c = i.value;
        Md[a] && (c = la(c)), this.buf.push(" ", s, '="', qh(c), '"');
    } return this.buf.push(">"), !0; }
    endElement(t) { let n = Uh(t).toLowerCase(); mu.hasOwnProperty(n) && !ey.hasOwnProperty(n) && (this.buf.push("</"), this.buf.push(n), this.buf.push(">")); }
    chars(t) { this.buf.push(qh(t)); }
};
function Rw(e, t) { return (e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY) !== Node.DOCUMENT_POSITION_CONTAINED_BY; }
function Aw(e) { let t = e.nextSibling; if (t && e !== t.previousSibling)
    throw ry(t); return t; }
function Ow(e) { let t = e.firstChild; if (t && Rw(e, t))
    throw ry(t); return t; }
function Uh(e) { let t = e.nodeName; return typeof t == "string" ? t : "FORM"; }
function ry(e) { return new Error(`Failed to sanitize html because the element is clobbered: ${e.outerHTML}`); }
var kw = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, xw = /([^\#-~ |!])/g;
function qh(e) { return e.replace(/&/g, "&amp;").replace(kw, function (t) { let n = t.charCodeAt(0), o = t.charCodeAt(1); return "&#" + ((n - 55296) * 1024 + (o - 56320) + 65536) + ";"; }).replace(xw, function (t) { return "&#" + t.charCodeAt(0) + ";"; }).replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var es;
function iy(e, t) { let n = null; try {
    es = es || Xm(e);
    let o = t ? String(t) : "";
    n = es.getInertBodyElement(o);
    let r = 5, i = o;
    do {
        if (r === 0)
            throw new Error("Failed to sanitize html because the input is unstable");
        r--, o = i, i = n.innerHTML, n = es.getInertBodyElement(o);
    } while (o !== i);
    let a = new yu().sanitizeChildren(vu(n) || n);
    return bo(a);
}
finally {
    if (n) {
        let o = vu(n) || n;
        for (; o.firstChild;)
            o.firstChild.remove();
    }
} }
function vu(e) { return "content" in e && Pw(e) ? e.content : null; }
function Pw(e) { return e.nodeType === Node.ELEMENT_NODE && e.nodeName === "TEMPLATE"; }
var Nn = (function (e) { return e[e.NONE = 0] = "NONE", e[e.HTML = 1] = "HTML", e[e.STYLE = 2] = "STYLE", e[e.SCRIPT = 3] = "SCRIPT", e[e.URL = 4] = "URL", e[e.RESOURCE_URL = 5] = "RESOURCE_URL", e; })(Nn || {});
function sy(e) { let t = ti(); return t ? Hh(t.sanitize(Nn.HTML, e) || "") : Ro(e, "HTML") ? Hh(wt(e)) : iy(Ct(), b(e)); }
function ay(e) { let t = ti(); return t ? t.sanitize(Nn.STYLE, e) || "" : Ro(e, "Style") ? wt(e) : b(e); }
function Nd(e) { let t = ti(); return t ? t.sanitize(Nn.URL, e) || "" : Ro(e, "URL") ? wt(e) : la(b(e)); }
function wd(e) { let t = ti(); if (t)
    return $h(t.sanitize(Nn.RESOURCE_URL, e) || ""); if (Ro(e, "ResourceURL"))
    return $h(wt(e)); throw new T(904, !1); }
function cy(e) { let t = ti(); if (t)
    return Bh(t.sanitize(Nn.SCRIPT, e) || ""); if (Ro(e, "Script"))
    return Bh(wt(e)); throw new T(905, !1); }
function ly(e) { return bo(e[0]); }
function uy(e) { return mw(e[0]); }
function Lw(e, t) { return t === "src" && (e === "embed" || e === "frame" || e === "iframe" || e === "media" || e === "script") || t === "href" && (e === "base" || e === "link") ? wd : Nd; }
function dy(e, t, n) { return Lw(t, n)(e); }
function ti() { let e = g(); return e && e[qe].sanitizer; }
var Fw = /^>|^->|<!--|-->|--!>|<!-$/g, jw = /(<|>)/g, Vw = "\u200B$1\u200B";
function Hw(e) { return e.replace(Fw, t => t.replace(jw, Vw)); }
function Bw() { return Ue([]); }
var $w = { name: "custom-elements" }, Uw = { name: "no-errors-schema" }, fy = !1;
function qw(e) { fy = e; }
function Gw() { return fy; }
var py = !1;
function Ww(e) { py = e; }
function zw() { return py; }
function hy(e) { return e.ownerDocument.defaultView; }
function gy(e) { return e.ownerDocument; }
function _d(e) { return e.ownerDocument.body; }
var Qw = "\uFFFD";
function Yn(e) { return e instanceof Function ? e() : e; }
function Zw(e, t, n) { let o = e.length; for (;;) {
    let r = e.indexOf(t, n);
    if (r === -1)
        return r;
    if (r === 0 || e.charCodeAt(r - 1) <= 32) {
        let i = t.length;
        if (r + i === o || e.charCodeAt(r + i) <= 32)
            return r;
    }
    n = r + 1;
} }
var my = "ng-template";
function Yw(e, t, n, o) { let r = 0; if (o) {
    for (; r < t.length && typeof t[r] == "string"; r += 2)
        if (t[r] === "class" && Zw(t[r + 1].toLowerCase(), n, 0) !== -1)
            return !0;
}
else if (Sd(e))
    return !1; if (r = t.indexOf(1, r), r > -1) {
    let i;
    for (; ++r < t.length && typeof (i = t[r]) == "string";)
        if (i.toLowerCase() === n)
            return !0;
} return !1; }
function Sd(e) { return e.type === 4 && e.value !== my; }
function Kw(e, t, n) { let o = e.type === 4 && !n ? my : e.value; return t === o; }
function Jw(e, t, n) { let o = 4, r = e.attrs, i = r !== null ? t_(r) : 0, s = !1; for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "number") {
        if (!s && !ze(o) && !ze(c))
            return !1;
        if (s && ze(c))
            continue;
        s = !1, o = c | o & 1;
        continue;
    }
    if (!s)
        if (o & 4) {
            if (o = 2 | o & 1, c !== "" && !Kw(e, c, n) || c === "" && t.length === 1) {
                if (ze(o))
                    return !1;
                s = !0;
            }
        }
        else if (o & 8) {
            if (r === null || !Yw(e, r, c, n)) {
                if (ze(o))
                    return !1;
                s = !0;
            }
        }
        else {
            let l = t[++a], u = Xw(c, r, Sd(e), n);
            if (u === -1) {
                if (ze(o))
                    return !1;
                s = !0;
                continue;
            }
            if (l !== "") {
                let d;
                if (u > i ? d = "" : d = r[u + 1].toLowerCase(), o & 2 && l !== d) {
                    if (ze(o))
                        return !1;
                    s = !0;
                }
            }
        }
} return ze(o) || s; }
function ze(e) { return (e & 1) === 0; }
function Xw(e, t, n, o) { if (t === null)
    return -1; let r = 0; if (o || !n) {
    let i = !1;
    for (; r < t.length;) {
        let s = t[r];
        if (s === e)
            return r;
        if (s === 3 || s === 6)
            i = !0;
        else if (s === 1 || s === 2) {
            let a = t[++r];
            for (; typeof a == "string";)
                a = t[++r];
            continue;
        }
        else {
            if (s === 4)
                break;
            if (s === 0) {
                r += 4;
                continue;
            }
        }
        r += i ? 1 : 2;
    }
    return -1;
}
else
    return n_(t, e); }
function yy(e, t, n = !1) { for (let o = 0; o < t.length; o++)
    if (Jw(e, t[o], n))
        return !0; return !1; }
function e_(e) { let t = e.attrs; if (t != null) {
    let n = t.indexOf(5);
    if ((n & 1) === 0)
        return t[n + 1];
} return null; }
function t_(e) { for (let t = 0; t < e.length; t++) {
    let n = e[t];
    if (Yg(n))
        return t;
} return e.length; }
function n_(e, t) { let n = e.indexOf(4); if (n > -1)
    for (n++; n < e.length;) {
        let o = e[n];
        if (typeof o == "number")
            return -1;
        if (o === t)
            return n;
        n++;
    } return -1; }
function o_(e, t) { e: for (let n = 0; n < t.length; n++) {
    let o = t[n];
    if (e.length === o.length) {
        for (let r = 0; r < e.length; r++)
            if (e[r] !== o[r])
                continue e;
        return !0;
    }
} return !1; }
function Gh(e, t) { return e ? ":not(" + t.trim() + ")" : t; }
function r_(e) { let t = e[0], n = 1, o = 2, r = "", i = !1; for (; n < e.length;) {
    let s = e[n];
    if (typeof s == "string")
        if (o & 2) {
            let a = e[++n];
            r += "[" + s + (a.length > 0 ? '="' + a + '"' : "") + "]";
        }
        else
            o & 8 ? r += "." + s : o & 4 && (r += " " + s);
    else
        r !== "" && !ze(s) && (t += Gh(i, r), r = ""), o = s, i = i || !ze(o);
    n++;
} return r !== "" && (t += Gh(i, r)), t; }
function i_(e) { return e.map(r_).join(","); }
function s_(e) { let t = [], n = [], o = 1, r = 2; for (; o < e.length;) {
    let i = e[o];
    if (typeof i == "string")
        r === 2 ? i !== "" && t.push(i, e[++o]) : r === 8 && n.push(i);
    else {
        if (!ze(r))
            break;
        r = i;
    }
    o++;
} return n.length && t.push(1, ...n), t; }
var H = {};
function bd(e, t) { return e.createText(t); }
function vy(e, t, n) { e.setValue(t, n); }
function Rd(e, t) { return e.createComment(Hw(t)); }
function ua(e, t, n) { return e.createElement(t, n); }
function mn(e, t, n, o, r) { e.insertBefore(t, n, o, r); }
function Ey(e, t, n) { e.appendChild(t, n); }
function Wh(e, t, n, o, r) { o !== null ? mn(e, t, n, o, r) : Ey(e, t, n); }
function ni(e, t, n) { e.removeChild(null, t, n); }
function Iy(e) { e.textContent = ""; }
function a_(e, t, n) { e.setAttribute(t, "style", n); }
function c_(e, t, n) { n === "" ? e.removeAttribute(t, "class") : e.setAttribute(t, "class", n); }
function Dy(e, t, n) { let { mergedAttrs: o, classes: r, styles: i } = n; o !== null && eN(e, t, o), r !== null && c_(e, t, r), i !== null && a_(e, t, i); }
function Ad(e, t, n, o, r, i, s, a, c, l, u) { let d = I + o, f = d + r, p = l_(d, f), h = typeof l == "function" ? l() : l; return p[y] = { type: e, blueprint: p, template: n, queries: null, viewQuery: a, declTNode: t, data: p.slice().fill(null, d), bindingStartIndex: d, expandoStartIndex: f, hostBindingOpCodes: null, firstCreatePass: !0, firstUpdatePass: !0, staticViewQueries: !1, staticContentQueries: !1, preOrderHooks: null, preOrderCheckHooks: null, contentHooks: null, contentCheckHooks: null, viewHooks: null, viewCheckHooks: null, destroyHooks: null, cleanup: null, contentQueries: null, components: null, directiveRegistry: typeof i == "function" ? i() : i, pipeRegistry: typeof s == "function" ? s() : s, firstChild: null, schemas: c, consts: h, incompleteFirstPass: !1, ssrId: u }; }
function l_(e, t) { let n = []; for (let o = 0; o < t; o++)
    n.push(o < e ? null : H); return n; }
function Ty(e) { let t = e.tView; return t === null || t.incompleteFirstPass ? e.tView = Ad(1, null, e.template, e.decls, e.vars, e.directiveDefs, e.pipeDefs, e.viewQuery, e.schemas, e.consts, e.id) : t; }
function da(e, t, n, o, r, i, s, a, c, l, u) { let d = t.blueprint.slice(); return d[B] = r, d[M] = o | 4 | 128 | 8 | 64 | 1024, (l !== null || e && e[M] & 2048) && (d[M] |= 2048), Yc(d), d[G] = d[nn] = e, d[V] = n, d[qe] = s || e && e[qe], d[w] = a || e && e[w], d[W] = c || e && e[W] || null, d[se] = i, d[Ln] = TN(), d[ae] = u, d[qc] = l, d[J] = t.type == 2 ? e[J] : d, d; }
function u_(e, t, n) { let o = ce(t, e), r = Ty(n), i = e[qe].rendererFactory, s = kd(e, da(e, r, null, Od(n), o, t, null, i.createRenderer(o, n), null, null, null)); return e[t.index] = s; }
function Od(e) { let t = 16; return e.signals ? t = 4096 : e.onPush && (t = 64), t; }
function oi(e, t, n, o) { if (n === 0)
    return -1; let r = t.length; for (let i = 0; i < n; i++)
    t.push(o), e.blueprint.push(o), e.data.push(null); return r; }
function kd(e, t) { return e[Pt] ? e[ir][fe] = t : e[Pt] = t, e[ir] = t, t; }
function Cy(e = 1) { My(R(), g(), le() + e, !1); }
function My(e, t, n, o) { if (!o)
    if ((t[M] & 3) === 3) {
        let i = e.preOrderCheckHooks;
        i !== null && is(t, i, n);
    }
    else {
        let i = e.preOrderHooks;
        i !== null && ss(t, i, 0, n);
    } jt(n); }
var fa = (function (e) { return e[e.None = 0] = "None", e[e.SignalBased = 1] = "SignalBased", e[e.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", e; })(fa || {});
function xr(e, t, n, o) { let r = A(null); try {
    let [i, s, a] = e.inputs[n], c = null;
    (s & fa.SignalBased) !== 0 && (c = t[i][re]), c !== null && c.transformFn !== void 0 ? o = c.transformFn(o) : a !== null && (o = a.call(t, o)), e.setInput !== null ? e.setInput(t, c, o, n, i) : $g(t, c, i, o);
}
finally {
    A(r);
} }
var ws = (function (e) { return e[e.Important = 1] = "Important", e[e.DashCase = 2] = "DashCase", e; })(ws || {}), Eu;
function xd(e, t) { return Eu(e, t); }
function d_(e) { Eu === void 0 && (Eu = e()); }
function Kn(e, t, n, o, r) { if (o != null) {
    let i, s = !1;
    Y(o) ? i = o : X(o) && (s = !0, o = o[B]);
    let a = k(o);
    e === 0 && n !== null ? r == null ? Ey(t, n, a) : mn(t, n, a, r || null, !0) : e === 1 && n !== null ? mn(t, n, a, r || null, !0) : e === 2 ? ni(t, a, s) : e === 3 && t.destroyNode(a), i != null && y_(t, e, i, n, r);
} }
function Ny(e, t) { wy(e, t), t[B] = null, t[se] = null; }
function f_(e, t, n, o, r, i) { o[B] = r, o[se] = t, pa(e, o, n, 1, r, i); }
function wy(e, t) { t[qe].changeDetectionScheduler?.notify(9), pa(e, t, t[w], 2, null, null); }
function p_(e) { let t = e[Pt]; if (!t)
    return Pl(e[y], e); for (; t;) {
    let n = null;
    if (X(t))
        n = t[Pt];
    else {
        let o = t[Z];
        o && (n = o);
    }
    if (!n) {
        for (; t && !t[fe] && t !== e;)
            X(t) && Pl(t[y], t), t = t[G];
        t === null && (t = e), X(t) && Pl(t[y], t), n = t && t[fe];
    }
    t = n;
} }
function Pd(e, t) { let n = e[sn], o = n.indexOf(t); n.splice(o, 1); }
function ri(e, t) { if (nt(t))
    return; let n = t[w]; n.destroyNode && pa(e, t, n, 3, null, null), p_(t); }
function Pl(e, t) { if (nt(t))
    return; let n = A(null); try {
    t[M] &= -129, t[M] |= 256, t[Oe] && Ot(t[Oe]), g_(e, t), h_(e, t), t[y].type === 1 && t[w].destroy();
    let o = t[ft];
    if (o !== null && Y(t[G])) {
        o !== t[G] && Pd(o, t);
        let r = t[et];
        r !== null && r.detachView(e);
    }
    ou(t);
}
finally {
    A(n);
} }
function h_(e, t) { let n = e.cleanup, o = t[xt]; if (n !== null)
    for (let s = 0; s < n.length - 1; s += 2)
        if (typeof n[s] == "string") {
            let a = n[s + 3];
            a >= 0 ? o[a]() : o[-a].unsubscribe(), s += 2;
        }
        else {
            let a = o[n[s + 1]];
            n[s].call(a);
        } o !== null && (t[xt] = null); let r = t[ut]; if (r !== null) {
    t[ut] = null;
    for (let s = 0; s < r.length; s++) {
        let a = r[s];
        a();
    }
} let i = t[pt]; if (i !== null) {
    t[pt] = null;
    for (let s of i)
        s.destroy();
} }
function g_(e, t) { let n; if (e != null && (n = e.destroyHooks) != null)
    for (let o = 0; o < n.length; o += 2) {
        let r = t[n[o]];
        if (!(r instanceof gn)) {
            let i = n[o + 1];
            if (Array.isArray(i))
                for (let s = 0; s < i.length; s += 2) {
                    let a = r[i[s]], c = i[s + 1];
                    j(4, a, c);
                    try {
                        c.call(a);
                    }
                    finally {
                        j(5, a, c);
                    }
                }
            else {
                j(4, r, i);
                try {
                    i.call(r);
                }
                finally {
                    j(5, r, i);
                }
            }
        }
    } }
function Ld(e, t, n) { return _y(e, t.parent, n); }
function _y(e, t, n) { let o = t; for (; o !== null && o.type & 168;)
    t = o, o = t.parent; if (o === null)
    return n[B]; if (we(o)) {
    let { encapsulation: r } = e.data[o.directiveStart + o.componentOffset];
    if (r === It.None || r === It.Emulated)
        return null;
} return ce(o, n); }
function Sy(e, t, n) { return Ry(e, t, n); }
function by(e, t, n) { return e.type & 40 ? ce(e, n) : null; }
var Ry = by, Iu;
function Ay(e, t) { Ry = e, Iu = t; }
function Fd(e, t, n, o) { let r = Ld(e, o, t), i = t[w], s = o.parent || t[se], a = Sy(s, o, t); if (r != null)
    if (Array.isArray(n))
        for (let c = 0; c < n.length; c++)
            Wh(i, r, n[c], a, !1);
    else
        Wh(i, r, n, a, !1); Iu !== void 0 && Iu(i, o, t, n, r); }
function hn(e, t) { if (t !== null) {
    let n = t.type;
    if (n & 3)
        return ce(t, e);
    if (n & 4)
        return _s(-1, e[t.index]);
    if (n & 8) {
        let o = t.child;
        if (o !== null)
            return hn(e, o);
        {
            let r = e[t.index];
            return Y(r) ? _s(-1, r) : k(r);
        }
    }
    else {
        if (n & 128)
            return hn(e, t.next);
        if (n & 32)
            return xd(t, e)() || k(e[t.index]);
        {
            let o = Oy(e, t);
            if (o !== null) {
                if (Array.isArray(o))
                    return o[0];
                let r = dt(e[J]);
                return hn(r, o);
            }
            else
                return hn(e, t.next);
        }
    }
} return null; }
function Oy(e, t) { if (t !== null) {
    let o = e[J][se], r = t.projection;
    return o.projection[r];
} return null; }
function _s(e, t) { let n = Z + e + 1; if (n < t.length) {
    let o = t[n], r = o[y].firstChild;
    if (r !== null)
        return hn(o, r);
} return t[Ge]; }
function jd(e, t, n, o, r, i, s) { for (; n != null;) {
    if (n.type === 128) {
        n = n.next;
        continue;
    }
    let a = o[n.index], c = n.type;
    if (s && t === 0 && (a && je(k(a), o), n.flags |= 2), !So(n))
        if (c & 8)
            jd(e, t, n.child, o, r, i, !1), Kn(t, e, r, a, i);
        else if (c & 32) {
            let l = xd(n, o), u;
            for (; u = l();)
                Kn(t, e, r, u, i);
            Kn(t, e, r, a, i);
        }
        else
            c & 16 ? ky(e, t, o, n, r, i) : Kn(t, e, r, a, i);
    n = s ? n.projectionNext : n.next;
} }
function pa(e, t, n, o, r, i) { jd(n, o, e.firstChild, t, r, i, !1); }
function m_(e, t, n) { let o = t[w], r = Ld(e, n, t), i = n.parent || t[se], s = Sy(i, n, t); ky(o, 0, t, n, r, s); }
function ky(e, t, n, o, r, i) { let s = n[J], c = s[se].projection[o.projection]; if (Array.isArray(c))
    for (let l = 0; l < c.length; l++) {
        let u = c[l];
        Kn(t, e, r, u, i);
    }
else {
    let l = c, u = s[G];
    Or(o) && (l.flags |= 128), jd(e, t, l, u, r, i, !0);
} }
function y_(e, t, n, o, r) { let i = n[Ge], s = k(n); i !== s && Kn(t, e, o, i, r); for (let a = Z; a < n.length; a++) {
    let c = n[a];
    pa(c[y], c, e, t, o, i);
} }
function v_(e, t, n, o, r) { if (t)
    r ? e.addClass(n, o) : e.removeClass(n, o);
else {
    let i = o.indexOf("-") === -1 ? void 0 : ws.DashCase;
    r == null ? e.removeStyle(n, o, i) : (typeof r == "string" && r.endsWith("!important") && (r = r.slice(0, -10), i |= ws.Important), e.setStyle(n, o, r, i));
} }
function xy(e, t, n, o, r) { let i = le(), s = o & 2; try {
    jt(-1), s && t.length > I && My(e, t, I, !1), j(s ? 2 : 0, r, n), n(o, r);
}
finally {
    jt(i), j(s ? 3 : 1, r, n);
} }
function ha(e, t, n) { C_(e, t, n), (n.flags & 64) === 64 && M_(e, t, n); }
function Ao(e, t, n = ce) { let o = t.localNames; if (o !== null) {
    let r = t.index + 1;
    for (let i = 0; i < o.length; i += 2) {
        let s = o[i + 1], a = s === -1 ? n(t, e) : e[s];
        e[r++] = a;
    }
} }
function E_(e, t, n, o) { let i = o.get(ud, wm) || n === It.ShadowDom, s = e.selectRootElement(t, i); return I_(s), s; }
function I_(e) { Py(e); }
var Py = () => null;
function D_(e) { um(e) ? Iy(e) : iw(e); }
function Ly() { Py = D_; }
function T_(e) { return e === "class" ? "className" : e === "for" ? "htmlFor" : e === "formaction" ? "formAction" : e === "innerHtml" ? "innerHTML" : e === "readonly" ? "readOnly" : e === "tabindex" ? "tabIndex" : e; }
function Vd(e, t, n, o, r, i) { let s = t[y]; if (va(e, s, t, n, o)) {
    we(e) && Fy(t, e.index);
    return;
} e.type & 3 && (n = T_(n)), Hd(e, t, n, o, r, i); }
function Hd(e, t, n, o, r, i) { if (e.type & 3) {
    let s = ce(e, t);
    o = i != null ? i(o, e.value || "", n) : o, r.setProperty(s, n, o);
}
else
    e.type & 12; }
function Fy(e, t) { let n = ge(t, e); n[M] & 16 || (n[M] |= 64); }
function C_(e, t, n) { let o = n.directiveStart, r = n.directiveEnd; we(n) && u_(t, n, e.data[o + n.componentOffset]), e.firstCreatePass || Is(n, t); let i = n.initialInputs; for (let s = o; s < r; s++) {
    let a = e.data[s], c = Ar(t, e, s, n);
    if (je(c, t), i !== null && __(t, s - o, c, a, n, i), _e(a)) {
        let l = ge(n.index, t);
        l[V] = Ar(t, e, s, n);
    }
} }
function M_(e, t, n) { let o = n.directiveStart, r = n.directiveEnd, i = n.index, s = yh(); try {
    jt(i);
    for (let a = o; a < r; a++) {
        let c = e.data[a], l = t[a];
        qi(a), (c.hostBindings !== null || c.hostVars !== 0 || c.hostAttrs !== null) && N_(c, l);
    }
}
finally {
    jt(-1), qi(s);
} }
function N_(e, t) { e.hostBindings !== null && e.hostBindings(1, t); }
function Bd(e, t) { let n = e.directiveRegistry, o = null; if (n)
    for (let r = 0; r < n.length; r++) {
        let i = n[r];
        yy(t, i.selectors, !1) && (o ??= [], _e(i) ? o.unshift(i) : o.push(i));
    } return o; }
function w_(e, t, n, o, r, i) { let s = ce(e, t); ga(t[w], s, i, e.value, n, o, r); }
function ga(e, t, n, o, r, i, s) { if (i == null)
    e.removeAttribute(t, r, n);
else {
    let a = s == null ? b(i) : s(i, o || "", r);
    e.setAttribute(t, r, a, n);
} }
function __(e, t, n, o, r, i) { let s = i[t]; if (s !== null)
    for (let a = 0; a < s.length; a += 2) {
        let c = s[a], l = s[a + 1];
        xr(o, n, c, l);
    } }
function ma(e, t, n, o, r) { let i = I + n, s = t[y], a = r(s, t, e, o, n); t[i] = a, ot(e, !0); let c = e.type === 2; return c ? (Dy(t[w], a, e), (fh() === 0 || Fn(e)) && je(a, t), ph()) : je(a, t), pr() && (!c || !So(e)) && Fd(s, t, a, e), e; }
function ya(e) { let t = e; return ll() ? ul() : (t = t.parent, ot(t, !1)), t; }
function jy(e, t, n) { return (e === null || _e(e)) && (n = ar(n[t.index])), n[w]; }
function $d(e, t) { let n = e[W]; if (!n)
    return; let o; try {
    o = n.get(st, null);
}
catch {
    o = null;
} o?.(t); }
function va(e, t, n, o, r) { let i = e.inputs?.[o], s = e.hostDirectiveInputs?.[o], a = !1; if (s)
    for (let c = 0; c < s.length; c += 2) {
        let l = s[c], u = s[c + 1], d = t.data[l];
        xr(d, n[l], u, r), a = !0;
    } if (i)
    for (let c of i) {
        let l = n[c], u = t.data[c];
        xr(u, l, o, r), a = !0;
    } return a; }
function S_(e, t, n, o, r, i) { let s = null, a = null, c = null, l = !1, u = e.directiveToIndex.get(o.type); if (typeof u == "number" ? s = u : [s, a, c] = u, a !== null && c !== null && e.hostDirectiveInputs?.hasOwnProperty(r)) {
    let d = e.hostDirectiveInputs[r];
    for (let f = 0; f < d.length; f += 2) {
        let p = d[f];
        if (p >= a && p <= c) {
            let h = t.data[p], m = d[f + 1];
            xr(h, n[p], m, i), l = !0;
        }
        else if (p > c)
            break;
    }
} return s !== null && o.inputs.hasOwnProperty(r) && (xr(o, n[s], r, i), l = !0), l; }
function b_(e, t) { let n = ge(t, e), o = n[y]; R_(o, n); let r = n[B]; r !== null && n[ae] === null && (n[ae] = Vm(r, n[W])), j(18), Ea(o, n, n[V]), j(19, n[V]); }
function R_(e, t) { for (let n = t.length; n < e.blueprint.length; n++)
    t.push(e.blueprint[n]); }
function Ea(e, t, n) { zi(t); try {
    let o = e.viewQuery;
    o !== null && cu(1, o, n);
    let r = e.template;
    r !== null && xy(e, t, r, 1, n), e.firstCreatePass && (e.firstCreatePass = !1), t[et]?.finishViewCreation(e), e.staticContentQueries && Ym(e, t), e.staticViewQueries && cu(2, e.viewQuery, n);
    let i = e.components;
    i !== null && A_(t, i);
}
catch (o) {
    throw e.firstCreatePass && (e.incompleteFirstPass = !0, e.firstCreatePass = !1), o;
}
finally {
    t[M] &= -5, Qi();
} }
function A_(e, t) { for (let n = 0; n < t.length; n++)
    b_(e, t[n]); }
function Oo(e, t, n, o) { let r = A(null); try {
    let i = t.tView, a = e[M] & 4096 ? 4096 : 16, c = da(e, i, n, a, null, t, null, null, o?.injector ?? null, o?.embeddedViewInjector ?? null, o?.dehydratedView ?? null), l = e[t.index];
    c[ft] = l;
    let u = e[et];
    return u !== null && (c[et] = u.createEmbeddedView(i)), Ea(i, c, n), c;
}
finally {
    A(r);
} }
function yn(e, t) { return !t || t.firstChild === null || Or(e); }
var zh = !1, O_ = new C("");
function co(e, t, n, o, r = !1) { for (; n !== null;) {
    if (n.type === 128) {
        n = r ? n.projectionNext : n.next;
        continue;
    }
    let i = t[n.index];
    i !== null && o.push(k(i)), Y(i) && Ia(i, o);
    let s = n.type;
    if (s & 8)
        co(e, t, n.child, o);
    else if (s & 32) {
        let a = xd(n, t), c;
        for (; c = a();)
            o.push(c);
    }
    else if (s & 16) {
        let a = Oy(t, n);
        if (Array.isArray(a))
            o.push(...a);
        else {
            let c = dt(t[J]);
            co(c[y], c, a, o, !0);
        }
    }
    n = r ? n.projectionNext : n.next;
} return o; }
function Ia(e, t) { for (let n = Z; n < e.length; n++) {
    let o = e[n], r = o[y].firstChild;
    r !== null && co(o[y], o, r, t);
} e[Ge] !== e[B] && t.push(e[Ge]); }
function Vy(e) { if (e[rn] !== null) {
    for (let t of e[rn])
        t.impl.addSequence(t);
    e[rn].length = 0;
} }
var Hy = [];
function k_(e) { return e[Oe] ?? x_(e); }
function x_(e) { let t = Hy.pop() ?? Object.create(L_); return t.lView = e, t; }
function P_(e) { e.lView[Oe] !== e && (e.lView = null, Hy.push(e)); }
var L_ = Me(U({}, mc), { consumerIsAlwaysLive: !0, kind: "template", consumerMarkedDirty: e => { Ft(e.lView); }, consumerOnSignalRead() { this.lView[Oe] = this; } });
function F_(e) { let t = e[Oe] ?? Object.create(j_); return t.lView = e, t; }
var j_ = Me(U({}, mc), { consumerIsAlwaysLive: !0, kind: "template", consumerMarkedDirty: e => { let t = dt(e.lView); for (; t && !By(t[y]);)
        t = dt(t); t && Hi(t); }, consumerOnSignalRead() { this.lView[Oe] = this; } });
function By(e) { return e.type !== 2; }
function $y(e) { if (e[pt] === null)
    return; let t = !0; for (; t;) {
    let n = !1;
    for (let o of e[pt])
        o.dirty && (n = !0, o.zone === null || Zone.current === o.zone ? o.run() : o.zone.run(() => o.run()));
    t = n && !!(e[M] & 8192);
} }
var V_ = 100;
function Ud(e, t = 0) { let o = e[qe].rendererFactory, r = !1; r || o.begin?.(); try {
    H_(e, t);
}
finally {
    r || o.end?.();
} }
function H_(e, t) { let n = pl(); try {
    Hn(!0), Du(e, t);
    let o = 0;
    for (; jn(e);) {
        if (o === V_)
            throw new T(103, !1);
        o++, Du(e, 1);
    }
}
finally {
    Hn(n);
} }
function Uy(e, t) { fl(t ? ur.Exhaustive : ur.OnlyDirtyViews); try {
    Ud(e);
}
finally {
    fl(ur.Off);
} }
function qy(e, t, n, o) { if (nt(t))
    return; let r = t[M], i = !1, s = !1; zi(t); let a = !0, c = null, l = null; i || (By(e) ? (l = k_(t), c = $o(l)) : Ii() === null ? (a = !1, l = F_(t), c = $o(l)) : t[Oe] && (Ot(t[Oe]), t[Oe] = null)); try {
    Yc(t), hl(e.bindingStartIndex), n !== null && xy(e, t, n, 2, o);
    let u = (r & 3) === 3;
    if (!i)
        if (u) {
            let p = e.preOrderCheckHooks;
            p !== null && is(t, p, null);
        }
        else {
            let p = e.preOrderHooks;
            p !== null && ss(t, p, 0, null), Sl(t, 0);
        }
    if (s || B_(t), $y(t), Gy(t, 0), e.contentQueries !== null && Ym(e, t), !i)
        if (u) {
            let p = e.contentCheckHooks;
            p !== null && is(t, p);
        }
        else {
            let p = e.contentHooks;
            p !== null && ss(t, p, 1), Sl(t, 1);
        }
    U_(e, t);
    let d = e.components;
    d !== null && zy(t, d, 0);
    let f = e.viewQuery;
    if (f !== null && cu(2, f, o), !i)
        if (u) {
            let p = e.viewCheckHooks;
            p !== null && is(t, p);
        }
        else {
            let p = e.viewHooks;
            p !== null && ss(t, p, 2), Sl(t, 2);
        }
    if (e.firstUpdatePass === !0 && (e.firstUpdatePass = !1), t[ji]) {
        for (let p of t[ji])
            p();
        t[ji] = null;
    }
    i || (Vy(t), t[M] &= -73);
}
catch (u) {
    throw i || Ft(t), u;
}
finally {
    l !== null && (Ti(l, c), a && P_(l)), Qi();
} }
function Gy(e, t) { for (let n = mm(e); n !== null; n = ym(n))
    for (let o = Z; o < n.length; o++) {
        let r = n[o];
        Wy(r, t);
    } }
function B_(e) { for (let t = mm(e); t !== null; t = ym(t)) {
    if (!(t[M] & 2))
        continue;
    let n = t[sn];
    for (let o = 0; o < n.length; o++) {
        let r = n[o];
        Hi(r);
    }
} }
function $_(e, t, n) { j(18); let o = ge(t, e); Wy(o, n), j(19, o[V]); }
function Wy(e, t) { Vi(e) && Du(e, t); }
function Du(e, t) { let o = e[y], r = e[M], i = e[Oe], s = !!(t === 0 && r & 16); if (s ||= !!(r & 64 && t === 0), s ||= !!(r & 1024), s ||= !!(i?.dirty && Ci(i)), s ||= !1, i && (i.dirty = !1), e[M] &= -9217, s)
    qy(o, e, o.template, e[V]);
else if (r & 8192) {
    let a = A(null);
    try {
        $y(e), Gy(e, 1);
        let c = o.components;
        c !== null && zy(e, c, 1), Vy(e);
    }
    finally {
        A(a);
    }
} }
function zy(e, t, n) { for (let o = 0; o < t.length; o++)
    $_(e, t[o], n); }
function U_(e, t) { let n = e.hostBindingOpCodes; if (n !== null)
    try {
        for (let o = 0; o < n.length; o++) {
            let r = n[o];
            if (r < 0)
                jt(~r);
            else {
                let i = r, s = n[++o], a = n[++o];
                mh(s, i);
                let c = t[i];
                j(24, c), a(2, c), j(25, c);
            }
        }
    }
    finally {
        jt(-1);
    } }
function ii(e, t) { let n = pl() ? 64 : 1088; for (e[qe].changeDetectionScheduler?.notify(t); e;) {
    e[M] |= n;
    let o = dt(e);
    if (tt(e) && !o)
        return e;
    e = o;
} return null; }
function Qy(e, t, n, o) { return [e, !0, 0, t, null, o, null, n, null, null]; }
function Zy(e, t) { let n = Z + t; if (n < e.length)
    return e[n]; }
function ko(e, t, n, o = !0) { let r = t[y]; if (q_(r, t, e, n), o) {
    let s = _s(n, e), a = t[w], c = a.parentNode(e[Ge]);
    c !== null && f_(r, e[se], a, t, c, s);
} let i = t[ae]; i !== null && i.firstChild !== null && (i.firstChild = null); }
function qd(e, t) { let n = Pr(e, t); return n !== void 0 && ri(n[y], n), n; }
function Pr(e, t) { if (e.length <= Z)
    return; let n = Z + t, o = e[n]; if (o) {
    let r = o[ft];
    r !== null && r !== e && Pd(r, o), t > 0 && (e[n - 1][fe] = o[fe]);
    let i = tr(e, Z + t);
    Ny(o[y], o);
    let s = i[et];
    s !== null && s.detachView(i[y]), o[G] = null, o[fe] = null, o[M] &= -129;
} return o; }
function q_(e, t, n, o) { let r = Z + o, i = n.length; o > 0 && (n[r - 1][fe] = t), o < i - Z ? (t[fe] = n[r], Lc(n, Z + o, t)) : (n.push(t), t[fe] = null), t[G] = n; let s = t[ft]; s !== null && n !== s && Yy(s, t); let a = t[et]; a !== null && a.insertView(e), Bi(t), t[M] |= 128; }
function Yy(e, t) { let n = e[sn], o = t[G]; if (X(o))
    e[M] |= 2;
else {
    let r = o[G][J];
    t[J] !== r && (e[M] |= 2);
} n === null ? e[sn] = [t] : n.push(t); }
var qt = class {
    _lView;
    _cdRefInjectingView;
    _appRef = null;
    _attachedToViewContainer = !1;
    exhaustive;
    get rootNodes() { let t = this._lView, n = t[y]; return co(n, t, n.firstChild, []); }
    constructor(t, n) { this._lView = t, this._cdRefInjectingView = n; }
    get context() { return this._lView[V]; }
    set context(t) { this._lView[V] = t; }
    get destroyed() { return nt(this._lView); }
    destroy() { if (this._appRef)
        this._appRef.detachView(this);
    else if (this._attachedToViewContainer) {
        let t = this._lView[G];
        if (Y(t)) {
            let n = t[sr], o = n ? n.indexOf(this) : -1;
            o > -1 && (Pr(t, o), tr(n, o));
        }
        this._attachedToViewContainer = !1;
    } ri(this._lView[y], this._lView); }
    onDestroy(t) { lr(this._lView, t); }
    markForCheck() { ii(this._cdRefInjectingView || this._lView, 4); }
    detach() { this._lView[M] &= -129; }
    reattach() { Bi(this._lView), this._lView[M] |= 128; }
    detectChanges() { this._lView[M] |= 1024, Ud(this._lView); }
    checkNoChanges() { }
    attachToViewContainerRef() { if (this._appRef)
        throw new T(902, !1); this._attachedToViewContainer = !0; }
    detachFromAppRef() { this._appRef = null; let t = tt(this._lView), n = this._lView[ft]; n !== null && !t && Pd(n, this._lView), wy(this._lView[y], this._lView); }
    attachToAppRef(t) { if (this._attachedToViewContainer)
        throw new T(902, !1); this._appRef = t; let n = tt(this._lView), o = this._lView[ft]; o !== null && !n && Yy(o, this._lView), Bi(this._lView); }
};
function G_(e) { return jn(e._lView) || !!(e._lView[M] & 64); }
function W_(e) { Hi(e._lView); }
var Lr = (() => { class e {
    _declarationLView;
    _declarationTContainer;
    elementRef;
    static __NG_ELEMENT_ID__ = z_;
    constructor(n, o, r) { this._declarationLView = n, this._declarationTContainer = o, this.elementRef = r; }
    get ssrId() { return this._declarationTContainer.tView?.ssrId || null; }
    createEmbeddedView(n, o) { return this.createEmbeddedViewImpl(n, o); }
    createEmbeddedViewImpl(n, o, r) { let i = Oo(this._declarationLView, this._declarationTContainer, n, { embeddedViewInjector: o, dehydratedView: r }); return new qt(i); }
} return e; })();
function z_() { return Da(_(), g()); }
function Da(e, t) { return e.type & 4 ? new Lr(t, e, To(e, t)) : null; }
var Tu = "<-- AT THIS LOCATION";
function Q_(e) { switch (e) {
    case 4: return "view container";
    case 2: return "element";
    case 8: return "ng-container";
    case 32: return "icu";
    case 64: return "i18n";
    case 16: return "projection";
    case 1: return "text";
    case 128: return "@let";
    default: return "<unknown>";
} }
function Z_(e, t) {
    let n = `During serialization, Angular was unable to find an element in the DOM:

`, o = `${X_(e, t, !1)}

`, r = tS();
    throw new T(-502, n + o + r);
}
function Ky(e) {
    let t = "During serialization, Angular detected DOM nodes that were created outside of Angular context and provided as projectable nodes (likely via `ViewContainerRef.createComponent` or `createComponent` APIs). Hydration is not supported for such cases, consider refactoring the code to avoid this pattern or using `ngSkipHydration` on the host element of the component.\n\n", n = `${eS(e)}

`, o = t + n + nS();
    return new T(-503, o);
}
function Y_(e) { let t = []; if (e.attrs)
    for (let n = 0; n < e.attrs.length;) {
        let o = e.attrs[n++];
        if (typeof o == "number")
            break;
        let r = e.attrs[n++];
        t.push(`${o}="${Ss(r)}"`);
    } return t.join(" "); }
var K_ = new Set(["ngh", "ng-version", "ng-server-context"]);
function J_(e) { let t = []; for (let n = 0; n < e.attributes.length; n++) {
    let o = e.attributes[n];
    K_.has(o.name) || t.push(`${o.name}="${Ss(o.value)}"`);
} return t.join(" "); }
function Ll(e, t = "\u2026") { switch (e.type) {
    case 1: return `#text${e.value ? `(${e.value})` : ""}`;
    case 2:
        let o = Y_(e), r = e.value.toLowerCase();
        return `<${r}${o ? " " + o : ""}>${t}</${r}>`;
    case 8: return "<!-- ng-container -->";
    case 4: return "<!-- container -->";
    default: return `#node(${Q_(e.type)})`;
} }
function ls(e, t = "\u2026") { let n = e; switch (n.nodeType) {
    case Node.ELEMENT_NODE:
        let o = n.tagName.toLowerCase(), r = J_(n);
        return `<${o}${r ? " " + r : ""}>${t}</${o}>`;
    case Node.TEXT_NODE:
        let i = n.textContent ? Ss(n.textContent) : "";
        return `#text${i ? `(${i})` : ""}`;
    case Node.COMMENT_NODE: return `<!-- ${Ss(n.textContent ?? "")} -->`;
    default: return `#node(${n.nodeType})`;
} }
function X_(e, t, n) {
    let r = "";
    t.prev ? (r += `  \u2026
`, r += "  " + Ll(t.prev) + `
`) : t.type && t.type & 12 && (r += `  \u2026
`), n ? (r += "  " + Ll(t) + `
`, r += `  <!-- container -->  ${Tu}
`) : r += "  " + Ll(t) + `  ${Tu}
`, r += `  \u2026
`;
    let i = t.type ? Ld(e[y], t, e) : null;
    return i && (r = ls(i, `
` + r)), r;
}
function eS(e) {
    let n = "", o = e;
    return o.previousSibling && (n += `  \u2026
`, n += "  " + ls(o.previousSibling) + `
`), n += "  " + ls(o) + `  ${Tu}
`, e.nextSibling && (n += `  \u2026
`), e.parentNode && (n = ls(o.parentNode, `
` + n)), n;
}
function tS(e) {
    return `To fix this problem:
  * check ${e ? `the "${e}"` : "corresponding"} component for hydration-related issues
  * check to see if your template has valid HTML structure
  * or skip hydration by adding the \`ngSkipHydration\` attribute to its host node in a template

`;
}
function nS() {
    return `Note: attributes are only displayed to better represent the DOM but have no effect on hydration mismatches.

`;
}
function oS(e) { return e.replace(/\s+/gm, ""); }
function Ss(e, t = 50) { return e ? (e = oS(e), e.length > t ? `${e.substring(0, t - 1)}\u2026` : e) : ""; }
function Jy(e, t, n) { let o = t.insertBeforeIndex, r = Array.isArray(o) ? o[0] : o; return r === null ? by(e, t, n) : k(n[r]); }
function Xy(e, t, n, o, r) { let i = t.insertBeforeIndex; if (Array.isArray(i)) {
    let s = o, a = null;
    if (t.type & 3 || (a = s, s = r), s !== null && t.componentOffset === -1)
        for (let c = 1; c < i.length; c++) {
            let l = n[i[c]];
            mn(e, s, l, a, !1);
        }
} }
function wn(e, t, n, o, r) { let i = e.data[t]; if (i === null)
    i = Gd(e, t, n, o, r), gh() && (i.flags |= 32);
else if (i.type & 64) {
    i.type = n, i.value = o, i.attrs = r;
    let s = Vn();
    i.injectorIndex = s === null ? -1 : s.injectorIndex;
} return ot(i, !0), i; }
function Gd(e, t, n, o, r) { let i = cl(), s = ll(), a = s ? i : i && i.parent, c = e.data[t] = iS(e, a, n, t, o, r); return rS(e, c, i, s), c; }
function rS(e, t, n, o) { e.firstChild === null && (e.firstChild = t), n !== null && (o ? n.child == null && t.parent !== null && (n.child = t) : n.next === null && (n.next = t, t.prev = n)); }
function iS(e, t, n, o, r, i) { let s = t ? t.injectorIndex : -1, a = 0; return dr() && (a |= 128), { type: n, index: o, insertBeforeIndex: null, injectorIndex: s, directiveStart: -1, directiveEnd: -1, directiveStylingLast: -1, componentOffset: -1, propertyBindings: null, flags: a, providerIndexes: 0, value: r, attrs: i, mergedAttrs: null, localNames: null, initialInputs: null, inputs: null, hostDirectiveInputs: null, outputs: null, hostDirectiveOutputs: null, directiveToIndex: null, tView: null, next: null, prev: null, projectionNext: null, child: null, parent: t, projection: null, styles: null, stylesWithoutHost: null, residualStyles: void 0, classes: null, classesWithoutHost: null, residualClasses: void 0, classBindings: 0, styleBindings: 0 }; }
function ev(e, t) { if (e.push(t), e.length > 1)
    for (let n = e.length - 2; n >= 0; n--) {
        let o = e[n];
        tv(o) || sS(o, t) && aS(o) === null && cS(o, t.index);
    } }
function tv(e) { return !(e.type & 64); }
function sS(e, t) { return tv(t) || e.index > t.index; }
function aS(e) { let t = e.insertBeforeIndex; return Array.isArray(t) ? t[0] : t; }
function cS(e, t) { let n = e.insertBeforeIndex; Array.isArray(n) ? n[0] = t : (Ay(Jy, Xy), e.insertBeforeIndex = t); }
function Er(e, t) { let n = e.data[t]; return n === null || typeof n == "string" ? null : n.hasOwnProperty("currentCaseLViewIndex") ? n : n.value; }
function lS(e, t, n) { let o = e.data[t]; o === null ? e.data[t] = n : o.value = n; }
function uS(e, t) { let n = e.insertBeforeIndex; n === null ? (Ay(Jy, Xy), n = e.insertBeforeIndex = [null, t]) : (Kp(Array.isArray(n), !0, "Expecting array here"), n.push(t)); }
function dS(e, t, n) { let o = Gd(e, n, 64, null, null); return ev(t, o), o; }
function Ta(e, t) { let n = t[e.currentCaseLViewIndex]; return n === null ? n : n < 0 ? ~n : n; }
function fS(e) { return e >>> 17; }
function pS(e) { return (e & 131070) >>> 1; }
function hS(e, t, n) { return e | t << 17 | n << 1; }
function nv(e) { return e === -1; }
function Wd(e, t, n) { e.index = 0; let o = Ta(t, n); o !== null ? e.removes = t.remove[o] : e.removes = x; }
function bs(e) { if (e.index < e.removes.length) {
    let t = e.removes[e.index++];
    if (t > 0)
        return e.lView[t];
    {
        e.stack.push(e.index, e.removes);
        let n = ~t, o = e.lView[y].data[n];
        return Wd(e, o, e.lView), bs(e);
    }
}
else
    return e.stack.length === 0 ? null : (e.removes = e.stack.pop(), e.index = e.stack.pop(), bs(e)); }
function gS() { let e = { stack: [], index: -1 }; function t(n, o) { for (e.lView = o; e.stack.length;)
    e.stack.pop(); return Wd(e, n.value, o), bs.bind(null, e); } return t; }
function mS(e, t) { let n = { stack: [], index: -1, lView: t }; return Wd(n, e, t), bs.bind(null, n); }
var yS = new RegExp(`^(\\d+)*(${cd}|${ad})*(.*)`);
function vS(e, t) { let n = [e]; for (let o of t) {
    let r = n.length - 1;
    if (r > 0 && n[r - 1] === o) {
        let i = n[r] || 1;
        n[r] = i + 1;
    }
    else
        n.push(o, "");
} return n.join(""); }
function ES(e) { let t = e.match(yS), [n, o, r, i] = t, s = o ? parseInt(o, 10) : r, a = []; for (let [c, l, u] of i.matchAll(/(f|n)(\d*)/g)) {
    let d = parseInt(u, 10) || 1;
    a.push(l, d);
} return [s, ...a]; }
function IS(e) { return !e.prev && e.parent?.type === 8; }
function Fl(e) { return e.index - I; }
function xo(e, t) { return !(e.type & 144) && !!t[e.index] && ov(k(t[e.index])); }
function ov(e) { return !!e && !e.isConnected; }
function rv(e, t) { let n = e.i18nNodes; if (n)
    return n.get(t); }
function DS(e, t, n) { let r = e.data[Kr]?.[n]; return r ? iv(r, t) : null; }
function si(e, t, n, o) { let r = Fl(o), i = rv(e, r); if (i === void 0) {
    let s = e.data[Kr];
    if (s?.[r])
        i = iv(s[r], n);
    else if (t.firstChild === o)
        i = e.firstChild;
    else {
        let a = o.prev === null, c = o.prev ?? o.parent;
        if (IS(o)) {
            let l = Fl(o.parent);
            i = au(e, l);
        }
        else {
            let l = ce(c, n);
            if (a)
                i = l.firstChild;
            else {
                let u = Fl(c), d = au(e, u);
                if (c.type === 2 && d) {
                    let p = Id(e, u) + 1;
                    i = Ca(p, d);
                }
                else
                    i = l.nextSibling;
            }
        }
    }
} return i; }
function Ca(e, t) { let n = t; for (let o = 0; o < e; o++)
    n = n.nextSibling; return n; }
function TS(e, t) { let n = e; for (let o = 0; o < t.length; o += 2) {
    let r = t[o], i = t[o + 1];
    for (let s = 0; s < i; s++)
        switch (r) {
            case Mm:
                n = n.firstChild;
                break;
            case Nm:
                n = n.nextSibling;
                break;
        }
} return n; }
function iv(e, t) { let [n, ...o] = ES(e), r; if (n === ad)
    r = t[J][B];
else if (n === cd)
    r = _d(t[J][B]);
else {
    let i = Number(n);
    r = k(t[i + I]);
} return TS(r, o); }
function Cu(e, t) { if (e === t)
    return []; if (e.parentElement == null || t.parentElement == null)
    return null; if (e.parentElement === t.parentElement)
    return CS(e, t); {
    let n = t.parentElement, o = Cu(e, n), r = Cu(n.firstChild, t);
    return !o || !r ? null : [...o, Mm, ...r];
} }
function CS(e, t) { let n = [], o = null; for (o = e; o != null && o !== t; o = o.nextSibling)
    n.push(Nm); return o == null ? null : n; }
function Qh(e, t, n) { let o = Cu(e, t); return o === null ? null : vS(n, o); }
function sv(e, t, n) { let o = e.parent, r, i, s; for (; o !== null && (xo(o, t) || n?.has(o.index));)
    o = o.parent; o === null || !(o.type & 3) ? (r = s = ad, i = t[J][B]) : (r = o.index, i = k(t[r]), s = b(r - I)); let a = k(t[e.index]); if (e.type & 44) {
    let l = hn(t, e);
    l && (a = l);
} let c = Qh(i, a, s); if (c === null && i !== a) {
    let l = i.ownerDocument.body;
    if (c = Qh(l, a, cd), c === null)
        throw Z_(t, e);
} return c; }
function av(e, t) { let n = e.createNodeIterator(t, NodeFilter.SHOW_COMMENT, { acceptNode: MS }), o, r = new Map; for (; o = n.nextNode();) {
    let i = "ngh=", s = o?.textContent, a = s?.indexOf(i) ?? -1;
    if (a > -1) {
        let c = s.substring(a + i.length).trim();
        r.set(c, o);
    }
} return r; }
function MS(e) { return e.textContent?.trimStart().startsWith("ngh=") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
var cv = !1, lv = () => { };
function zd(e) { cv = e; }
function Ma() { return cv; }
function NS(e, t, n, o) { lv(e, t, n, o); }
function uv() { lv = RS; }
function dv(e) { return e = e ?? E(ie), e.get(dd, !1); }
function fv(e, t) { let n = t.i18nChildren.get(e); return n === void 0 && (n = wS(e), t.i18nChildren.set(e, n)), n; }
function wS(e) { let t = new Set; function n(o) { switch (t.add(o.index), o.kind) {
    case 1:
    case 2: {
        for (let r of o.children)
            n(r);
        break;
    }
    case 3: {
        for (let r of o.cases)
            for (let i of r)
                n(i);
        break;
    }
} } for (let o = I; o < e.bindingStartIndex; o++) {
    let r = e.data[o];
    if (!(!r || !r.ast))
        for (let i of r.ast)
            n(i);
} return t.size === 0 ? null : t; }
function pv(e, t, n) { if (!n.isI18nHydrationEnabled)
    return null; let o = e[y], r = o.data[t]; if (!r || !r.ast)
    return null; let i = o.data[r.parentTNodeIndex]; if (i && dm(i))
    return null; let s = { caseQueue: [], disconnectedNodes: new Set, disjointNodes: new Set }; return Mu(e, s, n, r.ast), s.caseQueue.length === 0 && s.disconnectedNodes.size === 0 && s.disjointNodes.size === 0 ? null : s; }
function Mu(e, t, n, o) { let r = null; for (let i of o) {
    let s = SS(e, t, n, i);
    s && (_S(r, s) && t.disjointNodes.add(i.index - I), r = s);
} return r; }
function _S(e, t) { return e && e.nextSibling !== t; }
function SS(e, t, n, o) { let r = k(e[o.index]); if (!r || ov(r))
    return t.disconnectedNodes.add(o.index - I), null; let i = r; switch (o.kind) {
    case 0: {
        Dd(n, i);
        break;
    }
    case 1:
    case 2: {
        Mu(e, t, n, o.children);
        break;
    }
    case 3: {
        let s = e[o.currentCaseLViewIndex];
        if (s != null) {
            let a = s < 0 ? ~s : s;
            t.caseQueue.push(a), Mu(e, t, n, o.cases[a]);
        }
        break;
    }
} return bS(e, o); }
function bS(e, t) { let o = e[y].data[t.index]; return Ws(o) ? hn(e, o) : t.kind === 3 ? mS(o, e)() ?? k(e[t.index]) : k(e[t.index]) ?? null; }
function un(e, t) { e.currentNode = t; }
function mr(e, t, n) { let o = n.index - I, { disconnectedNodes: r } = e, i = t.currentNode; return t.isConnected ? (e.i18nNodes.set(o, i), r.delete(o)) : r.add(o), i; }
function jl(e, t) { let n = e.currentNode; for (let o = 0; o < t && n; o++)
    n = n?.nextSibling ?? null; return n; }
function Vl(e, t) { return { currentNode: t, isConnected: e.isConnected }; }
function RS(e, t, n, o) { let r = e[ae]; if (!r || !Ma() || n && (dm(n) || aa(r, n.index - I)))
    return; let i = e[y], s = i.data[t]; function a() { if (nv(o)) {
    let p = si(r, i, e, n);
    return n.type & 8 ? p : p.firstChild;
} return r?.firstChild; } let c = a(), l = Um(r) ?? new Set, u = r.i18nNodes ??= new Map, d = r.data[Xs]?.[t - I] ?? [], f = r.dehydratedIcuData ??= new Map; Gn({ hydrationInfo: r, lView: e, i18nNodes: u, disconnectedNodes: l, caseQueue: d, dehydratedIcuData: f }, { currentNode: c, isConnected: !0 }, s.ast), r.disconnectedNodes = l.size === 0 ? null : l; }
function Gn(e, t, n) { if (Array.isArray(n)) {
    let o = t;
    for (let r of n) {
        let i = DS(e.hydrationInfo, e.lView, r.index - I);
        i && (o = Vl(t, i)), Gn(e, o, r);
    }
}
else {
    if (e.disconnectedNodes.has(n.index - I))
        return;
    switch (n.kind) {
        case 0: {
            let o = mr(e, t, n);
            un(t, o?.nextSibling ?? null);
            break;
        }
        case 1: {
            Gn(e, Vl(t, t.currentNode?.firstChild ?? null), n.children);
            let o = mr(e, t, n);
            un(t, o?.nextSibling ?? null);
            break;
        }
        case 2: {
            let o = n.index - I, { hydrationInfo: r } = e, i = Bm(r, o);
            switch (n.type) {
                case 0: {
                    let s = mr(e, t, n);
                    if (cw(r, o)) {
                        Gn(e, t, n.children);
                        let a = jl(t, 1);
                        un(t, a);
                    }
                    else if (Gn(e, Vl(t, t.currentNode?.firstChild ?? null), n.children), un(t, s?.nextSibling ?? null), i !== null) {
                        let a = jl(t, i + 1);
                        un(t, a);
                    }
                    break;
                }
                case 1: {
                    mr(e, t, n);
                    let s = jl(t, i + 1);
                    un(t, s);
                    break;
                }
            }
            break;
        }
        case 3: {
            let o = t.isConnected ? e.caseQueue.shift() : null, r = { currentNode: null, isConnected: !1 };
            for (let s = 0; s < n.cases.length; s++)
                Gn(e, s === o ? t : r, n.cases[s]);
            o !== null && e.dehydratedIcuData.set(n.index, { case: o, node: n });
            let i = mr(e, t, n);
            un(t, i?.nextSibling ?? null);
            break;
        }
    }
} }
var hv = () => { };
function AS(e, t, n) { hv(e, t, n); }
function gv() { hv = OS; }
function OS(e, t, n) { let o = e[ae]?.dehydratedIcuData; o && o.get(t)?.case === n && o.delete(t); }
function kS(e) { let t = e[ae]; if (t) {
    let { i18nNodes: n, dehydratedIcuData: o } = t;
    if (n && o) {
        let r = e[w];
        for (let i of o.values())
            xS(r, n, i);
    }
    t.i18nNodes = void 0, t.dehydratedIcuData = void 0;
} }
function xS(e, t, n) { for (let o of n.node.cases[n.case]) {
    let r = t.get(o.index - I);
    r && ni(e, r, !1);
} }
function Na(e) { let t = e[ke] ?? [], o = e[G][w], r = []; for (let i of t)
    i.data[ea] !== void 0 ? r.push(i) : mv(i, o); e[ke] = r; }
function PS(e) { let { lContainer: t } = e, n = t[ke]; if (n === null)
    return; let r = t[G][w]; for (let i of n)
    mv(i, r); }
function mv(e, t) { let n = 0, o = e.firstChild; if (o) {
    let r = e.data[Et];
    for (; n < r;) {
        let i = o.nextSibling;
        ni(t, o, !1), o = i, n++;
    }
} }
function wa(e) { Na(e); let t = e[B]; X(t) && Rs(t); for (let n = Z; n < e.length; n++)
    Rs(e[n]); }
function Rs(e) { kS(e); let t = e[y]; for (let n = I; n < t.bindingStartIndex; n++)
    if (Y(e[n])) {
        let o = e[n];
        wa(o);
    }
    else
        X(e[n]) && Rs(e[n]); }
function Qd(e) { let t = e._views; for (let n of t) {
    let o = Ed(n);
    o !== null && o[B] !== null && (X(o) ? Rs(o) : wa(o));
} }
function LS(e, t, n, o) { e !== null && (n.cleanup(t), wa(e.lContainer), Qd(o)); }
function FS(e, t) { let n = []; for (let o of t)
    for (let r = 0; r < (o[Yr] ?? 1); r++) {
        let i = { data: o, firstChild: null };
        o[Et] > 0 && (i.firstChild = e, e = Ca(o[Et], e)), n.push(i);
    } return [e, n]; }
var yv = () => null, vv = () => null;
function Ev() { yv = jS, vv = VS; }
function jS(e, t) { return Dv(e, t) ? e[ke].shift() : (Na(e), null); }
function Fr(e, t) { return yv(e, t); }
function VS(e, t, n) { if (t.tView.ssrId === null)
    return null; let o = Fr(e, t.tView.ssrId); return n[y].firstUpdatePass && o === null && HS(n, t), o; }
function Iv(e, t, n) { return vv(e, t, n); }
function HS(e, t) { let n = t; for (; n;) {
    if (Zh(e, n))
        return;
    if ((n.flags & 256) === 256)
        break;
    n = n.prev;
} for (n = t.next; n && (n.flags & 512) === 512;) {
    if (Zh(e, n))
        return;
    n = n.next;
} }
function Dv(e, t) { let n = e[ke]; return !t || n === null || n.length === 0 ? !1 : n[0].data[Js] === t; }
function Zh(e, t) { let n = t.tView?.ssrId; if (n == null)
    return !1; let o = e[t.index]; return Y(o) && Dv(o, n) ? (Na(o), !0) : !1; }
var Tv = class {
}, _a = class {
}, Nu = class {
    resolveComponentFactory(t) { throw new T(917, !1); }
}, ai = class {
    static NULL = new Nu;
}, jr = class {
}, BS = (() => { class e {
    destroyNode = null;
    static __NG_ELEMENT_ID__ = () => $S();
} return e; })();
function $S() { let e = g(), t = _(), n = ge(t.index, e); return (X(n) ? n : e)[w]; }
var Cv = (() => { class e {
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => null });
} return e; })();
function Zd(e) { return e.ngModule !== void 0; }
function fn(e) { return !!tn(e); }
function ts(e) { return !!$e(e); }
function Yh(e) { return !!Ae(e); }
function Ir(e) { return !!q(e); }
function US(e) { return q(e) ? "component" : Ae(e) ? "directive" : $e(e) ? "pipe" : "type"; }
function qS(e, t) { if (Zo(e) && (e = O(e), !e))
    throw new Error(`Expected forwardRef function, imported from "${De(t)}", to return a standalone entity or NgModule but got "${De(e) || e}".`); if (tn(e) == null) {
    let n = q(e) || Ae(e) || $e(e);
    if (n != null) {
        if (!n.standalone)
            throw new Error(`The "${De(e)}" ${US(e)}, imported from "${De(t)}", is not standalone. Did you forget to add the standalone: true flag?`);
    }
    else
        throw Zd(e) ? new Error(`A module with providers was imported from "${De(t)}". Modules with providers are not supported in standalone components imports.`) : new Error(`The "${De(e)}" type, imported from "${De(t)}", must be a standalone component / directive / pipe or an NgModule. Did you forget to add the required @Component / @Directive / @Pipe or @NgModule annotation?`);
} }
var wu = class {
    ownerNgModule = new Map;
    ngModulesWithSomeUnresolvedDecls = new Set;
    ngModulesScopeCache = new Map;
    standaloneComponentsScopeCache = new Map;
    resolveNgModulesDecls() { if (this.ngModulesWithSomeUnresolvedDecls.size !== 0) {
        for (let t of this.ngModulesWithSomeUnresolvedDecls) {
            let n = tn(t);
            if (n?.declarations)
                for (let o of Yn(n.declarations))
                    Ir(o) && this.ownerNgModule.set(o, t);
        }
        this.ngModulesWithSomeUnresolvedDecls.clear();
    } }
    getComponentDependencies(t, n) { this.resolveNgModulesDecls(); let o = q(t); if (o === null)
        throw new Error(`Attempting to get component dependencies for a type that is not a component: ${t}`); if (o.standalone) {
        let r = this.getStandaloneComponentScope(t, n);
        return r.compilation.isPoisoned ? { dependencies: [] } : { dependencies: [...r.compilation.directives, ...r.compilation.pipes, ...r.compilation.ngModules] };
    }
    else {
        if (!this.ownerNgModule.has(t))
            return { dependencies: [] };
        let r = this.getNgModuleScope(this.ownerNgModule.get(t));
        return r.compilation.isPoisoned ? { dependencies: [] } : { dependencies: [...r.compilation.directives, ...r.compilation.pipes] };
    } }
    registerNgModule(t, n) { if (!fn(t))
        throw new Error(`Attempting to register a Type which is not NgModule as NgModule: ${t}`); this.ngModulesWithSomeUnresolvedDecls.add(t); }
    clearScopeCacheFor(t) { this.ngModulesScopeCache.delete(t), this.standaloneComponentsScopeCache.delete(t); }
    getNgModuleScope(t) { if (this.ngModulesScopeCache.has(t))
        return this.ngModulesScopeCache.get(t); let n = this.computeNgModuleScope(t); return this.ngModulesScopeCache.set(t, n), n; }
    computeNgModuleScope(t) { let n = xi(t), o = { exported: { directives: new Set, pipes: new Set }, compilation: { directives: new Set, pipes: new Set } }; for (let r of Yn(n.imports))
        if (fn(r)) {
            let i = this.getNgModuleScope(r);
            Ht(i.exported.directives, o.compilation.directives), Ht(i.exported.pipes, o.compilation.pipes);
        }
        else if (rr(r))
            if (Yh(r) || Ir(r))
                o.compilation.directives.add(r);
            else if (ts(r))
                o.compilation.pipes.add(r);
            else
                throw new T(980, "The standalone imported type is neither a component nor a directive nor a pipe");
        else {
            o.compilation.isPoisoned = !0;
            break;
        } if (!o.compilation.isPoisoned)
        for (let r of Yn(n.declarations)) {
            if (fn(r) || rr(r)) {
                o.compilation.isPoisoned = !0;
                break;
            }
            ts(r) ? o.compilation.pipes.add(r) : o.compilation.directives.add(r);
        } for (let r of Yn(n.exports))
        if (fn(r)) {
            let i = this.getNgModuleScope(r);
            Ht(i.exported.directives, o.exported.directives), Ht(i.exported.pipes, o.exported.pipes), Ht(i.exported.directives, o.compilation.directives), Ht(i.exported.pipes, o.compilation.pipes);
        }
        else
            ts(r) ? o.exported.pipes.add(r) : o.exported.directives.add(r); return o; }
    getStandaloneComponentScope(t, n) { if (this.standaloneComponentsScopeCache.has(t))
        return this.standaloneComponentsScopeCache.get(t); let o = this.computeStandaloneComponentScope(t, n); return this.standaloneComponentsScopeCache.set(t, o), o; }
    computeStandaloneComponentScope(t, n) { let o = { compilation: { directives: new Set([t]), pipes: new Set, ngModules: new Set } }; for (let r of Be(n ?? [])) {
        let i = O(r);
        try {
            qS(i, t);
        }
        catch {
            return o.compilation.isPoisoned = !0, o;
        }
        if (fn(i)) {
            o.compilation.ngModules.add(i);
            let s = this.getNgModuleScope(i);
            if (s.exported.isPoisoned)
                return o.compilation.isPoisoned = !0, o;
            Ht(s.exported.directives, o.compilation.directives), Ht(s.exported.pipes, o.compilation.pipes);
        }
        else if (ts(i))
            o.compilation.pipes.add(i);
        else if (Yh(i) || Ir(i))
            o.compilation.directives.add(i);
        else
            return o.compilation.isPoisoned = !0, o;
    } return o; }
    isOrphanComponent(t) { let n = q(t); return !n || n.standalone ? !1 : (this.resolveNgModulesDecls(), !this.ownerNgModule.has(t)); }
};
function Ht(e, t) { for (let n of e)
    t.add(n); }
var lo = new wu, us = {}, to = class {
    injector;
    parentInjector;
    constructor(t, n) { this.injector = t, this.parentInjector = n; }
    get(t, n, o) { let r = this.injector.get(t, us, o); return r !== us || n === us ? r : this.parentInjector.get(t, n, o); }
};
function As(e, t, n) { let o = n ? e.styles : null, r = n ? e.classes : null, i = 0; if (t !== null)
    for (let s = 0; s < t.length; s++) {
        let a = t[s];
        if (typeof a == "number")
            i = a;
        else if (i == 1)
            r = Si(r, a);
        else if (i == 2) {
            let c = a, l = t[++s];
            o = Si(o, c + ": " + l + ";");
        }
    } n ? e.styles = o : e.stylesWithoutHost = o, n ? e.classes = r : e.classesWithoutHost = r; }
function Po(e, t = 0) { let n = g(); if (n === null)
    return de(e, t); let o = _(); return om(o, n, O(e), t); }
function Mv() { let e = "invalid"; throw new Error(e); }
function Nv(e, t, n, o, r) { let i = o === null ? null : { "": -1 }, s = r(e, n); if (s !== null) {
    let a = s, c = null, l = null;
    for (let u of s)
        if (u.resolveHostDirectives !== null) {
            [a, c, l] = u.resolveHostDirectives(s);
            break;
        }
    zS(e, t, n, a, i, c, l);
} i !== null && o !== null && GS(n, o, i); }
function GS(e, t, n) { let o = e.localNames = []; for (let r = 0; r < t.length; r += 2) {
    let i = n[t[r + 1]];
    if (i == null)
        throw new T(-301, !1);
    o.push(t[r], i);
} }
function WS(e, t, n) { t.componentOffset = n, (e.components ??= []).push(t.index); }
function zS(e, t, n, o, r, i, s) { let a = o.length, c = !1; for (let f = 0; f < a; f++) {
    let p = o[f];
    !c && _e(p) && (c = !0, WS(e, n, f)), tu(Is(n, t), e, p.type);
} XS(n, e.data.length, a); for (let f = 0; f < a; f++) {
    let p = o[f];
    p.providersResolver && p.providersResolver(p);
} let l = !1, u = !1, d = oi(e, t, a, null); a > 0 && (n.directiveToIndex = new Map); for (let f = 0; f < a; f++) {
    let p = o[f];
    if (n.mergedAttrs = ao(n.mergedAttrs, p.hostAttrs), ZS(e, n, t, d, p), JS(d, p, r), s !== null && s.has(p)) {
        let [m, v] = s.get(p);
        n.directiveToIndex.set(p.type, [d, m + n.directiveStart, v + n.directiveStart]);
    }
    else
        (i === null || !i.has(p)) && n.directiveToIndex.set(p.type, d);
    p.contentQueries !== null && (n.flags |= 4), (p.hostBindings !== null || p.hostAttrs !== null || p.hostVars !== 0) && (n.flags |= 64);
    let h = p.type.prototype;
    !l && (h.ngOnChanges || h.ngOnInit || h.ngDoCheck) && ((e.preOrderHooks ??= []).push(n.index), l = !0), !u && (h.ngOnChanges || h.ngDoCheck) && ((e.preOrderCheckHooks ??= []).push(n.index), u = !0), d++;
} QS(e, n, i); }
function QS(e, t, n) { for (let o = t.directiveStart; o < t.directiveEnd; o++) {
    let r = e.data[o];
    if (n === null || !n.has(r))
        Kh(0, t, r, o), Kh(1, t, r, o), Xh(t, o, !1);
    else {
        let i = n.get(r);
        Jh(0, t, i, o), Jh(1, t, i, o), Xh(t, o, !0);
    }
} }
function Kh(e, t, n, o) { let r = e === 0 ? n.inputs : n.outputs; for (let i in r)
    if (r.hasOwnProperty(i)) {
        let s;
        e === 0 ? s = t.inputs ??= {} : s = t.outputs ??= {}, s[i] ??= [], s[i].push(o), wv(t, i);
    } }
function Jh(e, t, n, o) { let r = e === 0 ? n.inputs : n.outputs; for (let i in r)
    if (r.hasOwnProperty(i)) {
        let s = r[i], a;
        e === 0 ? a = t.hostDirectiveInputs ??= {} : a = t.hostDirectiveOutputs ??= {}, a[s] ??= [], a[s].push(o, i), wv(t, s);
    } }
function wv(e, t) { t === "class" ? e.flags |= 8 : t === "style" && (e.flags |= 16); }
function Xh(e, t, n) { let { attrs: o, inputs: r, hostDirectiveInputs: i } = e; if (o === null || !n && r === null || n && i === null || Sd(e)) {
    e.initialInputs ??= [], e.initialInputs.push(null);
    return;
} let s = null, a = 0; for (; a < o.length;) {
    let c = o[a];
    if (c === 0) {
        a += 4;
        continue;
    }
    else if (c === 5) {
        a += 2;
        continue;
    }
    else if (typeof c == "number")
        break;
    if (!n && r.hasOwnProperty(c)) {
        let l = r[c];
        for (let u of l)
            if (u === t) {
                s ??= [], s.push(c, o[a + 1]);
                break;
            }
    }
    else if (n && i.hasOwnProperty(c)) {
        let l = i[c];
        for (let u = 0; u < l.length; u += 2)
            if (l[u] === t) {
                s ??= [], s.push(l[u + 1], o[a + 1]);
                break;
            }
    }
    a += 2;
} e.initialInputs ??= [], e.initialInputs.push(s); }
function ZS(e, t, n, o, r) { e.data[o] = r; let i = r.factory || (r.factory = kt(r.type, !0)), s = new gn(i, _e(r), Po, null); e.blueprint[o] = s, n[o] = s, YS(e, t, o, oi(e, n, r.hostVars, H), r); }
function YS(e, t, n, o, r) { let i = r.hostBindings; if (i) {
    let s = e.hostBindingOpCodes;
    s === null && (s = e.hostBindingOpCodes = []);
    let a = ~t.index;
    KS(s) != a && s.push(a), s.push(n, o, i);
} }
function KS(e) { let t = e.length; for (; t > 0;) {
    let n = e[--t];
    if (typeof n == "number" && n < 0)
        return n;
} return 0; }
function JS(e, t, n) { if (n) {
    if (t.exportAs)
        for (let o = 0; o < t.exportAs.length; o++)
            n[t.exportAs[o]] = e;
    _e(t) && (n[""] = e);
} }
function XS(e, t, n) { e.flags |= 1, e.directiveStart = t, e.directiveEnd = t + n, e.providerIndexes = t; }
function Yd(e, t, n, o, r, i, s, a) { let c = t[y], l = c.consts, u = pe(l, s), d = wn(c, e, n, o, u); return i && Nv(c, t, d, pe(l, a), r), d.mergedAttrs = ao(d.mergedAttrs, d.attrs), d.attrs !== null && As(d, d.attrs, !1), d.mergedAttrs !== null && As(d, d.mergedAttrs, !0), c.queries !== null && c.queries.elementStart(c, d), d; }
function Kd(e, t) { zg(e, t), Wc(t) && e.queries.elementEnd(t); }
function _v(e, t, n, o, r, i) { let s = t.consts, a = pe(s, r), c = wn(t, e, n, o, a); if (c.mergedAttrs = ao(c.mergedAttrs, c.attrs), i != null) {
    let l = pe(s, i);
    c.localNames = [];
    for (let u = 0; u < l.length; u += 2)
        c.localNames.push(l[u], -1);
} return c.attrs !== null && As(c, c.attrs, !1), c.mergedAttrs !== null && As(c, c.mergedAttrs, !0), t.queries !== null && t.queries.elementStart(t, c), c; }
function Vr(e) { return Sa(e) ? Array.isArray(e) || !(e instanceof Map) && Symbol.iterator in e : !1; }
function eb(e, t, n) { let o = e[Symbol.iterator](), r = t[Symbol.iterator](); for (;;) {
    let i = o.next(), s = r.next();
    if (i.done && s.done)
        return !0;
    if (i.done || s.done || !n(i.value, s.value))
        return !1;
} }
function Sv(e, t) { if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
        t(e[n]);
else {
    let n = e[Symbol.iterator](), o;
    for (; !(o = n.next()).done;)
        t(o.value);
} }
function Sa(e) { return e !== null && (typeof e == "function" || typeof e == "object"); }
function bv(e, t) { let n = Vr(e), o = Vr(t); return n && o ? eb(e, t, bv) : !n && (e && (typeof e == "object" || typeof e == "function")) && !o && (t && (typeof t == "object" || typeof t == "function")) ? !0 : Object.is(e, t); }
function lt(e, t, n) { return e[t] = n; }
function ci(e, t) { return e[t]; }
function Q(e, t, n) { if (n === H)
    return !1; let o = e[t]; return Object.is(o, n) ? !1 : (e[t] = n, !0); }
function vn(e, t, n, o) { let r = Q(e, t, n); return Q(e, t + 1, o) || r; }
function ba(e, t, n, o, r) { let i = vn(e, t, n, o); return Q(e, t + 2, r) || i; }
function Ve(e, t, n, o, r, i) { let s = vn(e, t, n, o); return vn(e, t + 2, r, i) || s; }
function Dr(e, t, n) { return function o(r) { let i = we(e) ? ge(e.index, t) : t; ii(i, 5); let s = t[V], a = eg(t, s, n, r), c = o.__ngNextListenerFn__; for (; c;)
    a = eg(t, s, c, r) && a, c = c.__ngNextListenerFn__; return a; }; }
function eg(e, t, n, o) { let r = Nh(null); try {
    return j(6, t, n), n(o) !== !1;
}
catch (i) {
    return $d(e, i), !1;
}
finally {
    j(7, t, n), Nh(r);
} }
function Rv(e, t, n, o, r, i, s, a) { let c = Fn(e), l = !1, u = null; if (!o && c && (u = tb(t, n, i, e.index)), u !== null) {
    let d = u.__ngLastListenerFn__ || u;
    d.__ngNextListenerFn__ = s, u.__ngLastListenerFn__ = s, l = !0;
}
else {
    let d = ce(e, n), f = o ? o(d) : d;
    tw(n, f, i, a);
    let p = r.listen(f, i, a), h = o ? m => o(k(m[e.index])) : e.index;
    Av(h, t, n, i, a, p, !1);
} return l; }
function tb(e, t, n, o) { let r = e.cleanup; if (r != null)
    for (let i = 0; i < r.length - 1; i += 2) {
        let s = r[i];
        if (s === n && r[i + 1] === o) {
            let a = t[xt], c = r[i + 2];
            return a && a.length > c ? a[c] : null;
        }
        typeof s == "string" && (i += 2);
    } return null; }
function Av(e, t, n, o, r, i, s) { let a = t.firstCreatePass ? Xc(t) : null, c = Jc(n), l = c.length; c.push(r, i), a && a.push(o, e, l, (l + 1) * (s ? -1 : 1)); }
function nb(e, t, n, o, r) { let i = Dr(e, t, n), s = ob(e, t, o, r, i); }
function ob(e, t, n, o, r) { let i = null, s = null, a = null, c = !1, l = e.directiveToIndex.get(n.type); if (typeof l == "number" ? i = l : [i, s, a] = l, s !== null && a !== null && e.hostDirectiveOutputs?.hasOwnProperty(o)) {
    let u = e.hostDirectiveOutputs[o];
    for (let d = 0; d < u.length; d += 2) {
        let f = u[d];
        if (f >= s && f <= a)
            c = !0, Os(e, t, f, u[d + 1], o, r);
        else if (f > a)
            break;
    }
} return n.outputs.hasOwnProperty(o) && (c = !0, Os(e, t, i, o, o, r)), c; }
function Os(e, t, n, o, r, i) { let s = t[n], a = t[y], l = a.data[n].outputs[o], d = s[l].subscribe(i); Av(e.index, a, t, r, i, d, !0); }
var Ut = Symbol("BINDING"), rb = { kind: "input", requiredVars: 1 }, ib = { kind: "output", requiredVars: 0 };
function sb(e, t, n) { let o = g(), r = ye(); if (Q(o, r, n)) {
    let i = o[y], s = xe(), a = ge(s.index, o);
    ii(a, 1);
    let c = i.directiveRegistry[e], l = S_(s, i, o, c, t, n);
} }
function Ov(e, t) { let n = { [Ut]: rb, update: () => sb(n.targetIdx, e, t()) }; return n; }
function kv(e, t) { let n = { [Ut]: ib, create: () => { let o = g(), r = _(), s = o[y].directiveRegistry[n.targetIdx]; nb(r, o, t, s, e); } }; return n; }
function ab(e, t) { let n = Ov(e, t), o = kv(e + "Change", i => t.set(i)); return { [Ut]: { kind: "twoWay", requiredVars: n[Ut].requiredVars + o[Ut].requiredVars }, set targetIdx(i) { n.targetIdx = i, o.targetIdx = i; }, create: o.create, update: n.update }; }
var ks = class extends ai {
    ngModule;
    constructor(t) { super(), this.ngModule = t; }
    resolveComponentFactory(t) { let n = q(t); return new Gt(n, this.ngModule); }
};
function cb(e) { return Object.keys(e).map(t => { let [n, o, r] = e[t], i = { propName: n, templateName: t, isSignal: (o & fa.SignalBased) !== 0 }; return r && (i.transform = r), i; }); }
function lb(e) { return Object.keys(e).map(t => ({ propName: e[t], templateName: t })); }
function ub(e, t, n) { let o = t instanceof be ? t : t?.injector; return o && e.getStandaloneInjector !== null && (o = e.getStandaloneInjector(o) || o), o ? new to(n, o) : n; }
function db(e) { let t = e.get(jr, null); if (t === null)
    throw new T(407, !1); let n = e.get(Cv, null), o = e.get(Ne, null); return { rendererFactory: t, sanitizer: n, changeDetectionScheduler: o, ngReflect: !1 }; }
function fb(e, t) { let n = xv(e); return ua(t, n, n === "svg" ? Qc : n === "math" ? Zc : null); }
function xv(e) { return (e.selectors[0][0] || "div").toLowerCase(); }
var Gt = class extends _a {
    componentDef;
    ngModule;
    selector;
    componentType;
    ngContentSelectors;
    isBoundToModule;
    cachedInputs = null;
    cachedOutputs = null;
    get inputs() { return this.cachedInputs ??= cb(this.componentDef.inputs), this.cachedInputs; }
    get outputs() { return this.cachedOutputs ??= lb(this.componentDef.outputs), this.cachedOutputs; }
    constructor(t, n) { super(), this.componentDef = t, this.ngModule = n, this.componentType = t.type, this.selector = i_(t.selectors), this.ngContentSelectors = t.ngContentSelectors ?? [], this.isBoundToModule = !!n; }
    create(t, n, o, r, i, s) { j(22); let a = A(null); try {
        let c = this.componentDef, l = pb(o, c, s, i), u = ub(c, r || this.ngModule, t), d = db(u), f = d.rendererFactory.createRenderer(null, c), p = o ? E_(f, o, c.encapsulation, u) : fb(c, f), h = s?.some(tg) || i?.some(D => typeof D != "function" && D.bindings.some(tg)), m = da(null, l, null, 512 | Od(c), null, null, d, f, u, null, Vm(p, u, !0));
        m[I] = p, zi(m);
        let v = null;
        try {
            let D = Yd(I, m, 2, "#host", () => l.directiveRegistry, !0, 0);
            p && (Dy(f, p, D), je(p, m)), ha(l, m, D), Td(l, D, m), Kd(l, D), n !== void 0 && gb(D, this.ngContentSelectors, n), v = ge(D.index, m), m[V] = v[V], Ea(l, m, null);
        }
        catch (D) {
            throw v !== null && ou(v), ou(m), D;
        }
        finally {
            j(23), Qi();
        }
        return new xs(this.componentType, m, !!h);
    }
    finally {
        A(a);
    } }
};
function pb(e, t, n, o) { let r = e ? ["ng-version", "20.3.0"] : s_(t.selectors[0]), i = null, s = null, a = 0; if (n)
    for (let u of n)
        a += u[Ut].requiredVars, u.create && (u.targetIdx = 0, (i ??= []).push(u)), u.update && (u.targetIdx = 0, (s ??= []).push(u)); if (o)
    for (let u = 0; u < o.length; u++) {
        let d = o[u];
        if (typeof d != "function")
            for (let f of d.bindings) {
                a += f[Ut].requiredVars;
                let p = u + 1;
                f.create && (f.targetIdx = p, (i ??= []).push(f)), f.update && (f.targetIdx = p, (s ??= []).push(f));
            }
    } let c = [t]; if (o)
    for (let u of o) {
        let d = typeof u == "function" ? u : u.type, f = Ae(d);
        c.push(f);
    } return Ad(0, null, hb(i, s), 1, a, c, null, null, null, [r], null); }
function hb(e, t) { return !e && !t ? null : n => { if (n & 1 && e)
    for (let o of e)
        o.create(); if (n & 2 && t)
    for (let o of t)
        o.update(); }; }
function tg(e) { let t = e[Ut].kind; return t === "input" || t === "twoWay"; }
var xs = class extends Tv {
    _rootLView;
    _hasInputBindings;
    instance;
    hostView;
    changeDetectorRef;
    componentType;
    location;
    previousInputValues = null;
    _tNode;
    constructor(t, n, o) { super(), this._rootLView = n, this._hasInputBindings = o, this._tNode = ht(n[y], I), this.location = To(this._tNode, n), this.instance = ge(this._tNode.index, n)[V], this.hostView = this.changeDetectorRef = new qt(n, void 0), this.componentType = t; }
    setInput(t, n) { this._hasInputBindings; let o = this._tNode; if (this.previousInputValues ??= new Map, this.previousInputValues.has(t) && Object.is(this.previousInputValues.get(t), n))
        return; let r = this._rootLView, i = va(o, r[y], r, t, n); this.previousInputValues.set(t, n); let s = ge(o.index, r); ii(s, 1); }
    get injector() { return new $t(this._tNode, this._rootLView); }
    destroy() { this.hostView.destroy(); }
    onDestroy(t) { this.hostView.onDestroy(t); }
};
function gb(e, t, n) { let o = e.projection = []; for (let r = 0; r < t.length; r++) {
    let i = n[r];
    o.push(i != null && i.length ? Array.from(i) : null);
} }
var Ra = (() => { class e {
    static __NG_ELEMENT_ID__ = mb;
} return e; })();
function mb() { let e = _(); return Lv(e, g()); }
var yb = Ra, Pv = class extends yb {
    _lContainer;
    _hostTNode;
    _hostLView;
    constructor(t, n, o) { super(), this._lContainer = t, this._hostTNode = n, this._hostLView = o; }
    get element() { return To(this._hostTNode, this._hostLView); }
    get injector() { return new $t(this._hostTNode, this._hostLView); }
    get parentInjector() { let t = od(this._hostTNode, this._hostLView); if (Kg(t)) {
        let n = vs(t, this._hostLView), o = ys(t), r = n[y].data[o + 8];
        return new $t(r, n);
    }
    else
        return new $t(null, this._hostLView); }
    clear() { for (; this.length > 0;)
        this.remove(this.length - 1); }
    get(t) { let n = ng(this._lContainer); return n !== null && n[t] || null; }
    get length() { return this._lContainer.length - Z; }
    createEmbeddedView(t, n, o) { let r, i; typeof o == "number" ? r = o : o != null && (r = o.index, i = o.injector); let s = Fr(this._lContainer, t.ssrId), a = t.createEmbeddedViewImpl(n || {}, i, s); return this.insertImpl(a, r, yn(this._hostTNode, s)), a; }
    createComponent(t, n, o, r, i, s, a) { let c = t && !yr(t), l; if (c)
        l = n;
    else {
        let v = n || {};
        l = v.index, o = v.injector, r = v.projectableNodes, i = v.environmentInjector || v.ngModuleRef, s = v.directives, a = v.bindings;
    } let u = c ? t : new Gt(q(t)), d = o || this.parentInjector; if (!i && u.ngModule == null) {
        let D = (c ? d : this.parentInjector).get(be, null);
        D && (i = D);
    } let f = q(u.componentType ?? {}), p = Fr(this._lContainer, f?.id ?? null), h = p?.firstChild ?? null, m = u.create(d, r, h, i, s, a); return this.insertImpl(m.hostView, l, yn(this._hostTNode, p)), m; }
    insert(t, n) { return this.insertImpl(t, n, !0); }
    insertImpl(t, n, o) { let r = t._lView; if (dh(r)) {
        let a = this.indexOf(t);
        if (a !== -1)
            this.detach(a);
        else {
            let c = r[G], l = new Pv(c, c[se], c[G]);
            l.detach(l.indexOf(t));
        }
    } let i = this._adjustIndex(n), s = this._lContainer; return ko(s, r, i, o), t.attachToViewContainerRef(), Lc(Hl(s), i, t), t; }
    move(t, n) { return this.insert(t, n); }
    indexOf(t) { let n = ng(this._lContainer); return n !== null ? n.indexOf(t) : -1; }
    remove(t) { let n = this._adjustIndex(t, -1), o = Pr(this._lContainer, n); o && (tr(Hl(this._lContainer), n), ri(o[y], o)); }
    detach(t) { let n = this._adjustIndex(t, -1), o = Pr(this._lContainer, n); return o && tr(Hl(this._lContainer), n) != null ? new qt(o) : null; }
    _adjustIndex(t, n = 0) { return t ?? this.length + n; }
};
function ng(e) { return e[sr]; }
function Hl(e) { return e[sr] || (e[sr] = []); }
function Lv(e, t) { let n, o = t[e.index]; return Y(o) ? n = o : (n = Qy(o, t, null, e), t[e.index] = n, kd(t, n)), Fv(n, t, e, o), new Pv(n, e, t); }
function vb(e, t) { let n = e[w], o = n.createComment(""), r = ce(t, e), i = n.parentNode(r); return mn(n, i, o, n.nextSibling(r), !1), o; }
var Fv = Vv, Jd = () => !1;
function jv(e, t, n) { return Jd(e, t, n); }
function Vv(e, t, n, o) { if (e[Ge])
    return; let r; n.type & 8 ? r = k(o) : r = vb(t, n), e[Ge] = r; }
function Eb(e, t, n) { if (e[Ge] && e[ke])
    return !0; let o = n[ae], r = t.index - I; if (!o || Mo(t) || aa(o, r))
    return !1; let s = au(o, r), a = o.data[No]?.[r], [c, l] = FS(s, a); return e[Ge] = c, e[ke] = l, !0; }
function Ib(e, t, n, o) { Jd(e, n, t) || Vv(e, t, n, o); }
function Hv() { Fv = Ib, Jd = Eb; }
var _u = class e {
    queryList;
    matches = null;
    constructor(t) { this.queryList = t; }
    clone() { return new e(this.queryList); }
    setDirty() { this.queryList.setDirty(); }
}, Su = class e {
    queries;
    constructor(t = []) { this.queries = t; }
    createEmbeddedView(t) { let n = t.queries; if (n !== null) {
        let o = t.contentQueries !== null ? t.contentQueries[0] : n.length, r = [];
        for (let i = 0; i < o; i++) {
            let s = n.getByIndex(i), a = this.queries[s.indexInDeclarationView];
            r.push(a.clone());
        }
        return new e(r);
    } return null; }
    insertView(t) { this.dirtyQueriesWithMatches(t); }
    detachView(t) { this.dirtyQueriesWithMatches(t); }
    finishViewCreation(t) { this.dirtyQueriesWithMatches(t); }
    dirtyQueriesWithMatches(t) { for (let n = 0; n < this.queries.length; n++)
        ef(t, n).matches !== null && this.queries[n].setDirty(); }
}, Ps = class {
    flags;
    read;
    predicate;
    constructor(t, n, o = null) { this.flags = n, this.read = o, typeof t == "string" ? this.predicate = Nb(t) : this.predicate = t; }
}, bu = class e {
    queries;
    constructor(t = []) { this.queries = t; }
    elementStart(t, n) { for (let o = 0; o < this.queries.length; o++)
        this.queries[o].elementStart(t, n); }
    elementEnd(t) { for (let n = 0; n < this.queries.length; n++)
        this.queries[n].elementEnd(t); }
    embeddedTView(t) { let n = null; for (let o = 0; o < this.length; o++) {
        let r = n !== null ? n.length : 0, i = this.getByIndex(o).embeddedTView(t, r);
        i && (i.indexInDeclarationView = o, n !== null ? n.push(i) : n = [i]);
    } return n !== null ? new e(n) : null; }
    template(t, n) { for (let o = 0; o < this.queries.length; o++)
        this.queries[o].template(t, n); }
    getByIndex(t) { return this.queries[t]; }
    get length() { return this.queries.length; }
    track(t) { this.queries.push(t); }
}, Ru = class e {
    metadata;
    matches = null;
    indexInDeclarationView = -1;
    crossesNgTemplate = !1;
    _declarationNodeIndex;
    _appliesToNextNode = !0;
    constructor(t, n = -1) { this.metadata = t, this._declarationNodeIndex = n; }
    elementStart(t, n) { this.isApplyingToNode(n) && this.matchTNode(t, n); }
    elementEnd(t) { this._declarationNodeIndex === t.index && (this._appliesToNextNode = !1); }
    template(t, n) { this.elementStart(t, n); }
    embeddedTView(t, n) { return this.isApplyingToNode(t) ? (this.crossesNgTemplate = !0, this.addMatch(-t.index, n), new e(this.metadata)) : null; }
    isApplyingToNode(t) { if (this._appliesToNextNode && (this.metadata.flags & 1) !== 1) {
        let n = this._declarationNodeIndex, o = t.parent;
        for (; o !== null && o.type & 8 && o.index !== n;)
            o = o.parent;
        return n === (o !== null ? o.index : -1);
    } return this._appliesToNextNode; }
    matchTNode(t, n) { let o = this.metadata.predicate; if (Array.isArray(o))
        for (let r = 0; r < o.length; r++) {
            let i = o[r];
            this.matchTNodeWithReadOption(t, n, Db(n, i)), this.matchTNodeWithReadOption(t, n, as(n, t, i, !1, !1));
        }
    else
        o === Lr ? n.type & 4 && this.matchTNodeWithReadOption(t, n, -1) : this.matchTNodeWithReadOption(t, n, as(n, t, o, !1, !1)); }
    matchTNodeWithReadOption(t, n, o) { if (o !== null) {
        let r = this.metadata.read;
        if (r !== null)
            if (r === Qr || r === Ra || r === Lr && n.type & 4)
                this.addMatch(n.index, -2);
            else {
                let i = as(n, t, r, !1, !1);
                i !== null && this.addMatch(n.index, i);
            }
        else
            this.addMatch(n.index, o);
    } }
    addMatch(t, n) { this.matches === null ? this.matches = [t, n] : this.matches.push(t, n); }
};
function Db(e, t) { let n = e.localNames; if (n !== null) {
    for (let o = 0; o < n.length; o += 2)
        if (n[o] === t)
            return n[o + 1];
} return null; }
function Tb(e, t) { return e.type & 11 ? To(e, t) : e.type & 4 ? Da(e, t) : null; }
function Cb(e, t, n, o) { return n === -1 ? Tb(t, e) : n === -2 ? Mb(e, t, o) : Ar(e, e[y], n, t); }
function Mb(e, t, n) { if (n === Qr)
    return To(t, e); if (n === Lr)
    return Da(t, e); if (n === Ra)
    return Lv(t, e); }
function Bv(e, t, n, o) { let r = t[et].queries[o]; if (r.matches === null) {
    let i = e.data, s = n.matches, a = [];
    for (let c = 0; s !== null && c < s.length; c += 2) {
        let l = s[c];
        if (l < 0)
            a.push(null);
        else {
            let u = i[l];
            a.push(Cb(t, u, s[c + 1], n.metadata.read));
        }
    }
    r.matches = a;
} return r.matches; }
function Au(e, t, n, o) { let r = e.queries.getByIndex(n), i = r.matches; if (i !== null) {
    let s = Bv(e, t, r, n);
    for (let a = 0; a < i.length; a += 2) {
        let c = i[a];
        if (c > 0)
            o.push(s[a / 2]);
        else {
            let l = i[a + 1], u = t[-c];
            for (let d = Z; d < u.length; d++) {
                let f = u[d];
                f[ft] === f[G] && Au(f[y], f, l, o);
            }
            if (u[sn] !== null) {
                let d = u[sn];
                for (let f = 0; f < d.length; f++) {
                    let p = d[f];
                    Au(p[y], p, l, o);
                }
            }
        }
    }
} return o; }
function Xd(e, t) { return e[et].queries[t].queryList; }
function $v(e, t, n) { let o = new Ds((n & 4) === 4); return el(e, t, o, o.destroy), (t[et] ??= new Su).queries.push(new _u(o)) - 1; }
function Uv(e, t, n) { let o = R(); return o.firstCreatePass && (Gv(o, new Ps(e, t, n), -1), (t & 2) === 2 && (o.staticViewQueries = !0)), $v(o, g(), t); }
function qv(e, t, n, o) { let r = R(); if (r.firstCreatePass) {
    let i = _();
    Gv(r, new Ps(t, n, o), i.index), wb(r, e), (n & 2) === 2 && (r.staticContentQueries = !0);
} return $v(r, g(), n); }
function Nb(e) { return e.split(",").map(t => t.trim()); }
function Gv(e, t, n) { e.queries === null && (e.queries = new bu), e.queries.track(new Ru(t, n)); }
function wb(e, t) { let n = e.contentQueries || (e.contentQueries = []), o = n.length ? n[n.length - 1] : -1; t !== o && n.push(e.queries.length - 1, t); }
function ef(e, t) { return e.queries.getByIndex(t); }
function Wv(e, t) { let n = e[y], o = ef(n, t); return o.crossesNgTemplate ? Au(n, e, t, []) : Bv(n, e, o, t); }
function tf(e, t, n) { let o, r = Mi(() => { o._dirtyCounter(); let i = _b(o, e); if (t && i === void 0)
    throw new T(-951, !1); return i; }); return o = r[re], o._dirtyCounter = Vt(0), o._flatValue = void 0, r; }
function nf(e) { return tf(!0, !1, e); }
function of(e) { return tf(!0, !0, e); }
function rf(e) { return tf(!1, !1, e); }
function zv(e, t) { let n = e[re]; n._lView = g(), n._queryIndex = t, n._queryList = Xd(n._lView, t), n._queryList.onDirty(() => n._dirtyCounter.update(o => o + 1)); }
function _b(e, t) { let n = e._lView, o = e._queryIndex; if (n === void 0 || o === void 0 || n[M] & 4)
    return t ? void 0 : x; let r = Xd(n, o), i = Wv(n, o); return r.reset(i, lm), t ? r.first : r._changesDetected || e._flatValue === void 0 ? e._flatValue = r.toArray() : e._flatValue; }
function Qv(e) { let t = [], n = new Map; function o(r) { let i = n.get(r); if (!i) {
    let s = e(r);
    n.set(r, i = s.then(a => Ab(r, a)));
} return i; } return uo.forEach((r, i) => { let s = []; r.templateUrl && s.push(o(r.templateUrl).then(l => { r.template = l; })); let a = typeof r.styles == "string" ? [r.styles] : r.styles || []; if (r.styles = a, r.styleUrl && r.styleUrls?.length)
    throw new Error("@Component cannot define both `styleUrl` and `styleUrls`. Use `styleUrl` if the component has one stylesheet, or `styleUrls` if it has multiple"); if (r.styleUrls?.length) {
    let l = r.styles.length, u = r.styleUrls;
    r.styleUrls.forEach((d, f) => { a.push(""), s.push(o(d).then(p => { a[l + f] = p, u.splice(u.indexOf(d), 1), u.length == 0 && (r.styleUrls = void 0); })); });
}
else
    r.styleUrl && s.push(o(r.styleUrl).then(l => { a.push(l), r.styleUrl = void 0; })); let c = Promise.all(s).then(() => Ob(i)); t.push(c); }), Yv(), Promise.all(t).then(() => { }); }
var uo = new Map, Hr = new Set;
function Sb(e, t) { Zv(t) && (uo.set(e, t), Hr.add(e)); }
function bb(e) { return Hr.has(e); }
function Zv(e) { return !!(e.templateUrl && !e.hasOwnProperty("template") || e.styleUrls && e.styleUrls.length || e.styleUrl); }
function Yv() { let e = uo; return uo = new Map, e; }
function Rb(e) { Hr.clear(), e.forEach((t, n) => Hr.add(n)), uo = e; }
function Kv() { return uo.size === 0; }
function Ab(e, t) { return typeof t == "string" ? t : t.status !== void 0 && t.status !== 200 ? Promise.reject(new T(918, !1)) : t.text(); }
function Ob(e) { Hr.delete(e); }
var Ou = new Map, Jv = !0;
function kb(e, t, n) { if (t && t !== n && Jv)
    throw new Error(`Duplicate module registered for ${e} - ${He(t)} vs ${He(t.name)}`); }
function sf(e, t) { let n = Ou.get(t) || null; kb(t, n, e), Ou.set(t, e); }
function af(e) { return Ou.get(e); }
function xb(e) { Jv = !e; }
function Xv(e, t, n) { let o = g(), r = xe(), i = ce(r, o); if (r.type === 2 && t.toLowerCase() === "iframe") {
    let s = i;
    s.src = "", s.srcdoc = bo(""), ni(o[w], s);
    let a = !1;
    throw new T(-910, a);
} return e; }
var og = new Set;
function ee(e) { og.has(e) || (og.add(e), performance?.mark?.("mark_feature_usage", { detail: { feature: e } })); }
var fo = class {
}, eE = class {
};
function tE(e, t) { return new po(e, t ?? null, []); }
var Pb = tE, po = class extends fo {
    ngModuleType;
    _parent;
    _bootstrapComponents = [];
    _r3Injector;
    instance;
    destroyCbs = [];
    componentFactoryResolver = new ks(this);
    constructor(t, n, o, r = !0) { super(), this.ngModuleType = t, this._parent = n; let i = tn(t); this._bootstrapComponents = Yn(i.bootstrap), this._r3Injector = Tl(t, n, [{ provide: fo, useValue: this }, { provide: ai, useValue: this.componentFactoryResolver }, ...o], He(t), new Set(["environment"])), r && this.resolveInjectorInitializers(); }
    resolveInjectorInitializers() { this._r3Injector.resolveInjectorInitializers(), this.instance = this._r3Injector.get(this.ngModuleType); }
    get injector() { return this._r3Injector; }
    destroy() { let t = this._r3Injector; !t.destroyed && t.destroy(), this.destroyCbs.forEach(n => n()), this.destroyCbs = null; }
    onDestroy(t) { this.destroyCbs.push(t); }
}, ho = class extends eE {
    moduleType;
    constructor(t) { super(), this.moduleType = t; }
    create(t) { return new po(this.moduleType, t, []); }
};
function nE(e, t, n) { return new po(e, t, n, !1); }
var Br = class extends fo {
    injector;
    componentFactoryResolver = new ks(this);
    instance = null;
    constructor(t) { super(); let n = new Jt([...t.providers, { provide: fo, useValue: this }, { provide: ai, useValue: this.componentFactoryResolver }], t.parent || Pn(), t.debugName, new Set(["environment"])); this.injector = n, t.runEnvironmentInitializers && n.resolveInjectorInitializers(); }
    destroy() { this.injector.destroy(); }
    onDestroy(t) { this.injector.onDestroy(t); }
};
function cf(e, t, n = null) { return new Br({ providers: e, parent: t, debugName: n, runEnvironmentInitializers: !0 }).injector; }
var Lb = (() => { class e {
    _injector;
    cachedInjectors = new Map;
    constructor(n) { this._injector = n; }
    getOrCreateStandaloneInjector(n) { if (!n.standalone)
        return null; if (!this.cachedInjectors.has(n)) {
        let o = Pi(!1, n.type), r = o.length > 0 ? cf([o], this._injector, `Standalone[${n.type.name}]`) : null;
        this.cachedInjectors.set(n, r);
    } return this.cachedInjectors.get(n); }
    ngOnDestroy() { try {
        for (let n of this.cachedInjectors.values())
            n !== null && n.destroy();
    }
    finally {
        this.cachedInjectors.clear();
    } }
    static \u0275prov = F({ token: e, providedIn: "environment", factory: () => new e(de(be)) });
} return e; })();
function oE(e) { return ct(() => { let t = aE(e), n = Me(U({}, t), { decls: e.decls, vars: e.vars, template: e.template, consts: e.consts || null, ngContentSelectors: e.ngContentSelectors, onPush: e.changeDetection === Zs.OnPush, directiveDefs: null, pipeDefs: null, dependencies: t.standalone && e.dependencies || null, getStandaloneInjector: t.standalone ? r => r.get(Lb).getOrCreateStandaloneInjector(n) : null, getExternalStyles: null, signals: e.signals ?? !1, data: e.data || {}, encapsulation: e.encapsulation || It.Emulated, styles: e.styles || x, _: null, schemas: e.schemas || null, tView: null, id: "" }); t.standalone && ee("NgStandalone"), cE(n); let o = e.dependencies; return n.directiveDefs = Ls(o, rE), n.pipeDefs = Ls(o, $e), n.id = Hb(n), n; }); }
function rE(e) { return q(e) || Ae(e); }
function lf(e) { return ct(() => ({ type: e.type, bootstrap: e.bootstrap || x, declarations: e.declarations || x, imports: e.imports || x, exports: e.exports || x, transitiveCompileScopes: null, schemas: e.schemas || null, id: e.id || null })); }
function Fb(e, t) { if (e == null)
    return Pe; let n = {}; for (let o in e)
    if (e.hasOwnProperty(o)) {
        let r = e[o], i, s, a, c;
        Array.isArray(r) ? (a = r[0], i = r[1], s = r[2] ?? i, c = r[3] || null) : (i = r, s = r, a = fa.None, c = null), n[i] = [o, a, c], t[i] = s;
    } return n; }
function jb(e) { if (e == null)
    return Pe; let t = {}; for (let n in e)
    e.hasOwnProperty(n) && (t[e[n]] = n); return t; }
function iE(e) { return ct(() => { let t = aE(e); return cE(t), t; }); }
function sE(e) { return { type: e.type, name: e.name, factory: null, pure: e.pure !== !1, standalone: e.standalone ?? !0, onDestroy: e.type.prototype.ngOnDestroy || null }; }
function aE(e) { let t = {}; return { type: e.type, providersResolver: null, factory: null, hostBindings: e.hostBindings || null, hostVars: e.hostVars || 0, hostAttrs: e.hostAttrs || null, contentQueries: e.contentQueries || null, declaredInputs: t, inputConfig: e.inputs || Pe, exportAs: e.exportAs || null, standalone: e.standalone ?? !0, signals: e.signals === !0, selectors: e.selectors || x, viewQuery: e.viewQuery || null, features: e.features || null, setInput: null, resolveHostDirectives: null, hostDirectives: null, inputs: Fb(e.inputs, t), outputs: jb(e.outputs), debugInfo: null }; }
function cE(e) { e.features?.forEach(t => t(e)); }
function Ls(e, t) { return e ? () => { let n = typeof e == "function" ? e() : e, o = []; for (let r of n) {
    let i = t(r);
    i !== null && o.push(i);
} return o; } : null; }
var Vb = new Map;
function Hb(e) { let t = 0, n = typeof e.consts == "function" ? "" : e.consts, o = [e.selectors, e.ngContentSelectors, e.hostVars, e.hostAttrs, n, e.vars, e.decls, e.encapsulation, e.standalone, e.signals, e.exportAs, JSON.stringify(e.inputs), JSON.stringify(e.outputs), Object.getOwnPropertyNames(e.type.prototype), !!e.contentQueries, !!e.viewQuery]; for (let i of o.join("|"))
    t = Math.imul(31, t) + i.charCodeAt(0) << 0; return t += 2147483648, "c" + t; }
function lE(e) { return Object.getPrototypeOf(e.prototype).constructor; }
function uf(e) { let t = lE(e.type), n = !0, o = [e]; for (; t;) {
    let r;
    if (_e(e))
        r = t.\u0275cmp || t.\u0275dir;
    else {
        if (t.\u0275cmp)
            throw new T(903, !1);
        r = t.\u0275dir;
    }
    if (r) {
        if (n) {
            o.push(r);
            let s = e;
            s.inputs = Bl(e.inputs), s.declaredInputs = Bl(e.declaredInputs), s.outputs = Bl(e.outputs);
            let a = r.hostBindings;
            a && Gb(e, a);
            let c = r.viewQuery, l = r.contentQueries;
            if (c && Ub(e, c), l && qb(e, l), Bb(e, r), Yp(e.outputs, r.outputs), _e(r) && r.data.animation) {
                let u = e.data;
                u.animation = (u.animation || []).concat(r.data.animation);
            }
        }
        let i = r.features;
        if (i)
            for (let s = 0; s < i.length; s++) {
                let a = i[s];
                a && a.ngInherit && a(e), a === uf && (n = !1);
            }
    }
    t = Object.getPrototypeOf(t);
} $b(o); }
function Bb(e, t) { for (let n in t.inputs) {
    if (!t.inputs.hasOwnProperty(n) || e.inputs.hasOwnProperty(n))
        continue;
    let o = t.inputs[n];
    o !== void 0 && (e.inputs[n] = o, e.declaredInputs[n] = t.declaredInputs[n]);
} }
function $b(e) { let t = 0, n = null; for (let o = e.length - 1; o >= 0; o--) {
    let r = e[o];
    r.hostVars = t += r.hostVars, r.hostAttrs = ao(r.hostAttrs, n = ao(n, r.hostAttrs));
} }
function Bl(e) { return e === Pe ? {} : e === x ? [] : e; }
function Ub(e, t) { let n = e.viewQuery; n ? e.viewQuery = (o, r) => { t(o, r), n(o, r); } : e.viewQuery = t; }
function qb(e, t) { let n = e.contentQueries; n ? e.contentQueries = (o, r, i) => { t(o, r, i), n(o, r, i); } : e.contentQueries = t; }
function Gb(e, t) { let n = e.hostBindings; n ? e.hostBindings = (o, r) => { t(o, r), n(o, r); } : e.hostBindings = t; }
var Wb = ["providersResolver"], zb = ["template", "decls", "consts", "vars", "onPush", "ngContentSelectors", "styles", "encapsulation", "schemas"];
function uE(e) { let t = lE(e.type), n; _e(e) ? n = t.\u0275cmp : n = t.\u0275dir; let o = e; for (let r of Wb)
    o[r] = n[r]; if (_e(n))
    for (let r of zb)
        o[r] = n[r]; }
function dE(e) { let t = n => { let o = Array.isArray(e); n.hostDirectives === null ? (n.resolveHostDirectives = Qb, n.hostDirectives = o ? e.map(ku) : [e]) : o ? n.hostDirectives.unshift(...e.map(ku)) : n.hostDirectives.unshift(e); }; return t.ngInherit = !0, t; }
function Qb(e) { let t = [], n = !1, o = null, r = null; for (let i = 0; i < e.length; i++) {
    let s = e[i];
    if (s.hostDirectives !== null) {
        let a = t.length;
        o ??= new Map, r ??= new Map, fE(s, t, o), r.set(s, [a, t.length - 1]);
    }
    i === 0 && _e(s) && (n = !0, t.push(s));
} for (let i = n ? 1 : 0; i < e.length; i++)
    t.push(e[i]); return [t, o, r]; }
function fE(e, t, n) { if (e.hostDirectives !== null)
    for (let o of e.hostDirectives)
        if (typeof o == "function") {
            let r = o();
            for (let i of r)
                rg(ku(i), t, n);
        }
        else
            rg(o, t, n); }
function rg(e, t, n) { let o = Ae(e.directive); Zb(o.declaredInputs, e.inputs), fE(o, t, n), n.set(o, e), t.push(o); }
function ku(e) { return typeof e == "function" ? { directive: O(e), inputs: Pe, outputs: Pe } : { directive: O(e.directive), inputs: ig(e.inputs), outputs: ig(e.outputs) }; }
function ig(e) { if (e === void 0 || e.length === 0)
    return Pe; let t = {}; for (let n = 0; n < e.length; n += 2)
    t[e[n]] = e[n + 1]; return t; }
function Zb(e, t) { for (let n in t)
    if (t.hasOwnProperty(n)) {
        let o = t[n], r = e[n];
        e[o] = r;
    } }
function pE(e, t, n, o, r, i, s, a) { if (n.firstCreatePass) {
    e.mergedAttrs = ao(e.mergedAttrs, e.attrs);
    let u = e.tView = Ad(2, e, r, i, s, n.directiveRegistry, n.pipeRegistry, null, n.schemas, n.consts, null);
    n.queries !== null && (n.queries.template(n, e), u.queries = n.queries.embeddedTView(e));
} a && (e.flags |= a), ot(e, !1); let c = hE(n, t, e, o); pr() && Fd(n, t, c, e), je(c, t); let l = Qy(c, t, c, e); t[o + I] = l, kd(t, l), jv(l, e, t); }
function Yb(e, t, n, o, r, i, s, a, c, l, u) { let d = n + I, f; return t.firstCreatePass ? (f = wn(t, d, 4, s || null, a || null), Ui() && Nv(t, e, f, pe(t.consts, l), Bd), zg(t, f)) : f = t.data[d], pE(f, e, t, n, o, r, i, c), Fn(f) && ha(t, e, f), l != null && Ao(e, f, u), f; }
function En(e, t, n, o, r, i, s, a, c, l, u) { let d = n + I, f; if (t.firstCreatePass) {
    if (f = wn(t, d, 4, s || null, a || null), l != null) {
        let p = pe(t.consts, l);
        f.localNames = [];
        for (let h = 0; h < p.length; h += 2)
            f.localNames.push(p[h], -1);
    }
}
else
    f = t.data[d]; return pE(f, e, t, n, o, r, i, c), l != null && Ao(e, f, u), f; }
function df(e, t, n, o, r, i, s, a) { let c = g(), l = R(), u = pe(l.consts, i); return Yb(c, l, e, t, n, o, r, u, void 0, s, a), df; }
function ff(e, t, n, o, r, i, s, a) { let c = g(), l = R(), u = pe(l.consts, i); return En(c, l, e, t, n, o, r, u, void 0, s, a), ff; }
var hE = gE;
function gE(e, t, n, o) { return We(!0), t[w].createComment(""); }
function Kb(e, t, n, o) { let r = !ca(t, n); We(r); let i = t[ae]?.data[Ks]?.[o] ?? null; if (i !== null && n.tView !== null && n.tView.ssrId === null && (n.tView.ssrId = i), r)
    return gE(e, t); let s = t[ae], a = si(s, e, t, n); ia(s, o, a); let c = Id(s, o); return Ca(c, a); }
function mE() { hE = Kb; }
var te = (function (e) { return e[e.NOT_STARTED = 0] = "NOT_STARTED", e[e.IN_PROGRESS = 1] = "IN_PROGRESS", e[e.COMPLETE = 2] = "COMPLETE", e[e.FAILED = 3] = "FAILED", e; })(te || {}), sg = 0, Jb = 1, z = (function (e) { return e[e.Placeholder = 0] = "Placeholder", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e; })(z || {}), $r = (function (e) { return e[e.Initial = -1] = "Initial", e; })($r || {}), no = 0, St = 1, vr = 2, ns = 3, Xb = 4, eR = 5, Aa = 6, tR = 7, oo = 8, nR = 9, pf = (function (e) { return e[e.Manual = 0] = "Manual", e[e.Playthrough = 1] = "Playthrough", e; })(pf || {});
function li(e, t, n) { let o = vE(e); t[o] === null && (t[o] = []), t[o].push(n); }
function ds(e, t) { let n = vE(e), o = t[n]; if (o !== null) {
    for (let r of o)
        r();
    t[n] = null;
} }
function yE(e) { ds(1, e), ds(0, e), ds(2, e); }
function vE(e) { let t = Xb; return e === 1 ? t = eR : e === 2 && (t = nR), t; }
var Oa = (function (e) { return e[e.CHANGE_DETECTION = 0] = "CHANGE_DETECTION", e[e.AFTER_NEXT_RENDER = 1] = "AFTER_NEXT_RENDER", e; })(Oa || {}), Lo = new C(""), EE = !1, xu = class extends ed {
    __isAsync;
    destroyRef = void 0;
    pendingTasks = void 0;
    constructor(t = !1) { super(), this.__isAsync = t, Fi() && (this.destroyRef = E(Fe, { optional: !0 }) ?? void 0, this.pendingTasks = E(gt, { optional: !0 }) ?? void 0); }
    emit(t) { let n = A(null); try {
        super.next(t);
    }
    finally {
        A(n);
    } }
    subscribe(t, n, o) { let r = t, i = n || (() => null), s = o; if (t && typeof t == "object") {
        let c = t;
        r = c.next?.bind(c), i = c.error?.bind(c), s = c.complete?.bind(c);
    } this.__isAsync && (i = this.wrapInTimeout(i), r && (r = this.wrapInTimeout(r)), s && (s = this.wrapInTimeout(s))); let a = super.subscribe({ next: r, error: i, complete: s }); return t instanceof td && t.add(a), a; }
    wrapInTimeout(t) { return n => { let o = this.pendingTasks?.add(); setTimeout(() => { try {
        t(n);
    }
    finally {
        o !== void 0 && this.pendingTasks?.remove(o);
    } }); }; }
}, yt = xu;
function IE(e) { let t, n; function o() { e = ln; try {
    n !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(n), t !== void 0 && clearTimeout(t);
}
catch { } } return t = setTimeout(() => { e(), o(); }), typeof requestAnimationFrame == "function" && (n = requestAnimationFrame(() => { e(), o(); })), () => o(); }
function ag(e) { return queueMicrotask(() => e()), () => { e = ln; }; }
var hf = "isAngularZone", Fs = hf + "_ID", oR = 0, $ = class e {
    hasPendingMacrotasks = !1;
    hasPendingMicrotasks = !1;
    isStable = !0;
    onUnstable = new yt(!1);
    onMicrotaskEmpty = new yt(!1);
    onStable = new yt(!1);
    onError = new yt(!1);
    constructor(t) { let { enableLongStackTrace: n = !1, shouldCoalesceEventChangeDetection: o = !1, shouldCoalesceRunChangeDetection: r = !1, scheduleInRootZone: i = EE } = t; if (typeof Zone > "u")
        throw new T(908, !1); Zone.assertZonePatched(); let s = this; s._nesting = 0, s._outer = s._inner = Zone.current, Zone.TaskTrackingZoneSpec && (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec)), n && Zone.longStackTraceZoneSpec && (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)), s.shouldCoalesceEventChangeDetection = !r && o, s.shouldCoalesceRunChangeDetection = r, s.callbackScheduled = !1, s.scheduleInRootZone = i, sR(s); }
    static isInAngularZone() { return typeof Zone < "u" && Zone.current.get(hf) === !0; }
    static assertInAngularZone() { if (!e.isInAngularZone())
        throw new T(909, !1); }
    static assertNotInAngularZone() { if (e.isInAngularZone())
        throw new T(909, !1); }
    run(t, n, o) { return this._inner.run(t, n, o); }
    runTask(t, n, o, r) { let i = this._inner, s = i.scheduleEventTask("NgZoneEvent: " + r, t, rR, ln, ln); try {
        return i.runTask(s, n, o);
    }
    finally {
        i.cancelTask(s);
    } }
    runGuarded(t, n, o) { return this._inner.runGuarded(t, n, o); }
    runOutsideAngular(t) { return this._outer.run(t); }
}, rR = {};
function gf(e) { if (e._nesting == 0 && !e.hasPendingMicrotasks && !e.isStable)
    try {
        e._nesting++, e.onMicrotaskEmpty.emit(null);
    }
    finally {
        if (e._nesting--, !e.hasPendingMicrotasks)
            try {
                e.runOutsideAngular(() => e.onStable.emit(null));
            }
            finally {
                e.isStable = !0;
            }
    } }
function iR(e) { if (e.isCheckStableRunning || e.callbackScheduled)
    return; e.callbackScheduled = !0; function t() { IE(() => { e.callbackScheduled = !1, Pu(e), e.isCheckStableRunning = !0, gf(e), e.isCheckStableRunning = !1; }); } e.scheduleInRootZone ? Zone.root.run(() => { t(); }) : e._outer.run(() => { t(); }), Pu(e); }
function sR(e) { let t = () => { iR(e); }, n = oR++; e._inner = e._inner.fork({ name: "angular", properties: { [hf]: !0, [Fs]: n, [Fs + n]: !0 }, onInvokeTask: (o, r, i, s, a, c) => { if (aR(c))
        return o.invokeTask(i, s, a, c); try {
        return cg(e), o.invokeTask(i, s, a, c);
    }
    finally {
        (e.shouldCoalesceEventChangeDetection && s.type === "eventTask" || e.shouldCoalesceRunChangeDetection) && t(), lg(e);
    } }, onInvoke: (o, r, i, s, a, c, l) => { try {
        return cg(e), o.invoke(i, s, a, c, l);
    }
    finally {
        e.shouldCoalesceRunChangeDetection && !e.callbackScheduled && !cR(c) && t(), lg(e);
    } }, onHasTask: (o, r, i, s) => { o.hasTask(i, s), r === i && (s.change == "microTask" ? (e._hasPendingMicrotasks = s.microTask, Pu(e), gf(e)) : s.change == "macroTask" && (e.hasPendingMacrotasks = s.macroTask)); }, onHandleError: (o, r, i, s) => (o.handleError(i, s), e.runOutsideAngular(() => e.onError.emit(s)), !1) }); }
function Pu(e) { e._hasPendingMicrotasks || (e.shouldCoalesceEventChangeDetection || e.shouldCoalesceRunChangeDetection) && e.callbackScheduled === !0 ? e.hasPendingMicrotasks = !0 : e.hasPendingMicrotasks = !1; }
function cg(e) { e._nesting++, e.isStable && (e.isStable = !1, e.onUnstable.emit(null)); }
function lg(e) { e._nesting--, gf(e); }
var go = class {
    hasPendingMicrotasks = !1;
    hasPendingMacrotasks = !1;
    isStable = !0;
    onUnstable = new yt;
    onMicrotaskEmpty = new yt;
    onStable = new yt;
    onError = new yt;
    run(t, n, o) { return t.apply(n, o); }
    runGuarded(t, n, o) { return t.apply(n, o); }
    runOutsideAngular(t) { return t(); }
    runTask(t, n, o, r) { return t.apply(n, o); }
};
function aR(e) { return DE(e, "__ignore_ng_zone__"); }
function cR(e) { return DE(e, "__scheduler_tick__"); }
function DE(e, t) { return !Array.isArray(e) || e.length !== 1 ? !1 : e[0]?.data?.[t] === !0; }
function TE(e = "zone.js", t) { return e === "noop" ? new go : e === "zone.js" ? new $(t) : e; }
var ka = (() => { class e {
    impl = null;
    execute() { this.impl?.execute(); }
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), mf = [0, 1, 2, 3], yf = (() => { class e {
    ngZone = E($);
    scheduler = E(Ne);
    errorHandler = E(Xe, { optional: !0 });
    sequences = new Set;
    deferredRegistrations = new Set;
    executing = !1;
    constructor() { E(Lo, { optional: !0 }); }
    execute() { let n = this.sequences.size > 0; n && j(16), this.executing = !0; for (let o of mf)
        for (let r of this.sequences)
            if (!(r.erroredOrDestroyed || !r.hooks[o]))
                try {
                    r.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => { let i = r.hooks[o]; return i(r.pipelinedValue); }, r.snapshot));
                }
                catch (i) {
                    r.erroredOrDestroyed = !0, this.errorHandler?.handleError(i);
                } this.executing = !1; for (let o of this.sequences)
        o.afterRun(), o.once && (this.sequences.delete(o), o.destroy()); for (let o of this.deferredRegistrations)
        this.sequences.add(o); this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear(), n && j(17); }
    register(n) { let { view: o } = n; o !== void 0 ? ((o[rn] ??= []).push(n), Ft(o), o[M] |= 8192) : this.executing ? this.deferredRegistrations.add(n) : this.addSequence(n); }
    addSequence(n) { this.sequences.add(n), this.scheduler.notify(7); }
    unregister(n) { this.executing && this.sequences.has(n) ? (n.erroredOrDestroyed = !0, n.pipelinedValue = void 0, n.once = !0) : (this.sequences.delete(n), this.deferredRegistrations.delete(n)); }
    maybeTrace(n, o) { return o ? o.run(Oa.AFTER_NEXT_RENDER, n) : n(); }
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), Ur = class {
    impl;
    hooks;
    view;
    once;
    snapshot;
    erroredOrDestroyed = !1;
    pipelinedValue = void 0;
    unregisterOnDestroy;
    constructor(t, n, o, r, i, s = null) { this.impl = t, this.hooks = n, this.view = o, this.once = r, this.snapshot = s, this.unregisterOnDestroy = i?.onDestroy(() => this.destroy()); }
    afterRun() { this.erroredOrDestroyed = !1, this.pipelinedValue = void 0, this.snapshot?.dispose(), this.snapshot = null; }
    destroy() { this.impl.unregister(this), this.unregisterOnDestroy?.(); let t = this.view?.[rn]; t && (this.view[rn] = t.filter(n => n !== this)); }
};
function CE(e, t) { let n = t?.injector ?? E(ie); return typeof ngServerMode < "u" && ngServerMode ? xa : (ee("NgAfterRender"), NE(e, n, t, !1)); }
function ME(e, t) { let n = t?.injector ?? E(ie); return typeof ngServerMode < "u" && ngServerMode ? xa : (ee("NgAfterNextRender"), NE(e, n, t, !0)); }
function lR(e) { return e instanceof Function ? [void 0, void 0, e, void 0] : [e.earlyRead, e.write, e.mixedReadWrite, e.read]; }
function NE(e, t, n, o) { let r = t.get(ka); r.impl ??= t.get(yf); let i = t.get(Lo, null, { optional: !0 }), s = n?.manualCleanup !== !0 ? t.get(Fe) : null, a = t.get(cn, null, { optional: !0 }), c = new Ur(r.impl, lR(e), a?.view, o, s, i?.snapshot(null)); return r.impl.register(c), c; }
var xa = { destroy() { } };
function ui(e) { return e + 1; }
function Te(e, t) { let n = e[y], o = ui(t.index); return e[o]; }
function uR(e, t, n) { let o = e[y], r = ui(t); e[r] = n; }
function ue(e, t) { let n = ui(t.index); return e.data[n]; }
function dR(e, t, n) { let o = ui(t); e.data[o] = n; }
function fR(e, t, n) { let o = t[y], r = ue(o, n); switch (e) {
    case z.Complete: return r.primaryTmplIndex;
    case z.Loading: return r.loadingTmplIndex;
    case z.Error: return r.errorTmplIndex;
    case z.Placeholder: return r.placeholderTmplIndex;
    default: return null;
} }
function Lu(e, t) { return t === z.Placeholder ? e.placeholderBlockConfig?.[sg] ?? null : t === z.Loading ? e.loadingBlockConfig?.[sg] ?? null : null; }
function wE(e) { return e.loadingBlockConfig?.[Jb] ?? null; }
function ug(e, t) { if (!e || e.length === 0)
    return t; let n = new Set(e); for (let o of t)
    n.add(o); return e.length === n.size ? e : Array.from(n); }
function pR(e, t) { let n = t.primaryTmplIndex + I; return ht(e, n); }
function _E(e) { return e !== null && typeof e == "object" && typeof e.primaryTmplIndex == "number"; }
function SE(e, t) { let n = null, o = ui(t.index); return I < o && o < e.bindingStartIndex && (n = ue(e, t)), !!n && _E(n); }
function vf(e, t, n) { let o = n.get($); return XN(e, () => o.run(t), () => o.runOutsideAngular(() => JN())); }
function hR(e, t, n) { return n == null ? e : n >= 0 ? Kc(n, e) : e[t.index][Z] ?? null; }
function gR(e, t) { return an(I + t, e); }
function Fo(e, t, n, o, r, i, s) { let a = e[W], c = a.get($), l; function u() { if (nt(e)) {
    l.destroy();
    return;
} let d = Te(e, t), f = d[St]; if (f !== $r.Initial && f !== z.Placeholder) {
    l.destroy();
    return;
} let p = hR(e, t, o); if (!p || (l.destroy(), nt(p)))
    return; let h = gR(p, n), m = r(h, () => { c.run(() => { e !== p && $i(p, m), i(); }); }, a); e !== p && lr(p, m), li(s, d, m); } l = CE({ read: u }, { injector: a }); }
function Pa(e, t) { let n = t.get(vR), o = () => n.remove(e); return n.add(e), o; }
var mR = () => typeof requestIdleCallback < "u" ? requestIdleCallback : setTimeout, yR = () => typeof requestIdleCallback < "u" ? cancelIdleCallback : clearTimeout, vR = (() => { class e {
    executingCallbacks = !1;
    idleId = null;
    current = new Set;
    deferred = new Set;
    ngZone = E($);
    requestIdleCallbackFn = mR().bind(globalThis);
    cancelIdleCallbackFn = yR().bind(globalThis);
    add(n) { (this.executingCallbacks ? this.deferred : this.current).add(n), this.idleId === null && this.scheduleIdleCallback(); }
    remove(n) { let { current: o, deferred: r } = this; o.delete(n), r.delete(n), o.size === 0 && r.size === 0 && this.cancelIdleCallback(); }
    scheduleIdleCallback() { let n = () => { this.cancelIdleCallback(), this.executingCallbacks = !0; for (let o of this.current)
        o(); if (this.current.clear(), this.executingCallbacks = !1, this.deferred.size > 0) {
        for (let o of this.deferred)
            this.current.add(o);
        this.deferred.clear(), this.scheduleIdleCallback();
    } }; this.idleId = this.requestIdleCallbackFn(() => this.ngZone.run(n)); }
    cancelIdleCallback() { this.idleId !== null && (this.cancelIdleCallbackFn(this.idleId), this.idleId = null); }
    ngOnDestroy() { this.cancelIdleCallback(), this.current.clear(), this.deferred.clear(); }
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new e });
} return e; })();
function La(e) { return (t, n) => bE(e, t, n); }
function bE(e, t, n) { let o = n.get(RE), r = n.get($), i = () => o.remove(t); return o.add(e, t, r), i; }
var RE = (() => { class e {
    executingCallbacks = !1;
    timeoutId = null;
    invokeTimerAt = null;
    current = [];
    deferred = [];
    add(n, o, r) { let i = this.executingCallbacks ? this.deferred : this.current; this.addToQueue(i, Date.now() + n, o), this.scheduleTimer(r); }
    remove(n) { let { current: o, deferred: r } = this; this.removeFromQueue(o, n) === -1 && this.removeFromQueue(r, n), o.length === 0 && r.length === 0 && this.clearTimeout(); }
    addToQueue(n, o, r) { let i = n.length; for (let s = 0; s < n.length; s += 2)
        if (n[s] > o) {
            i = s;
            break;
        } jc(n, i, o, r); }
    removeFromQueue(n, o) { let r = -1; for (let i = 0; i < n.length; i += 2)
        if (n[i + 1] === o) {
            r = i;
            break;
        } return r > -1 && Fc(n, r, 2), r; }
    scheduleTimer(n) { let o = () => { this.clearTimeout(), this.executingCallbacks = !0; let i = [...this.current], s = Date.now(); for (let c = 0; c < i.length; c += 2) {
        let l = i[c], u = i[c + 1];
        if (l <= s)
            u();
        else
            break;
    } let a = -1; for (let c = 0; c < this.current.length && this.current[c] <= s; c += 2)
        a = c + 1; if (a >= 0 && Fc(this.current, 0, a + 1), this.executingCallbacks = !1, this.deferred.length > 0) {
        for (let c = 0; c < this.deferred.length; c += 2) {
            let l = this.deferred[c], u = this.deferred[c + 1];
            this.addToQueue(this.current, l, u);
        }
        this.deferred.length = 0;
    } this.scheduleTimer(n); }; if (this.current.length > 0) {
        let i = Date.now(), s = this.current[0];
        if (this.timeoutId === null || this.invokeTimerAt && this.invokeTimerAt - s > 16) {
            this.clearTimeout();
            let a = Math.max(s - i, 16);
            this.invokeTimerAt = s, this.timeoutId = n.runOutsideAngular(() => setTimeout(() => n.run(o), a));
        }
    } }
    clearTimeout() { this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null); }
    ngOnDestroy() { this.clearTimeout(), this.current.length = 0, this.deferred.length = 0; }
    static \u0275prov = F({ token: e, providedIn: "root", factory: () => new e });
} return e; })(), ER = (() => { class e {
    cachedInjectors = new Map;
    getOrCreateInjector(n, o, r, i) { if (!this.cachedInjectors.has(n)) {
        let s = r.length > 0 ? cf(r, o, i) : null;
        this.cachedInjectors.set(n, s);
    } return this.cachedInjectors.get(n); }
    ngOnDestroy() { try {
        for (let n of this.cachedInjectors.values())
            n !== null && n.destroy();
    }
    finally {
        this.cachedInjectors.clear();
    } }
    static \u0275prov = F({ token: e, providedIn: "environment", factory: () => new e });
} return e; })(), IR = new C("DEFER_BLOCK_DEPENDENCY_INTERCEPTOR"), AE = new C("");
function $l(e, t, n) { return e.get(ER).getOrCreateInjector(t, e, n, ""); }
function DR(e, t, n) { if (e instanceof to) {
    let r = e.injector, i = e.parentInjector, s = $l(i, t, n);
    return new to(r, s);
} let o = e.get(be); if (o !== e) {
    let r = $l(o, t, n);
    return new to(e, r);
} return $l(e, t, n); }
function vt(e, t, n, o = !1) { let r = n[G], i = r[y]; if (nt(r))
    return; let s = Te(r, t), a = s[St], c = s[tR]; if (!(c !== null && e < c) && fg(a, e) && fg(s[no] ?? -1, e)) {
    let l = ue(i, t), d = !o && (typeof ngServerMode > "u" || !ngServerMode) && (wE(l) !== null || Lu(l, z.Loading) !== null || Lu(l, z.Placeholder)) ? Fu : OE;
    try {
        d(e, s, n, t, r);
    }
    catch (f) {
        $d(r, f);
    }
} }
function TR(e, t) { let n = e[ke]?.findIndex(r => r.data[Jr] === t[St]) ?? -1; return { dehydratedView: n > -1 ? e[ke][n] : null, dehydratedViewIx: n }; }
function OE(e, t, n, o, r) { j(20); let i = fR(e, r, o); if (i !== null) {
    t[St] = e;
    let s = r[y], a = i + I, c = ht(s, a), l = 0;
    qd(n, l);
    let u;
    if (e === z.Complete) {
        let h = ue(s, o), m = h.providers;
        m && m.length > 0 && (u = DR(r[W], h, m));
    }
    let { dehydratedView: d, dehydratedViewIx: f } = TR(n, t), p = Oo(r, c, null, { injector: u, dehydratedView: d });
    if (ko(n, p, l, yn(c, d)), ii(p, 2), f > -1 && n[ke]?.splice(f, 1), (e === z.Complete || e === z.Error) && Array.isArray(t[oo])) {
        for (let h of t[oo])
            h();
        t[oo] = null;
    }
} j(21); }
function CR(e, t, n, o, r) { let i = Date.now(), s = r[y], a = ue(s, o); if (t[vr] === null || t[vr] <= i) {
    t[vr] = null;
    let c = wE(a), l = t[ns] !== null;
    if (e === z.Loading && c !== null && !l) {
        t[no] = e;
        let u = dg(c, t, o, n, r);
        t[ns] = u;
    }
    else {
        e > z.Loading && l && (t[ns](), t[ns] = null, t[no] = null), OE(e, t, n, o, r);
        let u = Lu(a, e);
        u !== null && (t[vr] = i + u, dg(u, t, o, n, r));
    }
}
else
    t[no] = e; }
function dg(e, t, n, o, r) { return bE(e, () => { let s = t[no]; t[vr] = null, t[no] = null, s !== null && vt(s, n, o); }, r[W]); }
function fg(e, t) { return e < t; }
function jo(e, t) { let n = e[t.index]; vt(z.Placeholder, t, n); }
function pg(e, t, n) { e.loadingPromise.then(() => { e.loadingState === te.COMPLETE ? vt(z.Complete, t, n) : e.loadingState === te.FAILED && vt(z.Error, t, n); }); }
var Fu = null;
function kE(e, t, n, o) { let r = e.consts; n != null && (t.placeholderBlockConfig = pe(r, n)), o != null && (t.loadingBlockConfig = pe(r, o)), Fu === null && (Fu = CR); }
var fs = "__ngAsyncComponentMetadataFn__";
function MR(e) { return e[fs] ?? null; }
function xE(e, t, n) { let o = e; return o[fs] = () => Promise.all(t()).then(r => (n(...r), o[fs] = null, r)), o[fs]; }
function Ef(e, t, n, o) { return ct(() => { let r = e; t !== null && (r.hasOwnProperty("decorators") && r.decorators !== void 0 ? r.decorators.push(...t) : r.decorators = t), n !== null && (r.ctorParameters = n), o !== null && (r.hasOwnProperty("propDecorators") && r.propDecorators !== void 0 ? r.propDecorators = U(U({}, r.propDecorators), o) : r.propDecorators = o); }); }
var NR = (() => { class e {
    log(n) { console.log(n); }
    warn(n) { console.warn(n); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })();
function ps(e, t) { let n = e[y]; for (let o = I; o < n.bindingStartIndex; o++)
    if (Y(e[o])) {
        let r = e[o];
        if (!(o === n.bindingStartIndex - 1)) {
            let s = n.data[o], a = ue(n, s);
            if (_E(a)) {
                t.push({ lContainer: r, lView: e, tNode: s, tDetails: a });
                continue;
            }
        }
        X(r[B]) && ps(r[B], t);
        for (let s = Z; s < r.length; s++)
            ps(r[s], t);
    }
    else
        X(e[o]) && ps(e[o], t); }
function wR() { return ee("Chrome DevTools profiling"), () => { }; }
function _R(e) { let t = Ct(), n = e.get(Mt), o = Cm(t, n), r = {}; for (let [i, s] of Object.entries(o))
    nw(i) || (r[i] = s); return r; }
var hg = "ng";
function SR(e, t) { bR(e, t); }
function bR(e, t) { if (typeof COMPILED > "u" || !COMPILED) {
    let n = Re;
    n[hg] ??= {}, n[hg][e] = t;
} }
var PE = new C(""), LE = new C(""), RR = (() => { class e {
    _ngZone;
    registry;
    _isZoneStable = !0;
    _callbacks = [];
    _taskTrackingZone = null;
    _destroyRef;
    constructor(n, o, r) { this._ngZone = n, this.registry = o, Fi() && (this._destroyRef = E(Fe, { optional: !0 }) ?? void 0), If || (jE(r), r.addToWindow(o)), this._watchAngularEvents(), n.run(() => { this._taskTrackingZone = typeof Zone > "u" ? null : Zone.current.get("TaskTrackingZone"); }); }
    _watchAngularEvents() { let n = this._ngZone.onUnstable.subscribe({ next: () => { this._isZoneStable = !1; } }), o = this._ngZone.runOutsideAngular(() => this._ngZone.onStable.subscribe({ next: () => { $.assertNotInAngularZone(), queueMicrotask(() => { this._isZoneStable = !0, this._runCallbacksIfReady(); }); } })); this._destroyRef?.onDestroy(() => { n.unsubscribe(), o.unsubscribe(); }); }
    isStable() { return this._isZoneStable && !this._ngZone.hasPendingMacrotasks; }
    _runCallbacksIfReady() { if (this.isStable())
        queueMicrotask(() => { for (; this._callbacks.length !== 0;) {
            let n = this._callbacks.pop();
            clearTimeout(n.timeoutId), n.doneCb();
        } });
    else {
        let n = this.getPendingTasks();
        this._callbacks = this._callbacks.filter(o => o.updateCb && o.updateCb(n) ? (clearTimeout(o.timeoutId), !1) : !0);
    } }
    getPendingTasks() { return this._taskTrackingZone ? this._taskTrackingZone.macroTasks.map(n => ({ source: n.source, creationLocation: n.creationLocation, data: n.data })) : []; }
    addCallback(n, o, r) { let i = -1; o && o > 0 && (i = setTimeout(() => { this._callbacks = this._callbacks.filter(s => s.timeoutId !== i), n(); }, o)), this._callbacks.push({ doneCb: n, timeoutId: i, updateCb: r }); }
    whenStable(n, o, r) { if (r && !this._taskTrackingZone)
        throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?'); this.addCallback(n, o, r), this._runCallbacksIfReady(); }
    registerApplication(n) { this.registry.registerApplication(n, this); }
    unregisterApplication(n) { this.registry.unregisterApplication(n); }
    findProviders(n, o, r) { return []; }
    static \u0275fac = function (o) { return new (o || e)(de($), de(FE), de(LE)); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac });
} return e; })(), FE = (() => { class e {
    _applications = new Map;
    registerApplication(n, o) { this._applications.set(n, o); }
    unregisterApplication(n) { this._applications.delete(n); }
    unregisterAllApplications() { this._applications.clear(); }
    getTestability(n) { return this._applications.get(n) || null; }
    getAllTestabilities() { return Array.from(this._applications.values()); }
    getAllRootElements() { return Array.from(this._applications.keys()); }
    findTestabilityInTree(n, o = !0) { return If?.findTestabilityInTree(this, n, o) ?? null; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })();
function jE(e) { If = e; }
var If;
function Df(e) { return !!e && typeof e.then == "function"; }
function VE(e) { return !!e && typeof e.subscribe == "function"; }
var Tf = new C("");
function AR(e) { return Ue([{ provide: Tf, multi: !0, useValue: e }]); }
var Cf = (() => { class e {
    resolve;
    reject;
    initialized = !1;
    done = !1;
    donePromise = new Promise((n, o) => { this.resolve = n, this.reject = o; });
    appInits = E(Tf, { optional: !0 }) ?? [];
    injector = E(ie);
    constructor() { }
    runInitializers() { if (this.initialized)
        return; let n = []; for (let r of this.appInits) {
        let i = Li(this.injector, r);
        if (Df(i))
            n.push(i);
        else if (VE(i)) {
            let s = new Promise((a, c) => { i.subscribe({ complete: a, error: c }); });
            n.push(s);
        }
    } let o = () => { this.done = !0, this.resolve(); }; Promise.all(n).then(() => { o(); }).catch(r => { this.reject(r); }), n.length === 0 && o(), this.initialized = !0; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), di = new C("");
function Mf() { Hp(() => { let e = ""; throw new T(600, e); }); }
function HE(e) { return e.isBoundToModule; }
var ju = class {
    name;
    token;
    constructor(t, n) { this.name = t, this.token = n; }
}, OR = 10;
function Nf(e, t) { return Array.isArray(t) ? t.reduce(Nf, e) : U(U({}, e), t); }
var Qe = (() => { class e {
    _runningTick = !1;
    _destroyed = !1;
    _destroyListeners = [];
    _views = [];
    internalErrorHandler = E(st);
    afterRenderManager = E(ka);
    zonelessEnabled = E($n);
    rootEffectScheduler = E(gr);
    dirtyFlags = 0;
    tracingSnapshot = null;
    allTestViews = new Set;
    autoDetectTestViews = new Set;
    includeAllTestViews = !1;
    afterTick = new ed;
    get allViews() { return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views]; }
    get destroyed() { return this._destroyed; }
    componentTypes = [];
    components = [];
    internalPendingTask = E(gt);
    get isStable() { return this.internalPendingTask.hasPendingTasksObservable.pipe(BM(n => !n)); }
    constructor() { E(Lo, { optional: !0 }); }
    whenStable() { let n; return new Promise(o => { n = this.isStable.subscribe({ next: r => { r && o(); } }); }).finally(() => { n.unsubscribe(); }); }
    _injector = E(be);
    _rendererFactory = null;
    get injector() { return this._injector; }
    bootstrap(n, o) { return this.bootstrapImpl(n, o); }
    bootstrapImpl(n, o, r = ie.NULL) { return this._injector.get($).run(() => { j(10); let s = n instanceof _a; if (!this._injector.get(Cf).done) {
        let h = "";
        throw new T(405, h);
    } let c; s ? c = n : c = this._injector.get(ai).resolveComponentFactory(n), this.componentTypes.push(c.componentType); let l = HE(c) ? void 0 : this._injector.get(fo), u = o || c.selector, d = c.create(r, [], u, l), f = d.location.nativeElement, p = d.injector.get(PE, null); return p?.registerApplication(f), d.onDestroy(() => { this.detachView(d.hostView), Tr(this.components, d), p?.unregisterApplication(f); }), this._loadComponent(d), j(11, d), d; }); }
    tick() { this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick(); }
    _tick() { j(12), this.tracingSnapshot !== null ? this.tracingSnapshot.run(Oa.CHANGE_DETECTION, this.tickImpl) : this.tickImpl(); }
    tickImpl = () => { if (this._runningTick)
        throw new T(101, !1); let n = A(null); try {
        this._runningTick = !0, this.synchronize();
    }
    finally {
        this._runningTick = !1, this.tracingSnapshot?.dispose(), this.tracingSnapshot = null, A(n), this.afterTick.next(), j(13);
    } };
    synchronize() { this._rendererFactory === null && !this._injector.destroyed && (this._rendererFactory = this._injector.get(jr, null, { optional: !0 })); let n = 0; for (; this.dirtyFlags !== 0 && n++ < OR;)
        j(14), this.synchronizeOnce(), j(15); }
    synchronizeOnce() { this.dirtyFlags & 16 && (this.dirtyFlags &= -17, this.rootEffectScheduler.flush()); let n = !1; if (this.dirtyFlags & 7) {
        let o = !!(this.dirtyFlags & 1);
        this.dirtyFlags &= -8, this.dirtyFlags |= 8;
        for (let { _lView: r } of this.allViews) {
            if (!o && !jn(r))
                continue;
            let i = o && !this.zonelessEnabled ? 0 : 1;
            Ud(r, i), n = !0;
        }
        if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 23)
            return;
    } n || (this._rendererFactory?.begin?.(), this._rendererFactory?.end?.()), this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews(); }
    syncDirtyFlagsWithViews() { if (this.allViews.some(({ _lView: n }) => jn(n))) {
        this.dirtyFlags |= 2;
        return;
    }
    else
        this.dirtyFlags &= -8; }
    attachView(n) { let o = n; this._views.push(o), o.attachToAppRef(this); }
    detachView(n) { let o = n; Tr(this._views, o), o.detachFromAppRef(); }
    _loadComponent(n) { this.attachView(n.hostView); try {
        this.tick();
    }
    catch (r) {
        this.internalErrorHandler(r);
    } this.components.push(n), this._injector.get(di, []).forEach(r => r(n)); }
    ngOnDestroy() { if (!this._destroyed)
        try {
            this._destroyListeners.forEach(n => n()), this._views.slice().forEach(n => n.destroy());
        }
        finally {
            this._destroyed = !0, this._views = [], this._destroyListeners = [];
        } }
    onDestroy(n) { return this._destroyListeners.push(n), () => Tr(this._destroyListeners, n); }
    destroy() { if (this._destroyed)
        throw new T(406, !1); let n = this._injector; n.destroy && !n.destroyed && n.destroy(); }
    get viewCount() { return this._views.length; }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
function Tr(e, t) { let n = e.indexOf(t); n > -1 && e.splice(n, 1); }
function BE(e) { let t = g(), n = _(); if (jo(t, n), !qE(0, t))
    return; let o = t[W], r = Te(t, n), i = e(() => Ce(0, t, n), o); li(0, r, i); }
function $E(e, t) { if (typeof ngServerMode < "u" && ngServerMode)
    return; let n = g(), o = n[W], r = _(), i = n[y], s = ue(i, r); if (s.loadingState === te.NOT_STARTED) {
    let a = Te(n, r), l = e(() => fi(s, n, r), o);
    li(1, a, l);
} }
function UE(e, t, n) { if (typeof ngServerMode < "u" && ngServerMode)
    return; let o = t[W], r = Te(t, n), i = r[Aa], s = e(() => bt(o, i), o); li(2, r, s); }
function fi(e, t, n) { Fa(e, t, n); }
function Fa(e, t, n) { let o = t[W], r = t[y]; if (e.loadingState !== te.NOT_STARTED)
    return e.loadingPromise ?? Promise.resolve(); let i = Te(t, n), s = pR(r, e); e.loadingState = te.IN_PROGRESS, ds(1, i); let a = e.dependencyResolverFn, c = o.get(hr).add(); return a ? (e.loadingPromise = Promise.allSettled(a()).then(l => { let u = !1, d = [], f = []; for (let p of l)
    if (p.status === "fulfilled") {
        let h = p.value, m = q(h) || Ae(h);
        if (m)
            d.push(m);
        else {
            let v = $e(h);
            v && f.push(v);
        }
    }
    else {
        u = !0;
        break;
    } if (u) {
    if (e.loadingState = te.FAILED, e.errorTmplIndex === null) {
        let h = new T(-750, !1);
        $d(t, h);
    }
}
else {
    e.loadingState = te.COMPLETE;
    let p = s.tView;
    if (d.length > 0) {
        p.directiveRegistry = ug(p.directiveRegistry, d);
        let h = d.map(v => v.type), m = Pi(!1, ...h);
        e.providers = m;
    }
    f.length > 0 && (p.pipeRegistry = ug(p.pipeRegistry, f));
} }), e.loadingPromise.finally(() => { e.loadingPromise = null, c(); })) : (e.loadingPromise = Promise.resolve().then(() => { e.loadingPromise = null, e.loadingState = te.COMPLETE, c(); }), e.loadingPromise); }
function qE(e, t) { return !(e === 0 && typeof ngServerMode < "u" && ngServerMode || t[W].get(AE, null, { optional: !0 })?.behavior === pf.Manual); }
function Ce(e, t, n) { let o = t[y], r = t[n.index]; if (!qE(e, t))
    return; let i = Te(t, n), s = ue(o, n); switch (yE(i), s.loadingState) {
    case te.NOT_STARTED:
        vt(z.Loading, n, r), Fa(s, t, n), s.loadingState === te.IN_PROGRESS && pg(s, n, r);
        break;
    case te.IN_PROGRESS:
        vt(z.Loading, n, r), pg(s, n, r);
        break;
    case te.COMPLETE:
        vt(z.Complete, n, r);
        break;
    case te.FAILED:
        vt(z.Error, n, r);
        break;
    default:
} }
function bt(e, t, n) { return At(this, null, function* () { let o = e.get(Nt); if (o.hydrating.has(t))
    return; let { parentBlockPromise: i, hydrationQueue: s } = lw(t, e); if (s.length === 0)
    return; i !== null && s.shift(), PR(o, s), i !== null && (yield i); let a = s[0]; o.has(a) ? yield gg(e, s, n) : o.awaitParentBlock(a, () => At(null, null, function* () { return yield gg(e, s, n); })); }); }
function gg(e, t, n) { return At(this, null, function* () { let o = e.get(Nt), r = o.hydrating, i = e.get(gt), s = i.add(); for (let c = 0; c < t.length; c++) {
    let l = t[c], u = o.get(l);
    if (u != null) {
        if (yield FR(u), yield LR(e), kR(u)) {
            PS(u), mg(t.slice(c), o);
            break;
        }
        r.get(l).resolve();
    }
    else {
        xR(c, t, o), mg(t.slice(c), o);
        break;
    }
} let a = t[t.length - 1]; yield r.get(a)?.promise, i.remove(s), n && n(t), LS(o.get(a), t, o, e.get(Qe)); }); }
function kR(e) { return Te(e.lView, e.tNode)[St] === z.Error; }
function xR(e, t, n) { let o = e - 1, r = o > -1 ? n.get(t[o]) : null; r && wa(r.lContainer); }
function mg(e, t) { let n = t.hydrating; for (let o in e)
    n.get(o)?.reject(); t.cleanup(e); }
function PR(e, t) { for (let n of t)
    e.hydrating.set(n, Promise.withResolvers()); }
function LR(e) { return new Promise(t => ME(t, { injector: e })); }
function FR(e) { return At(this, null, function* () { let { tNode: t, lView: n } = e, o = Te(n, t); return new Promise(r => { jR(o, r), Ce(2, n, t); }); }); }
function jR(e, t) { Array.isArray(e[oo]) || (e[oo] = []), e[oo].push(t); }
function K(e, t, n) { return e === 0 ? yg(t, n) : e === 2 ? !yg(t, n) : !(typeof ngServerMode < "u" && ngServerMode); }
function VR(e) { return e != null && (e & 1) === 1; }
function yg(e, t) { let n = e[W], o = ue(e[y], t), r = sa(n), i = VR(o.flags); if (typeof ngServerMode < "u" && ngServerMode)
    return !r || !i; let a = Te(e, t)[Aa] !== null; return !(i && a && r); }
function Wt(e, t) { let n = ue(e, t); return n.hydrateTriggers ??= new Map; }
function GE(e, t, n) { let o = [], r = [], i = [], s = []; for (let [a, c] of t) {
    let l = n.get(a);
    if (l !== void 0) {
        let u = c.data[Et], d = l;
        for (let f = 0; f < u; f++) {
            if (d = d.previousSibling, d.nodeType !== Node.ELEMENT_NODE)
                continue;
            let p = { el: d, blockName: a };
            c.hydrate.idle && o.push(p), c.hydrate.immediate && s.push(p), c.hydrate.timer !== null && (p.delay = c.hydrate.timer, r.push(p)), c.hydrate.viewport && i.push(p);
        }
    }
} HR(e, o), UR(e, s), BR(e, i), $R(e, r); }
function HR(e, t) { for (let n of t) {
    let o = e.get(Nt), i = Pa(() => bt(e, n.blockName), e);
    o.addCleanupFn(n.blockName, i);
} }
function BR(e, t) { if (t.length > 0) {
    let n = e.get(Nt);
    for (let o of t) {
        let r = vf(o.el, () => bt(e, o.blockName), e);
        n.addCleanupFn(o.blockName, r);
    }
} }
function $R(e, t) { for (let n of t) {
    let o = e.get(Nt), r = () => bt(e, n.blockName), s = La(n.delay)(r, e);
    o.addCleanupFn(n.blockName, s);
} }
function UR(e, t) { for (let n of t)
    bt(e, n.blockName); }
function WE(e, t, n, o, r, i, s, a, c, l) { let u = g(), d = R(), f = e + I, p = En(u, d, e, null, 0, 0), h = u[W]; if (d.firstCreatePass) {
    ee("NgDefer");
    let Ee = { primaryTmplIndex: t, loadingTmplIndex: o ?? null, placeholderTmplIndex: r ?? null, errorTmplIndex: i ?? null, placeholderBlockConfig: null, loadingBlockConfig: null, dependencyResolverFn: n ?? null, loadingState: te.NOT_STARTED, loadingPromise: null, providers: null, hydrateTriggers: null, debug: null, flags: l ?? 0 };
    c?.(d, Ee, a, s), dR(d, f, Ee);
} let m = u[f]; jv(m, p, u); let v = null, D = null; if (m[ke]?.length > 0) {
    let Ee = m[ke][0].data;
    D = Ee[ea] ?? null, v = Ee[Jr];
} let L = [null, $r.Initial, null, null, null, null, D, v, null, null]; uR(u, f, L); let he = null; D !== null && (he = h.get(Nt), he.add(D, { lView: u, tNode: p, lContainer: m })); let Ye = () => { yE(L), D !== null && he?.cleanup([D]); }; li(0, L, () => $i(u, Ye)), lr(u, Ye); }
function zE(e) { let t = g(), n = xe(); if (!K(0, t, n))
    return; let o = ye(); if (Q(t, o, e)) {
    let r = A(null);
    try {
        let i = !!e, a = Te(t, n)[St];
        i === !1 && a === $r.Initial ? jo(t, n) : i === !0 && (a === $r.Initial || a === z.Placeholder) && Ce(0, t, n);
    }
    finally {
        A(r);
    }
} }
function QE(e) { let t = g(), n = xe(); if (!K(1, t, n))
    return; let o = ye(); if (Q(t, o, e)) {
    let r = A(null);
    try {
        let i = !!e, s = t[y], a = xe(), c = ue(s, a);
        i === !0 && c.loadingState === te.NOT_STARTED && fi(c, t, a);
    }
    finally {
        A(r);
    }
} }
function ZE(e) { let t = g(), n = xe(); if (!K(2, t, n))
    return; let o = ye(), r = R(); if (Wt(r, n).set(6, null), Q(t, o, e))
    if (typeof ngServerMode < "u" && ngServerMode)
        Ce(2, t, n);
    else {
        let s = t[W], a = A(null);
        try {
            if (!!e === !0) {
                let u = Te(t, n)[Aa];
                bt(s, u);
            }
        }
        finally {
            A(a);
        }
    } }
function YE() { let e = g(), t = _(); if (!K(2, e, t))
    return; Wt(R(), t).set(7, null), typeof ngServerMode < "u" && ngServerMode && Ce(2, e, t); }
function KE() { let e = g(), t = _(); K(0, e, t) && BE(Pa); }
function JE() { let e = g(), t = _(); K(1, e, t) && $E(Pa); }
function XE() { let e = g(), t = _(); if (!K(2, e, t))
    return; Wt(R(), t).set(0, null), typeof ngServerMode < "u" && ngServerMode ? Ce(2, e, t) : UE(Pa, e, t); }
function eI() { let e = g(), t = _(); if (!K(0, e, t))
    return; ue(e[y], t).loadingTmplIndex === null && jo(e, t), Ce(0, e, t); }
function tI() { let e = g(), t = _(); if (!K(1, e, t))
    return; let n = e[y], o = ue(n, t); o.loadingState === te.NOT_STARTED && Fa(o, e, t); }
function nI() { let e = g(), t = _(); if (!K(2, e, t))
    return; if (Wt(R(), t).set(1, null), typeof ngServerMode < "u" && ngServerMode)
    Ce(2, e, t);
else {
    let o = e[W], i = Te(e, t)[Aa];
    bt(o, i);
} }
function oI(e) { let t = g(), n = _(); K(0, t, n) && BE(La(e)); }
function rI(e) { let t = g(), n = _(); K(1, t, n) && $E(La(e)); }
function iI(e) { let t = g(), n = _(); if (!K(2, t, n))
    return; Wt(R(), n).set(5, { delay: e }), typeof ngServerMode < "u" && ngServerMode ? Ce(2, t, n) : UE(La(e), t, n); }
function sI(e, t) { let n = g(), o = _(); K(0, n, o) && (jo(n, o), typeof ngServerMode < "u" && ngServerMode || Fo(n, o, e, t, Sm, () => Ce(0, n, o), 0)); }
function aI(e, t) { let n = g(), o = _(); if (!K(1, n, o))
    return; let r = n[y], i = ue(r, o); i.loadingState === te.NOT_STARTED && Fo(n, o, e, t, Sm, () => fi(i, n, o), 1); }
function cI() { let e = g(), t = _(); if (!K(2, e, t))
    return; Wt(R(), t).set(4, null), typeof ngServerMode < "u" && ngServerMode && Ce(2, e, t); }
function lI(e, t) { let n = g(), o = _(); K(0, n, o) && (jo(n, o), typeof ngServerMode < "u" && ngServerMode || Fo(n, o, e, t, _m, () => Ce(0, n, o), 0)); }
function uI(e, t) { let n = g(), o = _(); if (!K(1, n, o))
    return; let r = n[y], i = ue(r, o); i.loadingState === te.NOT_STARTED && Fo(n, o, e, t, _m, () => fi(i, n, o), 1); }
function dI() { let e = g(), t = _(); if (!K(2, e, t))
    return; Wt(R(), t).set(3, null), typeof ngServerMode < "u" && ngServerMode && Ce(2, e, t); }
function fI(e, t) { let n = g(), o = _(); K(0, n, o) && (jo(n, o), typeof ngServerMode < "u" && ngServerMode || Fo(n, o, e, t, vf, () => Ce(0, n, o), 0)); }
function pI(e, t) { let n = g(), o = _(); if (!K(1, n, o))
    return; let r = n[y], i = ue(r, o); i.loadingState === te.NOT_STARTED && Fo(n, o, e, t, vf, () => fi(i, n, o), 1); }
function hI() { let e = g(), t = _(); if (!K(2, e, t))
    return; Wt(R(), t).set(2, null), typeof ngServerMode < "u" && ngServerMode && Ce(2, e, t); }
var Ul = "aria";
function wf(e, t) { let n = g(), o = ye(); if (Q(n, o, t)) {
    let r = R(), i = xe();
    if (va(i, r, n, e, t))
        we(i) && Fy(n, i.index);
    else {
        let a = ce(i, n), c = qR(e);
        ga(n[w], a, null, i.value, c, t, null);
    }
} return wf; }
function qR(e) { return e.charAt(Ul.length) !== "-" ? Ul + "-" + e.slice(Ul.length).toLowerCase() : e; }
function _f(e, t, n, o) { let r = g(), i = ye(); if (Q(r, i, t)) {
    let s = R(), a = xe();
    w_(a, r, e, t, n, o);
} return _f; }
var gI = new C("", { providedIn: "root", factory: () => !1 }), GR = new C("", { providedIn: "root", factory: () => WR }), WR = 4e3, js = class {
    outElements = new WeakMap;
    remove(t) { this.outElements.delete(t); }
    trackClasses(t, n) { let o = Sf(n); if (o)
        for (let r of o)
            t.classes?.add(r); }
    trackResolver(t, n) { t.classFns ? t.classFns.push(n) : t.classFns = [n]; }
    addCallback(t, n, o) { let r = this.outElements.get(t) ?? { classes: null, animateFn: () => { }, isEventBinding: !0 }; r.animateFn = o(t, n), this.outElements.set(t, r); }
    add(t, n, o) { let r = this.outElements.get(t) ?? { classes: new Set, animateFn: () => { }, isEventBinding: !1 }; typeof n == "function" ? this.trackResolver(r, n) : this.trackClasses(r, n), r.animateFn = o(t, r.classes, r.classFns), this.outElements.set(t, r); }
    has(t) { return this.outElements.has(t); }
    animate(t, n, o) { if (!this.outElements.has(t))
        return n(); let r = this.outElements.get(t), i, s = !1, a = () => { s || (s = !0, clearTimeout(i), this.remove(t), n()); }; r.isEventBinding && (i = setTimeout(a, o)), r.animateFn(a); }
};
function Sf(e) { let t = typeof e == "function" ? e() : e, n = Array.isArray(t) ? t : null; return typeof t == "string" && (n = t.trim().split(/\s+/).filter(o => o)), n; }
function Vs(e) { let t = e.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3; return parseFloat(e) * t; }
function ro(e, t) { return e.getPropertyValue(t).split(",").map(o => o.trim()); }
function zR(e) { let t = ro(e, "transition-property"), n = ro(e, "transition-duration"), o = ro(e, "transition-delay"), r = { propertyName: "", duration: 0, animationName: void 0 }; for (let i = 0; i < t.length; i++) {
    let s = Vs(o[i]) + Vs(n[i]);
    s > r.duration && (r.propertyName = t[i], r.duration = s);
} return r; }
function QR(e) { let t = ro(e, "animation-name"), n = ro(e, "animation-delay"), o = ro(e, "animation-duration"), r = { animationName: "", propertyName: void 0, duration: 0 }; for (let i = 0; i < t.length; i++) {
    let s = Vs(n[i]) + Vs(o[i]);
    s > r.duration && (r.animationName = t[i], r.duration = s);
} return r; }
function mI(e, t) { return e !== void 0 && e.duration > t.duration; }
function yI(e) { return (e.animationName != null || e.propertyName != null) && e.duration > 0; }
function ZR(e, t) { let n = getComputedStyle(e), o = QR(n), r = zR(n), i = o.duration > r.duration ? o : r; mI(t.get(e), i) || yI(i) && t.set(e, i); }
function vI(e, t, n) { if (!n)
    return; let o = e.getAnimations(); return o.length === 0 ? ZR(e, t) : YR(e, t, o); }
function YR(e, t, n) { let o = { animationName: void 0, propertyName: void 0, duration: 0 }; for (let r of n) {
    let i = r.effect?.getTiming(), s = typeof i?.duration == "number" ? i.duration : 0, a = (i?.delay ?? 0) + s, c, l;
    r.animationName ? l = r.animationName : c = r.transitionProperty, a >= o.duration && (o = { animationName: l, propertyName: c, duration: a });
} mI(t.get(e), o) || yI(o) && t.set(e, o); }
var KR = !1, In = (typeof ngServerMode > "u" || !ngServerMode) && typeof document < "u" && typeof document?.documentElement?.getAnimations == "function";
function ja(e) { return e[W].get(gI, KR); }
function EI(e, t, n, o) { t[M] & 8 && el(n, t, o, r => { e.elements.remove(r); }); }
function bf(e) { let t = mo.get(e); if (t) {
    for (let n of t.cleanupFns)
        n();
    mo.delete(e);
} Bt.delete(e); }
var JR = () => { }, mo = new WeakMap, Bt = new WeakMap, io = new WeakMap;
function Vu(e, t) { let n = io.get(e); if (n && n.length > 0) {
    let o = n.findIndex(r => r === t);
    o > -1 && n.splice(o, 1);
} n?.length === 0 && io.delete(e); }
function II(e, t) { let n = io.get(e)?.shift(), o = t[ft]; if (o) {
    let i = _s(e.index, o)?.previousSibling;
    n && i && n === i && n.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: !0 } }));
} }
function DI(e, t) { io.has(e) ? io.get(e)?.push(t) : io.set(e, [t]); }
function Cr(e) { if (ee("NgAnimateEnter"), typeof ngServerMode < "u" && ngServerMode || !In)
    return Cr; let t = g(); if (ja(t))
    return Cr; let n = _(), o = ce(n, t), r = t[w], i = t[W].get($), s = Sf(e), a = [], c = u => { let d = u instanceof AnimationEvent ? "animationend" : "transitionend"; i.runOutsideAngular(() => { a.push(r.listen(o, d, l)); }); }, l = u => { oA(u, o, r); }; if (s && s.length > 0) {
    i.runOutsideAngular(() => { a.push(r.listen(o, "animationstart", c)), a.push(r.listen(o, "transitionstart", c)); }), II(n, t), XR(o, s, a);
    for (let u of s)
        r.addClass(o, u);
    i.runOutsideAngular(() => { requestAnimationFrame(() => { if (vI(o, Bt, In), !Bt.has(o)) {
        for (let u of s)
            r.removeClass(o, u);
        bf(o);
    } }); });
} return Cr; }
function XR(e, t, n) { let o = mo.get(e); if (o) {
    for (let r of t)
        o.classList.push(r);
    for (let r of n)
        o.cleanupFns.push(r);
}
else
    mo.set(e, { classList: t, cleanupFns: n }); }
function Mr(e) { if (ee("NgAnimateEnter"), typeof ngServerMode < "u" && ngServerMode || !In)
    return Mr; let t = g(); if (ja(t))
    return Mr; let n = _(), o = ce(n, t); return II(n, t), e.call(t[V], { target: o, animationComplete: JR }), Mr; }
function Nr(e) { if (ee("NgAnimateLeave"), typeof ngServerMode < "u" && ngServerMode || !In)
    return Nr; let t = g(), n = ja(t); if (n)
    return Nr; let o = R(), r = _(), i = ce(r, t), s = t[w], a = Zi(), c = t[W].get($), l = (u, d, f) => p => { rA(u, r, eA(d, f), p, s, n, c); }; return EI(a, t, o, i), a.elements.add(i, e, l), Nr; }
function Hs(e) { if (ee("NgAnimateLeave"), typeof ngServerMode < "u" && ngServerMode || !In)
    return Hs; let t = g(), n = _(), o = R(), r = ce(n, t), i = Zi(), s = t[w], a = ja(t), c = t[W].get($), l = (u, d) => f => { if (a)
    f();
else {
    let p = { target: r, animationComplete: () => { Vu(n, u), f(); } };
    DI(n, u), c.runOutsideAngular(() => { s.listen(u, "animationend", () => f(), { once: !0 }); }), d.call(t[V], p);
} }; return EI(i, t, o, r), i.elements.addCallback(r, e, l), Hs; }
function eA(e, t) { let n = new Set(e); if (t && t.length)
    for (let o of t) {
        let r = Sf(o);
        if (r)
            for (let i of r)
                n.add(i);
    } return n; }
function tA(e, t) { if (!In)
    return; let n = mo.get(e); if (n && n.classList.length > 0 && nA(e, n.classList))
    for (let o of n.classList)
        t.removeClass(e, o); bf(e); }
function nA(e, t) { for (let n of t)
    if (e.classList.contains(n))
        return !0; return !1; }
function TI(e, t) { let n = Bt.get(t); return t === e.target && n !== void 0 && (n.animationName !== void 0 && e.animationName === n.animationName || n.propertyName !== void 0 && e.propertyName === n.propertyName); }
function oA(e, t, n) { let o = mo.get(t); if (o && TI(e, t)) {
    e.stopImmediatePropagation();
    for (let r of o.classList)
        n.removeClass(t, r);
    bf(t);
} }
function rA(e, t, n, o, r, i, s) { if (i) {
    Bt.delete(e), o();
    return;
} tA(e, r); let a = c => { (c instanceof CustomEvent || TI(c, e)) && (c.stopImmediatePropagation(), Bt.delete(e), Vu(t, e), o()); }; s.runOutsideAngular(() => { r.listen(e, "animationend", a), r.listen(e, "transitionend", a); }), DI(t, e); for (let c of n)
    r.addClass(e, c); s.runOutsideAngular(() => { requestAnimationFrame(() => { vI(e, Bt, In), Bt.has(e) || (Vu(t, e), o()); }); }); }
function CI() { return g()[J][V]; }
var Hu = class {
    destroy(t) { }
    updateValue(t, n) { }
    swap(t, n) { let o = Math.min(t, n), r = Math.max(t, n), i = this.detach(r); if (r - o > 1) {
        let s = this.detach(o);
        this.attach(o, i), this.attach(r, s);
    }
    else
        this.attach(o, i); }
    move(t, n) { this.attach(n, this.detach(t)); }
};
function ql(e, t, n, o, r) { return e === n && Object.is(t, o) ? 1 : Object.is(r(e, t), r(n, o)) ? -1 : 0; }
function iA(e, t, n) { let o, r, i = 0, s = e.length - 1, a = void 0; if (Array.isArray(t)) {
    let c = t.length - 1;
    for (; i <= s && i <= c;) {
        let l = e.at(i), u = t[i], d = ql(i, l, i, u, n);
        if (d !== 0) {
            d < 0 && e.updateValue(i, u), i++;
            continue;
        }
        let f = e.at(s), p = t[c], h = ql(s, f, c, p, n);
        if (h !== 0) {
            h < 0 && e.updateValue(s, p), s--, c--;
            continue;
        }
        let m = n(i, l), v = n(s, f), D = n(i, u);
        if (Object.is(D, v)) {
            let L = n(c, p);
            Object.is(L, m) ? (e.swap(i, s), e.updateValue(s, p), c--, s--) : e.move(s, i), e.updateValue(i, u), i++;
            continue;
        }
        if (o ??= new Bs, r ??= Eg(e, i, s, n), Bu(e, o, i, D))
            e.updateValue(i, u), i++, s++;
        else if (r.has(D))
            o.set(m, e.detach(i)), s--;
        else {
            let L = e.create(i, t[i]);
            e.attach(i, L), i++, s++;
        }
    }
    for (; i <= c;)
        vg(e, o, n, i, t[i]), i++;
}
else if (t != null) {
    let c = t[Symbol.iterator](), l = c.next();
    for (; !l.done && i <= s;) {
        let u = e.at(i), d = l.value, f = ql(i, u, i, d, n);
        if (f !== 0)
            f < 0 && e.updateValue(i, d), i++, l = c.next();
        else {
            o ??= new Bs, r ??= Eg(e, i, s, n);
            let p = n(i, d);
            if (Bu(e, o, i, p))
                e.updateValue(i, d), i++, s++, l = c.next();
            else if (!r.has(p))
                e.attach(i, e.create(i, d)), i++, s++, l = c.next();
            else {
                let h = n(i, u);
                o.set(h, e.detach(i)), s--;
            }
        }
    }
    for (; !l.done;)
        vg(e, o, n, e.length, l.value), l = c.next();
} for (; i <= s;)
    e.destroy(e.detach(s--)); o?.forEach(c => { e.destroy(c); }); }
function Bu(e, t, n, o) { return t !== void 0 && t.has(o) ? (e.attach(n, t.get(o)), t.delete(o), !0) : !1; }
function vg(e, t, n, o, r) { if (Bu(e, t, o, n(o, r)))
    e.updateValue(o, r);
else {
    let i = e.create(o, r);
    e.attach(o, i);
} }
function Eg(e, t, n, o) { let r = new Set; for (let i = t; i <= n; i++)
    r.add(o(i, e.at(i))); return r; }
var Bs = class {
    kvMap = new Map;
    _vMap = void 0;
    has(t) { return this.kvMap.has(t); }
    delete(t) { if (!this.has(t))
        return !1; let n = this.kvMap.get(t); return this._vMap !== void 0 && this._vMap.has(n) ? (this.kvMap.set(t, this._vMap.get(n)), this._vMap.delete(n)) : this.kvMap.delete(t), !0; }
    get(t) { return this.kvMap.get(t); }
    set(t, n) { if (this.kvMap.has(t)) {
        let o = this.kvMap.get(t);
        this._vMap === void 0 && (this._vMap = new Map);
        let r = this._vMap;
        for (; r.has(o);)
            o = r.get(o);
        r.set(o, n);
    }
    else
        this.kvMap.set(t, n); }
    forEach(t) { for (let [n, o] of this.kvMap)
        if (t(o, n), this._vMap !== void 0) {
            let r = this._vMap;
            for (; r.has(o);)
                o = r.get(o), t(o, n);
        } }
};
function MI(e, t, n, o, r, i, s, a) { ee("NgControlFlow"); let c = g(), l = R(), u = pe(l.consts, i); return En(c, l, e, t, n, o, r, u, 256, s, a), Va; }
function Va(e, t, n, o, r, i, s, a) { ee("NgControlFlow"); let c = g(), l = R(), u = pe(l.consts, i); return En(c, l, e, t, n, o, r, u, 512, s, a), Va; }
function NI(e, t) { ee("NgControlFlow"); let n = g(), o = ye(), r = n[o] !== H ? n[o] : -1, i = r !== -1 ? $s(n, I + r) : void 0, s = 0; if (Q(n, o, e)) {
    let a = A(null);
    try {
        if (i !== void 0 && qd(i, s), e !== -1) {
            let c = I + e, l = $s(n, c), u = Gu(n[y], c), d = Iv(l, u, n), f = Oo(n, u, t, { dehydratedView: d });
            ko(l, f, s, yn(u, d));
        }
    }
    finally {
        A(a);
    }
}
else if (i !== void 0) {
    let a = Zy(i, s);
    a !== void 0 && (a[V] = t);
} }
var $u = class {
    lContainer;
    $implicit;
    $index;
    constructor(t, n, o) { this.lContainer = t, this.$implicit = n, this.$index = o; }
    get $count() { return this.lContainer.length - Z; }
};
function wI(e) { return e; }
function _I(e, t) { return t; }
var Uu = class {
    hasEmptyBlock;
    trackByFn;
    liveCollection;
    constructor(t, n, o) { this.hasEmptyBlock = t, this.trackByFn = n, this.liveCollection = o; }
};
function SI(e, t, n, o, r, i, s, a, c, l, u, d, f) { ee("NgControlFlow"); let p = g(), h = R(), m = c !== void 0, v = g(), D = a ? s.bind(v[J][V]) : s, L = new Uu(m, D); v[I + e] = L, En(p, h, e + 1, t, n, o, r, pe(h.consts, i), 256), m && En(p, h, e + 2, c, l, u, d, pe(h.consts, f), 512); }
var qu = class extends Hu {
    lContainer;
    hostLView;
    templateTNode;
    operationsCounter = void 0;
    needsIndexUpdate = !1;
    constructor(t, n, o) { super(), this.lContainer = t, this.hostLView = n, this.templateTNode = o; }
    get length() { return this.lContainer.length - Z; }
    at(t) { return this.getLView(t)[V].$implicit; }
    attach(t, n) { let o = n[ae]; this.needsIndexUpdate ||= t !== this.length, ko(this.lContainer, n, t, yn(this.templateTNode, o)); }
    detach(t) { return this.needsIndexUpdate ||= t !== this.length - 1, sA(this.lContainer, t); }
    create(t, n) { let o = Fr(this.lContainer, this.templateTNode.tView.ssrId), r = Oo(this.hostLView, this.templateTNode, new $u(this.lContainer, n, t), { dehydratedView: o }); return this.operationsCounter?.recordCreate(), r; }
    destroy(t) { ri(t[y], t), this.operationsCounter?.recordDestroy(); }
    updateValue(t, n) { this.getLView(t)[V].$implicit = n; }
    reset() { this.needsIndexUpdate = !1, this.operationsCounter?.reset(); }
    updateIndexes() { if (this.needsIndexUpdate)
        for (let t = 0; t < this.length; t++)
            this.getLView(t)[V].$index = t; }
    getLView(t) { return aA(this.lContainer, t); }
};
function bI(e) { let t = A(null), n = le(); try {
    let o = g(), r = o[y], i = o[n], s = n + 1, a = $s(o, s);
    if (i.liveCollection === void 0) {
        let l = Gu(r, s);
        i.liveCollection = new qu(a, o, l);
    }
    else
        i.liveCollection.reset();
    let c = i.liveCollection;
    if (iA(c, e, i.trackByFn), c.updateIndexes(), i.hasEmptyBlock) {
        let l = ye(), u = c.length === 0;
        if (Q(o, l, u)) {
            let d = n + 2, f = $s(o, d);
            if (u) {
                let p = Gu(r, d), h = Iv(f, p, o), m = Oo(o, p, void 0, { dehydratedView: h });
                ko(f, m, 0, yn(p, h));
            }
            else
                r.firstUpdatePass && Na(f), qd(f, 0);
        }
    }
}
finally {
    A(t);
} }
function $s(e, t) { return e[t]; }
function sA(e, t) { return Pr(e, t); }
function aA(e, t) { return Zy(e, t); }
function Gu(e, t) { return ht(e, t); }
function Rf(e, t, n) { let o = g(), r = ye(); if (Q(o, r, t)) {
    let i = R(), s = xe();
    Vd(s, o, e, t, o[w], n);
} return Rf; }
function Wu(e, t, n, o, r) { va(t, e, n, r ? "class" : "style", o); }
function Ha(e, t, n, o) { let r = g(), i = r[y], s = e + I, a = i.firstCreatePass ? Yd(s, r, 2, t, Bd, Ui(), n, o) : i.data[s]; if (ma(a, r, e, t, kf), Fn(a)) {
    let c = r[y];
    ha(c, r, a), Td(c, a, r);
} return o != null && Ao(r, a), Ha; }
function Ba() { let e = R(), t = _(), n = ya(t); return e.firstCreatePass && Kd(e, n), nl(n) && il(), tl(), n.classesWithoutHost != null && JM(n) && Wu(e, n, g(), n.classesWithoutHost, !0), n.stylesWithoutHost != null && XM(n) && Wu(e, n, g(), n.stylesWithoutHost, !1), Ba; }
function Af(e, t, n, o) { return Ha(e, t, n, o), Ba(), Af; }
function $a(e, t, n, o) { let r = g(), i = r[y], s = e + I, a = i.firstCreatePass ? _v(s, i, 2, t, n, o) : i.data[s]; return ma(a, r, e, t, kf), o != null && Ao(r, a), $a; }
function Ua() { let e = _(), t = ya(e); return nl(t) && il(), tl(), Ua; }
function Of(e, t, n, o) { return $a(e, t, n, o), Ua(), Of; }
var kf = (e, t, n, o, r) => (We(!0), ua(t[w], o, Dl()));
function cA(e, t, n, o, r) { let i = !ca(t, n); if (We(i), i)
    return ua(t[w], o, Dl()); let s = t[ae], a = si(s, e, t, n); return $m(s, r) && ia(s, r, a.nextSibling), s && (id(n) || um(a)) && we(n) && (hh(n), Iy(a)), a; }
function RI() { kf = cA; }
function qa(e, t, n) { let o = g(), r = o[y], i = e + I, s = r.firstCreatePass ? Yd(i, o, 8, "ng-container", Bd, Ui(), t, n) : r.data[i]; if (ma(s, o, e, "ng-container", Ff), Fn(s)) {
    let a = o[y];
    ha(a, o, s), Td(a, s, o);
} return n != null && Ao(o, s), qa; }
function pi() { let e = R(), t = _(), n = ya(t); return e.firstCreatePass && Kd(e, n), pi; }
function xf(e, t, n) { return qa(e, t, n), pi(), xf; }
function Ga(e, t, n) { let o = g(), r = o[y], i = e + I, s = r.firstCreatePass ? _v(i, r, 8, "ng-container", t, n) : r.data[i]; return ma(s, o, e, "ng-container", Ff), n != null && Ao(o, s), Ga; }
function Pf() { let e = _(), t = ya(e); return pi; }
function Lf(e, t, n) { return Ga(e, t, n), Pf(), Lf; }
var Ff = (e, t, n, o, r) => (We(!0), Rd(t[w], ""));
function lA(e, t, n, o, r) { let i, s = !ca(t, n); if (We(s), s)
    return Rd(t[w], ""); let a = t[ae], c = si(a, e, t, n), l = Bm(a, r); return ia(a, r, c), i = Ca(l, c), i; }
function AI() { Ff = lA; }
function OI() { return g(); }
function jf(e, t, n) { let o = g(), r = ye(); if (Q(o, r, t)) {
    let i = R(), s = xe();
    Hd(s, o, e, t, o[w], n);
} return jf; }
function Vf(e, t, n) { let o = g(), r = ye(); if (Q(o, r, t)) {
    let i = R(), s = xe(), a = Gi(i.data), c = jy(a, s, o);
    Hd(s, o, e, t, c, n);
} return Vf; }
var dn = void 0;
function uA(e) { let t = Math.floor(Math.abs(e)), n = e.toString().replace(/^[^.]*\.?/, "").length; return t === 1 && n === 0 ? 1 : 5; }
var dA = ["en", [["a", "p"], ["AM", "PM"], dn], [["AM", "PM"], dn, dn], [["S", "M", "T", "W", "T", "F", "S"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]], dn, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]], dn, [["B", "A"], ["BC", "AD"], ["Before Christ", "Anno Domini"]], 0, [6, 0], ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"], ["h:mm a", "h:mm:ss a", "h:mm:ss a z", "h:mm:ss a zzzz"], ["{1}, {0}", dn, "{1} 'at' {0}", dn], [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"], "USD", "$", "US Dollar", {}, "ltr", uA], so = {};
function fA(e, t, n) { typeof t != "string" && (n = t, t = e[yo.LocaleId]), t = t.toLowerCase().replace(/_/g, "-"), so[t] = e, n && (so[t][yo.ExtraData] = n); }
function Hf(e) { let t = gA(e), n = Ig(t); if (n)
    return n; let o = t.split("-")[0]; if (n = Ig(o), n)
    return n; if (o === "en")
    return dA; throw new T(701, !1); }
function pA(e) { return Hf(e)[yo.CurrencyCode] || null; }
function kI(e) { return Hf(e)[yo.PluralCase]; }
function Ig(e) { return e in so || (so[e] = Re.ng && Re.ng.common && Re.ng.common.locales && Re.ng.common.locales[e]), so[e]; }
function hA() { so = {}; }
var yo = (function (e) { return e[e.LocaleId = 0] = "LocaleId", e[e.DayPeriodsFormat = 1] = "DayPeriodsFormat", e[e.DayPeriodsStandalone = 2] = "DayPeriodsStandalone", e[e.DaysFormat = 3] = "DaysFormat", e[e.DaysStandalone = 4] = "DaysStandalone", e[e.MonthsFormat = 5] = "MonthsFormat", e[e.MonthsStandalone = 6] = "MonthsStandalone", e[e.Eras = 7] = "Eras", e[e.FirstDayOfWeek = 8] = "FirstDayOfWeek", e[e.WeekendRange = 9] = "WeekendRange", e[e.DateFormat = 10] = "DateFormat", e[e.TimeFormat = 11] = "TimeFormat", e[e.DateTimeFormat = 12] = "DateTimeFormat", e[e.NumberSymbols = 13] = "NumberSymbols", e[e.NumberFormats = 14] = "NumberFormats", e[e.CurrencyCode = 15] = "CurrencyCode", e[e.CurrencySymbol = 16] = "CurrencySymbol", e[e.CurrencyName = 17] = "CurrencyName", e[e.Currencies = 18] = "Currencies", e[e.Directionality = 19] = "Directionality", e[e.PluralCase = 20] = "PluralCase", e[e.ExtraData = 21] = "ExtraData", e; })(yo || {});
function gA(e) { return e.toLowerCase().replace(/_/g, "-"); }
var mA = ["zero", "one", "two", "few", "many"];
function yA(e, t) { let n = kI(t)(parseInt(e, 10)), o = mA[n]; return o !== void 0 ? o : "other"; }
var hi = "en-US", vA = "USD", xI = { marker: "element" }, PI = { marker: "ICU" }, mt = (function (e) { return e[e.SHIFT = 2] = "SHIFT", e[e.APPEND_EAGERLY = 1] = "APPEND_EAGERLY", e[e.COMMENT = 2] = "COMMENT", e; })(mt || {}), LI = hi;
function FI(e) { typeof e == "string" && (LI = e.toLowerCase().replace(/_/g, "-")); }
function EA() { return LI; }
var qr = 0, wr = 0;
function IA(e) { e && (qr = qr | 1 << Math.min(wr, 31)), wr++; }
function DA(e, t, n) { if (wr > 0) {
    let o = e.data[n], r = Array.isArray(o) ? o : o.update, i = rt() - wr - 1;
    BI(e, t, r, i, qr);
} qr = 0, wr = 0; }
function jI(e, t, n) { let o = e[w]; switch (n) {
    case Node.COMMENT_NODE: return Rd(o, t);
    case Node.TEXT_NODE: return bd(o, t);
    case Node.ELEMENT_NODE: return ua(o, t, null);
} }
var _r = (e, t, n, o) => (We(!0), jI(e, n, o));
function TA(e, t, n, o) { let r = e[ae], i = t - I, s = !Ma() || !r || dr() || aa(r, i); return We(s), s ? jI(e, n, o) : rv(r, i); }
function VI() { _r = TA; }
function CA(e, t, n, o) { let r = e[w]; for (let i = 0; i < t.length; i++) {
    let s = t[i++], a = t[i], c = (s & mt.COMMENT) === mt.COMMENT, l = (s & mt.APPEND_EAGERLY) === mt.APPEND_EAGERLY, u = s >>> mt.SHIFT, d = e[u], f = !1;
    d === null && (d = e[u] = _r(e, u, a, c ? Node.COMMENT_NODE : Node.TEXT_NODE), f = pr()), l && n !== null && f && mn(r, n, d, o, !1);
} }
function HI(e, t, n, o) { let r = n[w], i = null, s; for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "string") {
        let l = t[++a];
        n[l] === null && (n[l] = _r(n, l, c, Node.TEXT_NODE));
    }
    else if (typeof c == "number")
        switch (c & 1) {
            case 0:
                let l = fS(c);
                i === null && (i = l, s = r.parentNode(o));
                let u, d;
                if (l === i ? (u = o, d = s) : (u = null, d = k(n[l])), d !== null) {
                    let m = pS(c), v = n[m];
                    mn(r, d, v, u, !1);
                    let D = Er(e, m);
                    if (D !== null && typeof D == "object") {
                        let L = Ta(D, n);
                        L !== null && HI(e, D.create[L], n, n[D.anchorIdx]);
                    }
                }
                break;
            case 1:
                let f = c >>> 1, p = t[++a], h = t[++a];
                ga(r, an(f, n), null, null, p, h, null);
                break;
            default:
        }
    else
        switch (c) {
            case PI:
                let l = t[++a], u = t[++a];
                if (n[u] === null) {
                    let p = n[u] = _r(n, u, l, Node.COMMENT_NODE);
                    je(p, n);
                }
                break;
            case xI:
                let d = t[++a], f = t[++a];
                if (n[f] === null) {
                    let p = n[f] = _r(n, f, d, Node.ELEMENT_NODE);
                    je(p, n);
                }
                break;
            default:
        }
} }
function BI(e, t, n, o, r) { for (let i = 0; i < n.length; i++) {
    let s = n[i], a = n[++i];
    if (s & r) {
        let c = "";
        for (let l = i + 1; l <= i + a; l++) {
            let u = n[l];
            if (typeof u == "string")
                c += u;
            else if (typeof u == "number")
                if (u < 0)
                    c += b(t[o - u]);
                else {
                    let d = u >>> 2;
                    switch (u & 3) {
                        case 1:
                            let f = n[++l], p = n[++l], h = e.data[d];
                            typeof h == "string" ? ga(t[w], t[d], null, h, f, c, p) : Vd(h, t, f, c, t[w], p);
                            break;
                        case 0:
                            let m = t[d];
                            m !== null && vy(t[w], m, c);
                            break;
                        case 2:
                            MA(e, Er(e, d), t, c);
                            break;
                        case 3:
                            Dg(e, Er(e, d), o, t);
                            break;
                    }
                }
        }
    }
    else {
        let c = n[i + 1];
        if (c > 0 && (c & 3) === 3) {
            let l = c >>> 2, u = Er(e, l);
            t[u.currentCaseLViewIndex] < 0 && Dg(e, u, o, t);
        }
    }
    i += a;
} }
function Dg(e, t, n, o) { let r = o[t.currentCaseLViewIndex]; if (r !== null) {
    let i = qr;
    r < 0 && (r = o[t.currentCaseLViewIndex] = ~r, i = -1), BI(e, o, t.update[r], n, i);
} }
function MA(e, t, n, o) { let r = NA(t, o); if (Ta(t, n) !== r && ($I(e, t, n), n[t.currentCaseLViewIndex] = r === null ? null : ~r, r !== null)) {
    let s = n[t.anchorIdx];
    s && HI(e, t.create[r], n, s), AS(n, t.anchorIdx, r);
} }
function $I(e, t, n) { let o = Ta(t, n); if (o !== null) {
    let r = t.remove[o];
    for (let i = 0; i < r.length; i++) {
        let s = r[i];
        if (s > 0) {
            let a = an(s, n);
            a !== null && ni(n[w], a);
        }
        else
            $I(e, Er(e, ~s), n);
    }
} }
function NA(e, t) { let n = e.cases.indexOf(t); if (n === -1)
    switch (e.type) {
        case 1: {
            let o = yA(t, EA());
            n = e.cases.indexOf(o), n === -1 && o !== "other" && (n = e.cases.indexOf("other"));
            break;
        }
        case 0: {
            n = e.cases.indexOf("other");
            break;
        }
    } return n === -1 ? null : n; }
var Us = /�(\d+):?\d*�/gi, wA = /({\s*�\d+:?\d*�\s*,\s*\S{6}\s*,[\s\S]*})/gi, _A = /�(\d+)�/, UI = /^\s*(�\d+:?\d*�)\s*,\s*(select|plural)\s*,/, Sr = "\uFFFD", SA = /�\/?\*(\d+:\d+)�/gi, bA = /�(\/?[#*]\d+):?\d*�/gi, RA = /\uE500/g;
function AA(e) { return e.replace(RA, " "); }
function OA(e, t, n, o, r, i) { let s = Vn(), a = [], c = [], l = [[]], u = [[]]; r = LA(r, i); let d = AA(r).split(bA); for (let f = 0; f < d.length; f++) {
    let p = d[f];
    if ((f & 1) === 0) {
        let h = zu(p);
        for (let m = 0; m < h.length; m++) {
            let v = h[m];
            if ((m & 1) === 0) {
                let D = v;
                D !== "" && kA(u[0], e, s, l[0], a, c, n, D);
            }
            else {
                let D = v;
                if (typeof D != "object")
                    throw new Error(`Unable to parse ICU expression in "${r}" message.`);
                let he = qI(e, s, l[0], n, a, "", !0).index;
                WI(u[0], e, n, c, t, D, he);
            }
        }
    }
    else {
        let h = p.charCodeAt(0) === 47, m = p.charCodeAt(h ? 1 : 0), v = I + Number.parseInt(p.substring(h ? 2 : 1));
        if (h)
            l.shift(), u.shift(), ot(Vn(), !1);
        else {
            let D = dS(e, l[0], v);
            l.unshift([]), ot(D, !0);
            let L = { kind: 2, index: v, children: [], type: m === 35 ? 0 : 1 };
            u[0].push(L), u.unshift(L.children);
        }
    }
} e.data[o] = { create: a, update: c, ast: u[0], parentTNodeIndex: t }; }
function qI(e, t, n, o, r, i, s) { let a = oi(e, o, 1, null), c = a << mt.SHIFT, l = Vn(); t === l && (l = null), l === null && (c |= mt.APPEND_EAGERLY), s && (c |= mt.COMMENT, d_(gS)), r.push(c, i === null ? "" : i); let u = Gd(e, a, s ? 32 : 1, i === null ? "" : i, null); ev(n, u); let d = u.index; return ot(u, !1), l !== null && t !== l && uS(l, d), u; }
function kA(e, t, n, o, r, i, s, a) { let c = a.match(Us), u = qI(t, n, o, s, r, c ? null : a, !1).index; c && br(i, a, u, null, 0, null), e.push({ kind: 0, index: u }); }
function xA(e, t, n) { let r = _().index, i = []; if (e.firstCreatePass && e.data[t] === null) {
    for (let s = 0; s < n.length; s += 2) {
        let a = n[s], c = n[s + 1];
        if (c !== "") {
            if (wA.test(c))
                throw new Error(`ICU expressions are not supported in attributes. Message: "${c}".`);
            br(i, c, r, a, PA(i), null);
        }
    }
    e.data[t] = i;
} }
function br(e, t, n, o, r, i) { let s = e.length, a = s + 1; e.push(null, null); let c = s + 2, l = t.split(Us), u = 0; for (let d = 0; d < l.length; d++) {
    let f = l[d];
    if (d & 1) {
        let p = r + parseInt(f, 10);
        e.push(-1 - p), u = u | GI(p);
    }
    else
        f !== "" && e.push(f);
} return e.push(n << 2 | (o ? 1 : 0)), o && e.push(o, i), e[s] = u, e[a] = e.length - c, u; }
function PA(e) { let t = 0; for (let n = 0; n < e.length; n++) {
    let o = e[n];
    typeof o == "number" && o < 0 && t++;
} return t; }
function GI(e) { return 1 << Math.min(e, 31); }
function Tg(e) { let t, n = "", o = 0, r = !1, i; for (; (t = SA.exec(e)) !== null;)
    r ? t[0] === `${Sr}/*${i}${Sr}` && (o = t.index, r = !1) : (n += e.substring(o, t.index + t[0].length), i = t[1], r = !0); return n += e.slice(o), n; }
function LA(e, t) { if (nv(t))
    return Tg(e); {
    let n = e.indexOf(`:${t}${Sr}`) + 2 + t.toString().length, o = e.search(new RegExp(`${Sr}\\/\\*\\d+:${t}${Sr}`));
    return Tg(e.substring(n, o));
} }
function WI(e, t, n, o, r, i, s) { let a = 0, c = { type: i.type, currentCaseLViewIndex: oi(t, n, 1, null), anchorIdx: s, cases: [], create: [], remove: [], update: [] }; HA(o, i, s), lS(t, s, c); let l = i.values, u = []; for (let d = 0; d < l.length; d++) {
    let f = l[d], p = [];
    for (let m = 0; m < f.length; m++) {
        let v = f[m];
        if (typeof v != "string") {
            let D = p.push(v) - 1;
            f[m] = `<!--\uFFFD${D}\uFFFD-->`;
        }
    }
    let h = [];
    u.push(h), a = jA(h, t, c, n, o, r, i.cases[d], f.join(""), p) | a;
} a && BA(o, a, s), e.push({ kind: 3, index: s, cases: u, currentCaseLViewIndex: c.currentCaseLViewIndex }); }
function FA(e) { let t = [], n = [], o = 1, r = 0; e = e.replace(UI, function (s, a, c) { return c === "select" ? o = 0 : o = 1, r = parseInt(a.slice(1), 10), ""; }); let i = zu(e); for (let s = 0; s < i.length;) {
    let a = i[s++].trim();
    o === 1 && (a = a.replace(/\s*(?:=)?(\w+)\s*/, "$1")), a.length && t.push(a);
    let c = zu(i[s++]);
    t.length > n.length && n.push(c);
} return { type: o, mainBinding: r, cases: t, values: n }; }
function zu(e) { if (!e)
    return []; let t = 0, n = [], o = [], r = /[{}]/g; r.lastIndex = 0; let i; for (; i = r.exec(e);) {
    let a = i.index;
    if (i[0] == "}") {
        if (n.pop(), n.length == 0) {
            let c = e.substring(t, a);
            UI.test(c) ? o.push(FA(c)) : o.push(c), t = a + 1;
        }
    }
    else {
        if (n.length == 0) {
            let c = e.substring(t, a);
            o.push(c), t = a + 1;
        }
        n.push("{");
    }
} let s = e.substring(t); return o.push(s), o; }
function jA(e, t, n, o, r, i, s, a, c) { let l = [], u = [], d = []; n.cases.push(s), n.create.push(l), n.remove.push(u), n.update.push(d); let p = Xm(Ct()).getInertBodyElement(a), h = vu(p) || p; return h ? zI(e, t, n, o, r, l, u, d, h, i, c, 0) : 0; }
function zI(e, t, n, o, r, i, s, a, c, l, u, d) { let f = 0, p = c.firstChild; for (; p;) {
    let h = oi(t, o, 1, null);
    switch (p.nodeType) {
        case Node.ELEMENT_NODE:
            let m = p, v = m.tagName.toLowerCase();
            if (mu.hasOwnProperty(v)) {
                Gl(i, xI, v, l, h), t.data[h] = v;
                let Ye = m.attributes;
                for (let pc = 0; pc < Ye.length; pc++) {
                    let Qt = Ye.item(pc), Vp = Qt.name.toLowerCase();
                    !!Qt.value.match(Us) ? oy.hasOwnProperty(Vp) && (Md[Vp] ? br(a, Qt.value, h, Qt.name, 0, la) : br(a, Qt.value, h, Qt.name, 0, null)) : $A(i, h, Qt);
                }
                let Ee = { kind: 1, index: h, children: [] };
                e.push(Ee), f = zI(Ee.children, t, n, o, r, i, s, a, p, h, u, d + 1) | f, Cg(s, h, d);
            }
            break;
        case Node.TEXT_NODE:
            let D = p.textContent || "", L = D.match(Us);
            Gl(i, null, L ? "" : D, l, h), Cg(s, h, d), L && (f = br(a, D, h, null, 0, null) | f), e.push({ kind: 0, index: h });
            break;
        case Node.COMMENT_NODE:
            let he = _A.exec(p.textContent || "");
            if (he) {
                let Ye = parseInt(he[1], 10), Ee = u[Ye];
                Gl(i, PI, "", l, h), WI(e, t, o, r, l, Ee, h), VA(s, h, d);
            }
            break;
    }
    p = p.nextSibling;
} return f; }
function Cg(e, t, n) { n === 0 && e.push(t); }
function VA(e, t, n) { n === 0 && (e.push(~t), e.push(t)); }
function HA(e, t, n) { e.push(GI(t.mainBinding), 2, -1 - t.mainBinding, n << 2 | 2); }
function BA(e, t, n) { e.push(t, 1, n << 2 | 3); }
function Gl(e, t, n, o, r) { t !== null && e.push(t), e.push(n, r, hS(0, o, r)); }
function $A(e, t, n) { e.push(t << 1 | 1, n.name, n.value); }
var Mg = 0, UA = /\[(�.+?�?)\]/, qA = /\[(�.+?�?)\]|(�\/?\*\d+:\d+�)/g, GA = /({\s*)(VAR_(PLURAL|SELECT)(_\d+)?)(\s*,)/g, WA = /{([A-Z0-9_]+)}/g, zA = /�I18N_EXP_(ICU(_\d+)?)�/g, QA = /\/\*/, ZA = /\d+\:(\d+)/;
function YA(e, t = {}) { let n = e; if (UA.test(e)) {
    let o = {}, r = [Mg];
    n = n.replace(qA, (i, s, a) => { let c = s || a, l = o[c] || []; if (l.length || (c.split("|").forEach(m => { let v = m.match(ZA), D = v ? parseInt(v[1], 10) : Mg, L = QA.test(m); l.push([D, L, m]); }), o[c] = l), !l.length)
        throw new Error(`i18n postprocess: unmatched placeholder - ${c}`); let u = r[r.length - 1], d = 0; for (let m = 0; m < l.length; m++)
        if (l[m][0] === u) {
            d = m;
            break;
        } let [f, p, h] = l[d]; return p ? r.pop() : u !== f && r.push(f), l.splice(d, 1), h; });
} return Object.keys(t).length && (n = n.replace(GA, (o, r, i, s, a, c) => t.hasOwnProperty(i) ? `${r}${t[i]}${c}` : o), n = n.replace(WA, (o, r) => t.hasOwnProperty(r) ? t[r] : o), n = n.replace(zA, (o, r) => { if (t.hasOwnProperty(r)) {
    let i = t[r];
    if (!i.length)
        throw new Error(`i18n postprocess: unmatched ICU - ${o} with key: ${r}`);
    return i.shift();
} return o; })), n; }
function Bf(e, t, n = -1) { let o = R(), r = g(), i = I + e, s = pe(o.consts, t), a = Vn(); if (o.firstCreatePass && OA(o, a === null ? 0 : a.index, r, i, s, n), o.type === 2) {
    let f = r[J];
    f[M] |= 32;
}
else
    r[M] |= 32; let c = o.data[i], l = a === r[se] ? null : a, u = _y(o, l, r), d = a && a.type & 8 ? r[a.index] : null; NS(r, i, a, n), CA(r, c.create, u, d), gl(!0); }
function $f() { gl(!1); }
function QI(e, t, n) { Bf(e, t, n), $f(); }
function ZI(e, t) { let n = R(), o = pe(n.consts, t); xA(n, e + I, o); }
function Uf(e) { let t = g(); return IA(Q(t, ye(), e)), Uf; }
function YI(e) { DA(R(), g(), e + I); }
function KI(e, t = {}) { return YA(e, t); }
function qf(e, t, n) { let o = g(), r = R(), i = _(); return zf(r, o, o[w], i, e, t, n), qf; }
function Gf(e, t) { let n = _(), o = g(), r = R(), i = Gi(r.data), s = jy(i, n, o); return zf(r, o, s, n, e, t), Gf; }
function Wf(e, t, n) { let o = g(), r = R(), i = _(); return (i.type & 3 || n) && Rv(i, r, o, n, o[w], e, t, Dr(i, o, t)), Wf; }
function zf(e, t, n, o, r, i, s) { let a = !0, c = null; if ((o.type & 3 || s) && (c ??= Dr(o, t, i), Rv(o, e, t, s, n, r, i, c) && (a = !1)), a) {
    let l = o.outputs?.[r], u = o.hostDirectiveOutputs?.[r];
    if (u && u.length)
        for (let d = 0; d < u.length; d += 2) {
            let f = u[d], p = u[d + 1];
            c ??= Dr(o, t, i), Os(o, t, f, p, r, c);
        }
    if (l && l.length)
        for (let d of l)
            c ??= Dr(o, t, i), Os(o, t, d, r, r, c);
} }
function JI(e = 1) { return Dh(e); }
function KA(e, t) { let n = null, o = e_(e); for (let r = 0; r < t.length; r++) {
    let i = t[r];
    if (i === "*") {
        n = r;
        continue;
    }
    if (o === null ? yy(e, i, !0) : o_(o, i))
        return r;
} return n; }
function XI(e) { let t = g()[J][se]; if (!t.projection) {
    let n = e ? e.length : 1, o = t.projection = nr(n, null), r = o.slice(), i = t.child;
    for (; i !== null;) {
        if (i.type !== 128) {
            let s = e ? KA(i, e) : 0;
            s !== null && (r[s] ? r[s].projectionNext = i : o[s] = i, r[s] = i);
        }
        i = i.next;
    }
} }
function eD(e, t = 0, n, o, r, i) { let s = g(), a = R(), c = o ? e + 1 : null; c !== null && En(s, a, c, o, r, i, null, n); let l = wn(a, I + e, 16, null, n || null); l.projection === null && (l.projection = t), ul(); let d = !s[ae] || dr(); s[J][se].projection[l.projection] === null && c !== null ? JA(s, a, c) : d && !So(l) && m_(a, s, l); }
function JA(e, t, n) { let o = I + n, r = t.data[o], i = e[o], s = Fr(i, r.tView.ssrId), a = Oo(e, r, void 0, { dehydratedView: s }); ko(i, a, 0, yn(r, s)); }
function tD(e, t, n, o) { qv(e, t, n, o); }
function nD(e, t, n) { Uv(e, t, n); }
function oD(e) { let t = g(), n = R(), o = Wi(); fr(o + 1); let r = ef(n, o); if (e.dirty && uh(t) === ((r.metadata.flags & 2) === 2)) {
    if (r.matches === null)
        e.reset([]);
    else {
        let i = Wv(t, o);
        e.reset(i, lm), e.notifyOnChanges();
    }
    return !0;
} return !1; }
function rD() { return Xd(g(), Wi()); }
function iD(e, t, n, o, r) { zv(t, qv(e, n, o, r)); }
function sD(e, t, n, o) { zv(e, Uv(t, n, o)); }
function aD(e = 1) { fr(Wi() + e); }
function cD(e) { let t = dl(); return Lt(t, I + e); }
function os(e, t) { return e << 17 | t << 2; }
function Dn(e) { return e >> 17 & 32767; }
function XA(e) { return (e & 2) == 2; }
function eO(e, t) { return e & 131071 | t << 17; }
function Qu(e) { return e | 2; }
function vo(e) { return (e & 131068) >> 2; }
function Wl(e, t) { return e & -131069 | t << 2; }
function tO(e) { return (e & 1) === 1; }
function Zu(e) { return e | 1; }
function nO(e, t, n, o, r, i) { let s = i ? t.classBindings : t.styleBindings, a = Dn(s), c = vo(s); e[o] = n; let l = !1, u; if (Array.isArray(n)) {
    let d = n;
    u = d[1], (u === null || xn(d, u) > 0) && (l = !0);
}
else
    u = n; if (r)
    if (c !== 0) {
        let f = Dn(e[a + 1]);
        e[o + 1] = os(f, a), f !== 0 && (e[f + 1] = Wl(e[f + 1], o)), e[a + 1] = eO(e[a + 1], o);
    }
    else
        e[o + 1] = os(a, 0), a !== 0 && (e[a + 1] = Wl(e[a + 1], o)), a = o;
else
    e[o + 1] = os(c, 0), a === 0 ? a = o : e[c + 1] = Wl(e[c + 1], o), c = o; l && (e[o + 1] = Qu(e[o + 1])), Ng(e, u, o, !0), Ng(e, u, o, !1), oO(t, u, e, o, i), s = os(a, c), i ? t.classBindings = s : t.styleBindings = s; }
function oO(e, t, n, o, r) { let i = r ? e.residualClasses : e.residualStyles; i != null && typeof t == "string" && xn(i, t) >= 0 && (n[o + 1] = Zu(n[o + 1])); }
function Ng(e, t, n, o) { let r = e[n + 1], i = t === null, s = o ? Dn(r) : vo(r), a = !1; for (; s !== 0 && (a === !1 || i);) {
    let c = e[s], l = e[s + 1];
    rO(c, t) && (a = !0, e[s + 1] = o ? Zu(l) : Qu(l)), s = o ? Dn(l) : vo(l);
} a && (e[n + 1] = o ? Qu(r) : Zu(r)); }
function rO(e, t) { return e === null || t == null || (Array.isArray(e) ? e[1] : e) === t ? !0 : Array.isArray(e) && typeof t == "string" ? xn(e, t) >= 0 : !1; }
var oe = { textEnd: 0, key: 0, keyEnd: 0, value: 0, valueEnd: 0 };
function lD(e) { return e.substring(oe.key, oe.keyEnd); }
function iO(e) { return e.substring(oe.value, oe.valueEnd); }
function sO(e) { return fD(e), uD(e, Eo(e, 0, oe.textEnd)); }
function uD(e, t) { let n = oe.textEnd; return n === t ? -1 : (t = oe.keyEnd = cO(e, oe.key = t, n), Eo(e, t, n)); }
function aO(e) { return fD(e), dD(e, Eo(e, 0, oe.textEnd)); }
function dD(e, t) { let n = oe.textEnd, o = oe.key = Eo(e, t, n); return n === o ? -1 : (o = oe.keyEnd = lO(e, o, n), o = wg(e, o, n, 58), o = oe.value = Eo(e, o, n), o = oe.valueEnd = uO(e, o, n), wg(e, o, n, 59)); }
function fD(e) { oe.key = 0, oe.keyEnd = 0, oe.value = 0, oe.valueEnd = 0, oe.textEnd = e.length; }
function Eo(e, t, n) { for (; t < n && e.charCodeAt(t) <= 32;)
    t++; return t; }
function cO(e, t, n) { for (; t < n && e.charCodeAt(t) > 32;)
    t++; return t; }
function lO(e, t, n) { let o; for (; t < n && ((o = e.charCodeAt(t)) === 45 || o === 95 || (o & -33) >= 65 && (o & -33) <= 90 || o >= 48 && o <= 57);)
    t++; return t; }
function wg(e, t, n, o) { return t = Eo(e, t, n), t < n && t++, t; }
function uO(e, t, n) { let o = -1, r = -1, i = -1, s = t, a = s; for (; s < n;) {
    let c = e.charCodeAt(s++);
    if (c === 59)
        return a;
    c === 34 || c === 39 ? a = s = _g(e, c, s, n) : t === s - 4 && i === 85 && r === 82 && o === 76 && c === 40 ? a = s = _g(e, 41, s, n) : c > 32 && (a = s), i = r, r = o, o = c & -33;
} return a; }
function _g(e, t, n, o) { let r = -1, i = n; for (; i < o;) {
    let s = e.charCodeAt(i++);
    if (s == t && r !== 92)
        return i;
    s == 92 && r === 92 ? r = 0 : r = s;
} throw new Error; }
function Qf(e, t, n) { return gD(e, t, n, !1), Qf; }
function Zf(e, t) { return gD(e, t, null, !0), Zf; }
function pD(e) { mD(ED, dO, e, !1); }
function dO(e, t) { for (let n = aO(t); n >= 0; n = dD(t, n))
    ED(e, lD(t), iO(t)); }
function hD(e) { mD(vO, fO, e, !0); }
function fO(e, t) { for (let n = sO(t); n >= 0; n = uD(t, n))
    or(e, lD(t), !0); }
function gD(e, t, n, o) { let r = g(), i = R(), s = it(2); if (i.firstUpdatePass && vD(i, e, s, o), t !== H && Q(r, s, t)) {
    let a = i.data[le()];
    ID(i, a, r, r[w], e, r[s + 1] = IO(t, n), o, s);
} }
function mD(e, t, n, o) { let r = R(), i = it(2); r.firstUpdatePass && vD(r, null, i, o); let s = g(); if (n !== H && Q(s, i, n)) {
    let a = r.data[le()];
    if (DD(a, o) && !yD(r, i)) {
        let c = o ? a.classesWithoutHost : a.stylesWithoutHost;
        c !== null && (n = Si(c, n || "")), Wu(r, a, s, n, o);
    }
    else
        EO(r, a, s, s[w], s[i + 1], s[i + 1] = yO(e, t, n), o, i);
} }
function yD(e, t) { return t >= e.expandoStartIndex; }
function vD(e, t, n, o) { let r = e.data; if (r[n + 1] === null) {
    let i = r[le()], s = yD(e, n);
    DD(i, o) && t === null && !s && (t = !1), t = pO(r, i, t, o), nO(r, i, t, n, s, o);
} }
function pO(e, t, n, o) { let r = Gi(e), i = o ? t.residualClasses : t.residualStyles; if (r === null)
    (o ? t.classBindings : t.styleBindings) === 0 && (n = zl(null, e, t, n, o), n = Gr(n, t.attrs, o), i = null);
else {
    let s = t.directiveStylingLast;
    if (s === -1 || e[s] !== r)
        if (n = zl(r, e, t, n, o), i === null) {
            let c = hO(e, t, o);
            c !== void 0 && Array.isArray(c) && (c = zl(null, e, t, c[1], o), c = Gr(c, t.attrs, o), gO(e, t, o, c));
        }
        else
            i = mO(e, t, o);
} return i !== void 0 && (o ? t.residualClasses = i : t.residualStyles = i), n; }
function hO(e, t, n) { let o = n ? t.classBindings : t.styleBindings; if (vo(o) !== 0)
    return e[Dn(o)]; }
function gO(e, t, n, o) { let r = n ? t.classBindings : t.styleBindings; e[Dn(r)] = o; }
function mO(e, t, n) { let o, r = t.directiveEnd; for (let i = 1 + t.directiveStylingLast; i < r; i++) {
    let s = e[i].hostAttrs;
    o = Gr(o, s, n);
} return Gr(o, t.attrs, n); }
function zl(e, t, n, o, r) { let i = null, s = n.directiveEnd, a = n.directiveStylingLast; for (a === -1 ? a = n.directiveStart : a++; a < s && (i = t[a], o = Gr(o, i.hostAttrs, r), i !== e);)
    a++; return e !== null && (n.directiveStylingLast = a), o; }
function Gr(e, t, n) { let o = n ? 1 : 2, r = -1; if (t !== null)
    for (let i = 0; i < t.length; i++) {
        let s = t[i];
        typeof s == "number" ? r = s : r === o && (Array.isArray(e) || (e = e === void 0 ? [] : ["", e]), or(e, s, n ? !0 : t[++i]));
    } return e === void 0 ? null : e; }
function yO(e, t, n) { if (n == null || n === "")
    return x; let o = [], r = wt(n); if (Array.isArray(r))
    for (let i = 0; i < r.length; i++)
        e(o, r[i], !0);
else if (typeof r == "object")
    for (let i in r)
        r.hasOwnProperty(i) && e(o, i, r[i]);
else
    typeof r == "string" && t(o, r); return o; }
function ED(e, t, n) { or(e, t, wt(n)); }
function vO(e, t, n) { let o = String(t); o !== "" && !o.includes(" ") && or(e, o, n); }
function EO(e, t, n, o, r, i, s, a) { r === H && (r = x); let c = 0, l = 0, u = 0 < r.length ? r[0] : null, d = 0 < i.length ? i[0] : null; for (; u !== null || d !== null;) {
    let f = c < r.length ? r[c + 1] : void 0, p = l < i.length ? i[l + 1] : void 0, h = null, m;
    u === d ? (c += 2, l += 2, f !== p && (h = d, m = p)) : d === null || u !== null && u < d ? (c += 2, h = u) : (l += 2, h = d, m = p), h !== null && ID(e, t, n, o, h, m, s, a), u = c < r.length ? r[c] : null, d = l < i.length ? i[l] : null;
} }
function ID(e, t, n, o, r, i, s, a) { if (!(t.type & 3))
    return; let c = e.data, l = c[a + 1], u = tO(l) ? Sg(c, t, n, r, vo(l), s) : void 0; if (!qs(u)) {
    qs(i) || XA(l) && (i = Sg(c, null, n, r, a, s));
    let d = an(le(), n);
    v_(o, s, d, r, i);
} }
function Sg(e, t, n, o, r, i) { let s = t === null, a; for (; r > 0;) {
    let c = e[r], l = Array.isArray(c), u = l ? c[1] : c, d = u === null, f = n[r + 1];
    f === H && (f = d ? x : void 0);
    let p = d ? ki(f, o) : u === o ? f : void 0;
    if (l && !qs(p) && (p = ki(c, o)), qs(p) && (a = p, s))
        return a;
    let h = e[r + 1];
    r = s ? Dn(h) : vo(h);
} if (t !== null) {
    let c = i ? t.residualClasses : t.residualStyles;
    c != null && (a = ki(c, o));
} return a; }
function qs(e) { return e !== void 0; }
function IO(e, t) { return e == null || e === "" || (typeof t == "string" ? e = e + t : typeof e == "object" && (e = He(wt(e)))), e; }
function DD(e, t) { return (e.flags & (t ? 8 : 16)) !== 0; }
function TD(e, t = "") { let n = g(), o = R(), r = e + I, i = o.firstCreatePass ? wn(o, r, 1, t, null) : o.data[r], s = CD(o, n, i, t, e); n[r] = s, pr() && Fd(o, n, s, i), ot(i, !1); }
var CD = (e, t, n, o, r) => (We(!0), bd(t[w], o));
function DO(e, t, n, o, r) { let i = !ca(t, n); if (We(i), i)
    return bd(t[w], o); let s = t[ae]; return si(s, e, t, n); }
function MD() { CD = DO; }
function ND(e, t) { let n = !1, o = rt(); for (let i = 1; i < t.length; i += 2)
    n = Q(e, o++, t[i]) || n; if (hl(o), !n)
    return H; let r = t[0]; for (let i = 1; i < t.length; i += 2)
    r += b(t[i]) + (i + 1 !== t.length ? t[i + 1] : ""); return r; }
function wD(e, t, n, o = "") { return Q(e, ye(), n) ? t + b(n) + o : H; }
function _D(e, t, n, o, r, i = "") { let s = rt(), a = vn(e, s, n, r); return it(2), a ? t + b(n) + o + b(r) + i : H; }
function SD(e, t, n, o, r, i, s, a = "") { let c = rt(), l = ba(e, c, n, r, s); return it(3), l ? t + b(n) + o + b(r) + i + b(s) + a : H; }
function bD(e, t, n, o, r, i, s, a, c, l = "") { let u = rt(), d = Ve(e, u, n, r, s, c); return it(4), d ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l : H; }
function RD(e, t, n, o, r, i, s, a, c, l, u, d = "") { let f = rt(), p = Ve(e, f, n, r, s, c); return p = Q(e, f + 4, u) || p, it(5), p ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d : H; }
function AD(e, t, n, o, r, i, s, a, c, l, u, d, f, p = "") { let h = rt(), m = Ve(e, h, n, r, s, c); return m = vn(e, h + 4, u, f) || m, it(6), m ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d + b(f) + p : H; }
function OD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m = "") { let v = rt(), D = Ve(e, v, n, r, s, c); return D = ba(e, v + 4, u, f, h) || D, it(7), D ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d + b(f) + p + b(h) + m : H; }
function kD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v, D = "") { let L = rt(), he = Ve(e, L, n, r, s, c); return he = Ve(e, L + 4, u, f, h, v) || he, it(8), he ? t + b(n) + o + b(r) + i + b(s) + a + b(c) + l + b(u) + d + b(f) + p + b(h) + m + b(v) + D : H; }
function Yf(e) { return Wa("", e), Yf; }
function Wa(e, t, n) { let o = g(), r = wD(o, e, t, n); return r !== H && Rt(o, le(), r), Wa; }
function Kf(e, t, n, o, r) { let i = g(), s = _D(i, e, t, n, o, r); return s !== H && Rt(i, le(), s), Kf; }
function Jf(e, t, n, o, r, i, s) { let a = g(), c = SD(a, e, t, n, o, r, i, s); return c !== H && Rt(a, le(), c), Jf; }
function Xf(e, t, n, o, r, i, s, a, c) { let l = g(), u = bD(l, e, t, n, o, r, i, s, a, c); return u !== H && Rt(l, le(), u), Xf; }
function ep(e, t, n, o, r, i, s, a, c, l, u) { let d = g(), f = RD(d, e, t, n, o, r, i, s, a, c, l, u); return f !== H && Rt(d, le(), f), ep; }
function tp(e, t, n, o, r, i, s, a, c, l, u, d, f) { let p = g(), h = AD(p, e, t, n, o, r, i, s, a, c, l, u, d, f); return h !== H && Rt(p, le(), h), tp; }
function np(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h) { let m = g(), v = OD(m, e, t, n, o, r, i, s, a, c, l, u, d, f, p, h); return v !== H && Rt(m, le(), v), np; }
function op(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v) { let D = g(), L = kD(D, e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v); return L !== H && Rt(D, le(), L), op; }
function rp(e) { let t = g(), n = ND(t, e); return n !== H && Rt(t, le(), n), rp; }
function Rt(e, t, n) { let o = an(t, e); vy(e[w], o, n); }
function ip(e, t, n) { Nl(t) && (t = t()); let o = g(), r = ye(); if (Q(o, r, t)) {
    let i = R(), s = xe();
    Vd(s, o, e, t, o[w], n);
} return ip; }
function xD(e, t) { let n = Nl(e); return n && e.set(t), n; }
function sp(e, t) { let n = g(), o = R(), r = _(); return zf(o, n, n[w], r, e, t), sp; }
var PD = {};
function ap(e) { let t = R(), n = g(), o = e + I, r = wn(t, o, 128, null, null); return ot(r, !1), cr(t, n, o, PD), ap; }
function LD(e) { ee("NgLet"); let t = R(), n = g(), o = le(); return cr(t, n, o, e), e; }
function FD(e) { let t = dl(), n = Lt(t, I + e); if (n === PD)
    throw new T(314, !1); return n; }
function jD(e, t) { let n = R(), o = g(), r = o[w], i = "data-ng-source-location"; for (let [s, a, c, l] of t) {
    let u = ht(n, s + I), d = an(s + I, o);
    if (!d.hasAttribute(i)) {
        let f = `${e}@o:${a},l:${c},c:${l}`;
        r.setAttribute(d, i, f);
    }
} }
function VD(e) { return Q(g(), ye(), e) ? b(e) : H; }
function HD(e, t, n = "") { return wD(g(), e, t, n); }
function BD(e, t, n, o, r = "") { return _D(g(), e, t, n, o, r); }
function $D(e, t, n, o, r, i, s = "") { return SD(g(), e, t, n, o, r, i, s); }
function UD(e, t, n, o, r, i, s, a, c = "") { return bD(g(), e, t, n, o, r, i, s, a, c); }
function qD(e, t, n, o, r, i, s, a, c, l, u = "") { return RD(g(), e, t, n, o, r, i, s, a, c, l, u); }
function GD(e, t, n, o, r, i, s, a, c, l, u, d, f = "") { return AD(g(), e, t, n, o, r, i, s, a, c, l, u, d, f); }
function WD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h = "") { return OD(g(), e, t, n, o, r, i, s, a, c, l, u, d, f, p, h); }
function zD(e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v = "") { return kD(g(), e, t, n, o, r, i, s, a, c, l, u, d, f, p, h, m, v); }
function QD(e) { return ND(g(), e); }
function TO(e, t, n) { let o = R(); if (o.firstCreatePass) {
    let r = _e(e);
    Yu(n, o.data, o.blueprint, r, !0), Yu(t, o.data, o.blueprint, r, !1);
} }
function Yu(e, t, n, o, r) { if (e = O(e), Array.isArray(e))
    for (let i = 0; i < e.length; i++)
        Yu(e[i], t, n, o, r);
else {
    let i = R(), s = g(), a = _(), c = Kt(e) ? e : O(e.provide), l = Uc(e), u = a.providerIndexes & 1048575, d = a.directiveStart, f = a.providerIndexes >> 20;
    if (Kt(e) || !e.multi) {
        let p = new gn(l, r, Po, null), h = Zl(c, t, r ? u : u + f, d);
        h === -1 ? (tu(Is(a, s), i, c), Ql(i, e, t.length), t.push(c), a.directiveStart++, a.directiveEnd++, r && (a.providerIndexes += 1048576), n.push(p), s.push(p)) : (n[h] = p, s[h] = p);
    }
    else {
        let p = Zl(c, t, u + f, d), h = Zl(c, t, u, u + f), m = p >= 0 && n[p], v = h >= 0 && n[h];
        if (r && !v || !r && !m) {
            tu(Is(a, s), i, c);
            let D = NO(r ? MO : CO, n.length, r, o, l, e);
            !r && v && (n[h].providerFactory = D), Ql(i, e, t.length, 0), t.push(c), a.directiveStart++, a.directiveEnd++, r && (a.providerIndexes += 1048576), n.push(D), s.push(D);
        }
        else {
            let D = ZD(n[r ? h : p], l, !r && o);
            Ql(i, e, p > -1 ? p : h, D);
        }
        !r && o && v && n[h].componentProviders++;
    }
} }
function Ql(e, t, n, o) { let r = Kt(t), i = ah(t); if (r || i) {
    let c = (i ? O(t.useClass) : t).prototype.ngOnDestroy;
    if (c) {
        let l = e.destroyHooks || (e.destroyHooks = []);
        if (!r && t.multi) {
            let u = l.indexOf(n);
            u === -1 ? l.push(n, [o, c]) : l[u + 1].push(o, c);
        }
        else
            l.push(n, c);
    }
} }
function ZD(e, t, n) { return n && e.componentProviders++, e.multi.push(t) - 1; }
function Zl(e, t, n, o) { for (let r = n; r < o; r++)
    if (t[r] === e)
        return r; return -1; }
function CO(e, t, n, o, r) { return Ku(this.multi, []); }
function MO(e, t, n, o, r) { let i = this.multi, s; if (this.providerFactory) {
    let a = this.providerFactory.componentProviders, c = Ar(o, o[y], this.providerFactory.index, r);
    s = c.slice(0, a), Ku(i, s);
    for (let l = a; l < c.length; l++)
        s.push(c[l]);
}
else
    s = [], Ku(i, s); return s; }
function Ku(e, t) { for (let n = 0; n < e.length; n++) {
    let o = e[n];
    t.push(o());
} return t; }
function NO(e, t, n, o, r, i) { let s = new gn(e, n, Po, null); return s.multi = [], s.index = t, s.componentProviders = 0, ZD(s, r, o && !n), s; }
function YD(e, t = []) { return n => { n.providersResolver = (o, r) => TO(o, r ? r(e) : e, t); }; }
function KD(e) { return t => { e.length < 1 || (t.getExternalStyles = n => e.map(r => r + "?ngcomp" + (n ? "=" + encodeURIComponent(n) : "") + "&e=" + t.encapsulation)); }; }
function JD() { return () => { Ch(new js); }; }
function XD(e, t, n) { let o = e.\u0275cmp; o.directiveDefs = Ls(t, rE), o.pipeDefs = Ls(n, $e); }
function eT(e, t) { return ct(() => { let n = xi(e); n.declarations = rs(t.declarations || x), n.imports = rs(t.imports || x), n.exports = rs(t.exports || x), t.bootstrap && (n.bootstrap = rs(t.bootstrap)), lo.registerNgModule(e, t); }); }
function rs(e) { if (typeof e == "function")
    return e; let t = Be(e); return t.some(Zo) ? () => t.map(O).map(bg) : t.map(bg); }
function bg(e) { return Zd(e) ? e.ngModule : e; }
function tT(e, t, n) { let o = me() + e, r = g(); return r[o] === H ? lt(r, o, n ? t.call(n) : t()) : ci(r, o); }
function nT(e, t, n, o) { return dT(g(), me(), e, t, n, o); }
function oT(e, t, n, o, r) { return fT(g(), me(), e, t, n, o, r); }
function rT(e, t, n, o, r, i) { return pT(g(), me(), e, t, n, o, r, i); }
function iT(e, t, n, o, r, i, s) { return hT(g(), me(), e, t, n, o, r, i, s); }
function sT(e, t, n, o, r, i, s, a) { let c = me() + e, l = g(), u = Ve(l, c, n, o, r, i); return Q(l, c + 4, s) || u ? lt(l, c + 5, a ? t.call(a, n, o, r, i, s) : t(n, o, r, i, s)) : ci(l, c + 5); }
function aT(e, t, n, o, r, i, s, a, c) { let l = me() + e, u = g(), d = Ve(u, l, n, o, r, i); return vn(u, l + 4, s, a) || d ? lt(u, l + 6, c ? t.call(c, n, o, r, i, s, a) : t(n, o, r, i, s, a)) : ci(u, l + 6); }
function cT(e, t, n, o, r, i, s, a, c, l) { let u = me() + e, d = g(), f = Ve(d, u, n, o, r, i); return ba(d, u + 4, s, a, c) || f ? lt(d, u + 7, l ? t.call(l, n, o, r, i, s, a, c) : t(n, o, r, i, s, a, c)) : ci(d, u + 7); }
function lT(e, t, n, o, r, i, s, a, c, l, u) { let d = me() + e, f = g(), p = Ve(f, d, n, o, r, i); return Ve(f, d + 4, s, a, c, l) || p ? lt(f, d + 8, u ? t.call(u, n, o, r, i, s, a, c, l) : t(n, o, r, i, s, a, c, l)) : ci(f, d + 8); }
function uT(e, t, n, o) { return gT(g(), me(), e, t, n, o); }
function gi(e, t) { let n = e[t]; return n === H ? void 0 : n; }
function dT(e, t, n, o, r, i) { let s = t + n; return Q(e, s, r) ? lt(e, s + 1, i ? o.call(i, r) : o(r)) : gi(e, s + 1); }
function fT(e, t, n, o, r, i, s) { let a = t + n; return vn(e, a, r, i) ? lt(e, a + 2, s ? o.call(s, r, i) : o(r, i)) : gi(e, a + 2); }
function pT(e, t, n, o, r, i, s, a) { let c = t + n; return ba(e, c, r, i, s) ? lt(e, c + 3, a ? o.call(a, r, i, s) : o(r, i, s)) : gi(e, c + 3); }
function hT(e, t, n, o, r, i, s, a, c) { let l = t + n; return Ve(e, l, r, i, s, a) ? lt(e, l + 4, c ? o.call(c, r, i, s, a) : o(r, i, s, a)) : gi(e, l + 4); }
function gT(e, t, n, o, r, i) { let s = t + n, a = !1; for (let c = 0; c < r.length; c++)
    Q(e, s++, r[c]) && (a = !0); return a ? lt(e, s, o.apply(i, r)) : gi(e, s); }
function mT(e, t) { let n = R(), o, r = e + I; n.firstCreatePass ? (o = wO(t, n.pipeRegistry), n.data[r] = o, o.onDestroy && (n.destroyHooks ??= []).push(r, o.onDestroy)) : o = n.data[r]; let i = o.factory || (o.factory = kt(o.type, !0)), s, a = Ie(Po); try {
    let c = Es(!1), l = i();
    return Es(c), cr(n, g(), r, l), l;
}
finally {
    Ie(a);
} }
function wO(e, t) { if (t)
    for (let n = t.length - 1; n >= 0; n--) {
        let o = t[n];
        if (e === o.name)
            return o;
    } }
function yT(e, t, n) { let o = e + I, r = g(), i = Lt(r, o); return mi(r, o) ? dT(r, me(), t, i.transform, n, i) : i.transform(n); }
function vT(e, t, n, o) { let r = e + I, i = g(), s = Lt(i, r); return mi(i, r) ? fT(i, me(), t, s.transform, n, o, s) : s.transform(n, o); }
function ET(e, t, n, o, r) { let i = e + I, s = g(), a = Lt(s, i); return mi(s, i) ? pT(s, me(), t, a.transform, n, o, r, a) : a.transform(n, o, r); }
function IT(e, t, n, o, r, i) { let s = e + I, a = g(), c = Lt(a, s); return mi(a, s) ? hT(a, me(), t, c.transform, n, o, r, i, c) : c.transform(n, o, r, i); }
function DT(e, t, n) { let o = e + I, r = g(), i = Lt(r, o); return mi(r, o) ? gT(r, me(), t, i.transform, n, i) : i.transform.apply(i, n); }
function mi(e, t) { return e[y].data[t].pure; }
function TT(e, t) { return Da(e, t); }
function CT(e, t) { return () => { try {
    return lo.getComponentDependencies(e, t).dependencies;
}
catch (n) {
    throw console.error(`Computing dependencies in local compilation mode for the component "${e.name}" failed with the exception:`, n), n;
} }; }
function MT(e, t) { let n = q(e); n !== null && (n.debugInfo = t); }
function NT(e, t, n) { let o = `./@ng/component?c=${e}&t=${encodeURIComponent(t)}`; return new URL(o, n).href; }
function wT(e, t, n, o, r = null, i = null) { let s = q(e); t.apply(null, [e, n, ...o]); let { newDef: a, oldDef: c } = _O(s, q(e)); if (e[Xt] = a, c.tView) {
    let l = MN().values();
    for (let u of l)
        tt(u) && u[G] === null && hs(r, i, a, c, u);
} }
function _O(e, t) { let n = U({}, e); return { newDef: Object.assign(e, t, { directiveDefs: n.directiveDefs, pipeDefs: n.pipeDefs, setInput: n.setInput, type: n.type }), oldDef: n }; }
function hs(e, t, n, o, r) { let i = r[y]; if (i === o.tView) {
    bO(e, t, n, o, r);
    return;
} for (let s = I; s < i.bindingStartIndex; s++) {
    let a = r[s];
    if (Y(a)) {
        X(a[B]) && hs(e, t, n, o, a[B]);
        for (let c = Z; c < a.length; c++)
            hs(e, t, n, o, a[c]);
    }
    else
        X(a) && hs(e, t, n, o, a);
} }
function SO(e, t) { e.componentReplaced?.(t.id); }
function bO(e, t, n, o, r) { let i = r[V], s = r[B], a = r[G], c = r[se], l = r[W].get($, null), u = () => { if (o.encapsulation === It.ShadowDom) {
    let h = s.cloneNode(!1);
    s.replaceWith(h), s = h;
} let d = Ty(n), f = da(a, d, i, Od(n), s, c, null, null, null, null, null); RO(a, r, f, c.index), ri(r[y], r); let p = r[qe].rendererFactory; SO(p, o), f[w] = p.createRenderer(s, n), Ny(r[y], r), AO(c), Ea(d, f, i), qy(d, f, d.template, i); }; l === null ? Rg(e, t, u) : l.run(() => Rg(e, t, u)); }
function Rg(e, t, n) {
    try {
        n();
    }
    catch (o) {
        let r = o;
        if (t !== null && r.message) {
            let i = r.message + (r.stack ? `
` + r.stack : "");
            e?.hot?.send?.("angular:invalidate", { id: t, message: i, error: !0 });
        }
        throw o;
    }
}
function RO(e, t, n, o) { for (let r = I; r < e[y].bindingStartIndex; r++) {
    let i = e[r];
    if ((X(i) || Y(i)) && i[fe] === t) {
        i[fe] = n;
        break;
    }
} e[Pt] === t && (e[Pt] = n), e[ir] === t && (e[ir] = n), n[fe] = t[fe], t[fe] = null, e[o] = n; }
function AO(e) { if (e.projection !== null) {
    for (let t of e.projection)
        Ws(t) && (t.projectionNext = null, t.flags &= -3);
    e.projection = null;
} }
var ve = { \u0275\u0275animateEnter: Cr, \u0275\u0275animateEnterListener: Mr, \u0275\u0275animateLeave: Nr, \u0275\u0275animateLeaveListener: Hs, \u0275\u0275attribute: _f, \u0275\u0275defineComponent: oE, \u0275\u0275defineDirective: iE, \u0275\u0275defineInjectable: F, \u0275\u0275defineInjector: Ko, \u0275\u0275defineNgModule: lf, \u0275\u0275definePipe: sE, \u0275\u0275directiveInject: Po, \u0275\u0275getInheritedFactory: im, \u0275\u0275inject: de, \u0275\u0275injectAttribute: zs, \u0275\u0275invalidFactory: Mv, \u0275\u0275invalidFactoryDep: Ai, \u0275\u0275templateRefExtractor: TT, \u0275\u0275resetView: al, \u0275\u0275HostDirectivesFeature: dE, \u0275\u0275NgOnChangesFeature: Ug, \u0275\u0275ProvidersFeature: YD, \u0275\u0275CopyDefinitionFeature: uE, \u0275\u0275InheritDefinitionFeature: uf, \u0275\u0275ExternalStylesFeature: KD, \u0275\u0275AnimationsFeature: JD, \u0275\u0275nextContext: JI, \u0275\u0275namespaceHTML: Il, \u0275\u0275namespaceMathML: El, \u0275\u0275namespaceSVG: vl, \u0275\u0275enableBindings: ol, \u0275\u0275disableBindings: rl, \u0275\u0275elementStart: Ha, \u0275\u0275elementEnd: Ba, \u0275\u0275element: Af, \u0275\u0275elementContainerStart: qa, \u0275\u0275elementContainerEnd: pi, \u0275\u0275domElement: Of, \u0275\u0275domElementStart: $a, \u0275\u0275domElementEnd: Ua, \u0275\u0275domElementContainer: Lf, \u0275\u0275domElementContainerStart: Ga, \u0275\u0275domElementContainerEnd: Pf, \u0275\u0275domTemplate: ff, \u0275\u0275domListener: Wf, \u0275\u0275elementContainer: xf, \u0275\u0275pureFunction0: tT, \u0275\u0275pureFunction1: nT, \u0275\u0275pureFunction2: oT, \u0275\u0275pureFunction3: rT, \u0275\u0275pureFunction4: iT, \u0275\u0275pureFunction5: sT, \u0275\u0275pureFunction6: aT, \u0275\u0275pureFunction7: cT, \u0275\u0275pureFunction8: lT, \u0275\u0275pureFunctionV: uT, \u0275\u0275getCurrentView: OI, \u0275\u0275restoreView: sl, \u0275\u0275listener: qf, \u0275\u0275projection: eD, \u0275\u0275syntheticHostProperty: Vf, \u0275\u0275syntheticHostListener: Gf, \u0275\u0275pipeBind1: yT, \u0275\u0275pipeBind2: vT, \u0275\u0275pipeBind3: ET, \u0275\u0275pipeBind4: IT, \u0275\u0275pipeBindV: DT, \u0275\u0275projectionDef: XI, \u0275\u0275domProperty: jf, \u0275\u0275ariaProperty: wf, \u0275\u0275property: Rf, \u0275\u0275pipe: mT, \u0275\u0275queryRefresh: oD, \u0275\u0275queryAdvance: aD, \u0275\u0275viewQuery: nD, \u0275\u0275viewQuerySignal: sD, \u0275\u0275loadQuery: rD, \u0275\u0275contentQuery: tD, \u0275\u0275contentQuerySignal: iD, \u0275\u0275reference: cD, \u0275\u0275classMap: hD, \u0275\u0275styleMap: pD, \u0275\u0275styleProp: Qf, \u0275\u0275classProp: Zf, \u0275\u0275advance: Cy, \u0275\u0275template: df, \u0275\u0275conditional: NI, \u0275\u0275conditionalCreate: MI, \u0275\u0275conditionalBranchCreate: Va, \u0275\u0275defer: WE, \u0275\u0275deferWhen: zE, \u0275\u0275deferOnIdle: KE, \u0275\u0275deferOnImmediate: eI, \u0275\u0275deferOnTimer: oI, \u0275\u0275deferOnHover: sI, \u0275\u0275deferOnInteraction: lI, \u0275\u0275deferOnViewport: fI, \u0275\u0275deferPrefetchWhen: QE, \u0275\u0275deferPrefetchOnIdle: JE, \u0275\u0275deferPrefetchOnImmediate: tI, \u0275\u0275deferPrefetchOnTimer: rI, \u0275\u0275deferPrefetchOnHover: aI, \u0275\u0275deferPrefetchOnInteraction: uI, \u0275\u0275deferPrefetchOnViewport: pI, \u0275\u0275deferHydrateWhen: ZE, \u0275\u0275deferHydrateNever: YE, \u0275\u0275deferHydrateOnIdle: XE, \u0275\u0275deferHydrateOnImmediate: nI, \u0275\u0275deferHydrateOnTimer: iI, \u0275\u0275deferHydrateOnHover: cI, \u0275\u0275deferHydrateOnInteraction: dI, \u0275\u0275deferHydrateOnViewport: hI, \u0275\u0275deferEnableTimerScheduling: kE, \u0275\u0275repeater: bI, \u0275\u0275repeaterCreate: SI, \u0275\u0275repeaterTrackByIndex: wI, \u0275\u0275repeaterTrackByIdentity: _I, \u0275\u0275componentInstance: CI, \u0275\u0275text: TD, \u0275\u0275textInterpolate: Yf, \u0275\u0275textInterpolate1: Wa, \u0275\u0275textInterpolate2: Kf, \u0275\u0275textInterpolate3: Jf, \u0275\u0275textInterpolate4: Xf, \u0275\u0275textInterpolate5: ep, \u0275\u0275textInterpolate6: tp, \u0275\u0275textInterpolate7: np, \u0275\u0275textInterpolate8: op, \u0275\u0275textInterpolateV: rp, \u0275\u0275i18n: QI, \u0275\u0275i18nAttributes: ZI, \u0275\u0275i18nExp: Uf, \u0275\u0275i18nStart: Bf, \u0275\u0275i18nEnd: $f, \u0275\u0275i18nApply: YI, \u0275\u0275i18nPostprocess: KI, \u0275\u0275resolveWindow: hy, \u0275\u0275resolveDocument: gy, \u0275\u0275resolveBody: _d, \u0275\u0275setComponentScope: XD, \u0275\u0275setNgModuleScope: eT, \u0275\u0275registerNgModuleType: sf, \u0275\u0275getComponentDepsFactory: CT, \u0275setClassDebugInfo: MT, \u0275\u0275declareLet: ap, \u0275\u0275storeLet: LD, \u0275\u0275readContextLet: FD, \u0275\u0275attachSourceLocations: jD, \u0275\u0275interpolate: VD, \u0275\u0275interpolate1: HD, \u0275\u0275interpolate2: BD, \u0275\u0275interpolate3: $D, \u0275\u0275interpolate4: UD, \u0275\u0275interpolate5: qD, \u0275\u0275interpolate6: GD, \u0275\u0275interpolate7: WD, \u0275\u0275interpolate8: zD, \u0275\u0275interpolateV: QD, \u0275\u0275sanitizeHtml: sy, \u0275\u0275sanitizeStyle: ay, \u0275\u0275sanitizeResourceUrl: wd, \u0275\u0275sanitizeScript: cy, \u0275\u0275sanitizeUrl: Nd, \u0275\u0275sanitizeUrlOrResourceUrl: dy, \u0275\u0275trustConstantHtml: ly, \u0275\u0275trustConstantResourceUrl: uy, \u0275\u0275validateIframeAttribute: Xv, forwardRef: Qo, resolveForwardRef: O, \u0275\u0275twoWayProperty: ip, \u0275\u0275twoWayBindingSet: xD, \u0275\u0275twoWayListener: sp, \u0275\u0275replaceMetadata: wT, \u0275\u0275getReplaceMetadataURL: NT }, Jn = null;
function _T(e) { Jn !== null && (e.defaultEncapsulation !== Jn.defaultEncapsulation || e.preserveWhitespaces !== Jn.preserveWhitespaces) || (Jn = e); }
function OO() { return Jn; }
function kO() { Jn = null; }
var Rr = [];
function xO(e, t) { Rr.push({ moduleType: e, ngModule: t }); }
var Yl = !1;
function ST() { if (!Yl) {
    Yl = !0;
    try {
        for (let e = Rr.length - 1; e >= 0; e--) {
            let { moduleType: t, ngModule: n } = Rr[e];
            n.declarations && n.declarations.every(bT) && (Rr.splice(e, 1), VO(t, n));
        }
    }
    finally {
        Yl = !1;
    }
} }
function bT(e) { return Array.isArray(e) ? e.every(bT) : !!O(e); }
function RT(e, t = {}) { AT(e, t), t.id !== void 0 && sf(e, t.id), xO(e, t); }
function AT(e, t, n = !1) { let o = Be(t.declarations || x), r = null; Object.defineProperty(e, bi, { configurable: !0, get: () => (r === null && (r = ne({ usage: 0, kind: "NgModule", type: e }).compileNgModule(ve, `ng:///${e.name}/\u0275mod.js`, { type: e, bootstrap: Be(t.bootstrap || x).map(O), declarations: o.map(O), imports: Be(t.imports || x).map(O).map(Ag), exports: Be(t.exports || x).map(O).map(Ag), schemas: t.schemas ? Be(t.schemas) : null, id: t.id || null }), r.schemas || (r.schemas = [])), r) }); let i = null; Object.defineProperty(e, Je, { get: () => { if (i === null) {
        let a = ne({ usage: 0, kind: "NgModule", type: e });
        i = a.compileFactory(ve, `ng:///${e.name}/\u0275fac.js`, { name: e.name, type: e, deps: Qs(e), target: a.FactoryTarget.NgModule, typeArgumentCount: 0 });
    } return i; }, configurable: !1 }); let s = null; Object.defineProperty(e, Go, { get: () => { if (s === null) {
        let a = { name: e.name, type: e, providers: t.providers || x, imports: [(t.imports || x).map(O), (t.exports || x).map(O)] };
        s = ne({ usage: 0, kind: "NgModule", type: e }).compileInjector(ve, `ng:///${e.name}/\u0275inj.js`, a);
    } return s; }, configurable: !1 }); }
function PO(e, t) { let n = `Unexpected "${De(e)}" found in the "declarations" array of the`, o = `"${De(e)}" is marked as standalone and can't be declared in any NgModule - did you intend to import it instead (by adding it to the "imports" array)?`; return `${n} ${t}, ${o}`; }
var LO = new WeakMap, FO = new WeakMap;
function jO() { LO = new WeakMap, FO = new WeakMap, Rr.length = 0, Vb.clear(); }
function VO(e, t) { let n = Be(t.declarations || x), o = lp(e); n.forEach(r => { if (r = O(r), r.hasOwnProperty(Xt)) {
    let s = q(r);
    cp(s, o);
}
else
    !r.hasOwnProperty(Xo) && !r.hasOwnProperty(er) && (r.ngSelectorScope = e); }); }
function cp(e, t) { e.directiveDefs = () => Array.from(t.compilation.directives).map(n => n.hasOwnProperty(Xt) ? q(n) : Ae(n)).filter(n => !!n), e.pipeDefs = () => Array.from(t.compilation.pipes).map(n => $e(n)), e.schemas = t.schemas, e.tView = null; }
function lp(e) { if (fn(e)) {
    let t = lo.getNgModuleScope(e), n = xi(e);
    return U({ schemas: n.schemas || null }, t);
}
else if (rr(e)) {
    if ((q(e) || Ae(e)) !== null)
        return { schemas: null, compilation: { directives: new Set, pipes: new Set }, exported: { directives: new Set([e]), pipes: new Set } };
    if ($e(e) !== null)
        return { schemas: null, compilation: { directives: new Set, pipes: new Set }, exported: { directives: new Set, pipes: new Set([e]) } };
} throw new Error(`${e.name} does not have a module def (\u0275mod property)`); }
function Ag(e) { return Zd(e) ? e.ngModule : e; }
var Kl = 0;
function OT(e, t) {
    let n = null;
    Sb(e, t), xT(e, t), Object.defineProperty(e, Xt, { get: () => {
            if (n === null) {
                let o = ne({ usage: 0, kind: "component", type: e });
                if (Zv(t)) {
                    let u = [`Component '${e.name}' is not resolved:`];
                    throw t.templateUrl && u.push(` - templateUrl: ${t.templateUrl}`), t.styleUrls && t.styleUrls.length && u.push(` - styleUrls: ${JSON.stringify(t.styleUrls)}`), t.styleUrl && u.push(` - styleUrl: ${t.styleUrl}`), u.push("Did you run and wait for 'resolveComponentResources()'?"), new Error(u.join(`
`));
                }
                let r = OO(), i = t.preserveWhitespaces;
                i === void 0 && (r !== null && r.preserveWhitespaces !== void 0 ? i = r.preserveWhitespaces : i = !1);
                let s = t.encapsulation;
                s === void 0 && (r !== null && r.defaultEncapsulation !== void 0 ? s = r.defaultEncapsulation : s = It.Emulated);
                let a = t.templateUrl || `ng:///${e.name}/template.html`, c = PT(e, t), l = Me(U({}, c), { typeSourceSpan: o.createParseSourceSpan("Component", e.name, a), template: t.template || "", preserveWhitespaces: i, styles: typeof t.styles == "string" ? [t.styles] : t.styles || x, animations: t.animations, declarations: [], changeDetection: t.changeDetection, encapsulation: s, interpolation: t.interpolation, viewProviders: t.viewProviders || null, hasDirectiveDependencies: !c.isStandalone || t.imports != null && t.imports.length > 0 });
                Kl++;
                try {
                    if (l.usesInheritance && LT(e), n = o.compileComponent(ve, a, l), l.isStandalone) {
                        let u = Be(t.imports || x), { directiveDefs: d, pipeDefs: f } = HO(e, u);
                        n.directiveDefs = d, n.pipeDefs = f, n.dependencies = () => u.map(O);
                    }
                }
                finally {
                    Kl--;
                }
                if (Kl === 0 && ST(), BO(e)) {
                    let u = lp(e.ngSelectorScope);
                    cp(n, u);
                }
                if (t.schemas)
                    if (l.isStandalone)
                        n.schemas = t.schemas;
                    else
                        throw new Error(`The 'schemas' was specified for the ${De(e)} but is only valid on a component that is standalone.`);
                else
                    l.isStandalone && (n.schemas = []);
            }
            return n;
        }, set: o => { n = o; }, configurable: !1 });
}
function HO(e, t) { return { directiveDefs: () => Ir(e) ? [...lo.getStandaloneComponentScope(e, t).compilation.directives].map(i => q(i) || Ae(i)).filter(i => i !== null) : [], pipeDefs: () => Ir(e) ? [...lo.getStandaloneComponentScope(e, t).compilation.pipes].map(i => $e(i)).filter(i => i !== null) : [] }; }
function BO(e) { return e.ngSelectorScope !== void 0; }
function up(e, t) { let n = null; xT(e, t || {}), Object.defineProperty(e, Xo, { get: () => { if (n === null) {
        let o = kT(e, t || {});
        n = ne({ usage: 0, kind: "directive", type: e }).compileDirective(ve, o.sourceMapUrl, o.metadata);
    } return n; }, configurable: !1 }); }
function kT(e, t) { let n = e && e.name, o = `ng:///${n}/\u0275dir.js`, r = ne({ usage: 0, kind: "directive", type: e }), i = PT(e, t); return i.typeSourceSpan = r.createParseSourceSpan("Directive", n, o), i.usesInheritance && LT(e), { metadata: i, sourceMapUrl: o }; }
function xT(e, t) { let n = null; Object.defineProperty(e, Je, { get: () => { if (n === null) {
        let o = kT(e, t), r = ne({ usage: 0, kind: "directive", type: e });
        n = r.compileFactory(ve, `ng:///${e.name}/\u0275fac.js`, { name: o.metadata.name, type: o.metadata.type, typeArgumentCount: 0, deps: Qs(e), target: r.FactoryTarget.Directive });
    } return n; }, configurable: !1 }); }
function $O(e) { return Object.getPrototypeOf(e.prototype) === Object.prototype; }
function PT(e, t) { let n = rd(), o = n.ownPropMetadata(e); return { name: e.name, type: e, selector: t.selector !== void 0 ? t.selector : null, host: t.host || Pe, propMetadata: o, inputs: t.inputs || x, outputs: t.outputs || x, queries: Og(e, o, FT), lifecycle: { usesOnChanges: n.hasLifecycleHook(e, "ngOnChanges") }, typeSourceSpan: null, usesInheritance: !$O(e), exportAs: GO(t.exportAs), providers: t.providers || null, viewQueries: Og(e, o, jT), isStandalone: t.standalone === void 0 ? !0 : !!t.standalone, isSignal: !!t.signals, hostDirectives: t.hostDirectives?.map(r => typeof r == "function" ? { directive: r } : r) || null }; }
function LT(e) { let t = Object.prototype, n = Object.getPrototypeOf(e.prototype).constructor; for (; n && n !== t;)
    !Ae(n) && !q(n) && zO(n) && up(n, null), n = Object.getPrototypeOf(n); }
function UO(e) { return typeof e == "string" ? HT(e) : O(e); }
function qO(e, t) { return { propertyName: e, predicate: UO(t.selector), descendants: t.descendants, first: t.first, read: t.read ? t.read : null, static: !!t.static, emitDistinctChangesOnly: !!t.emitDistinctChangesOnly, isSignal: !!t.isSignal }; }
function Og(e, t, n) { let o = []; for (let r in t)
    if (t.hasOwnProperty(r)) {
        let i = t[r];
        i.forEach(s => { if (n(s)) {
            if (!s.selector)
                throw new Error(`Can't construct a query for the property "${r}" of "${De(e)}" since the query selector wasn't defined.`);
            if (i.some(VT))
                throw new Error("Cannot combine @Input decorators with query decorators");
            o.push(qO(r, s));
        } });
    } return o; }
function GO(e) { return e === void 0 ? null : HT(e); }
function FT(e) { let t = e.ngMetadataName; return t === "ContentChild" || t === "ContentChildren"; }
function jT(e) { let t = e.ngMetadataName; return t === "ViewChild" || t === "ViewChildren"; }
function VT(e) { return e.ngMetadataName === "Input"; }
function HT(e) { return e.split(",").map(t => t.trim()); }
var WO = ["ngOnChanges", "ngOnInit", "ngOnDestroy", "ngDoCheck", "ngAfterViewInit", "ngAfterViewChecked", "ngAfterContentInit", "ngAfterContentChecked"];
function zO(e) { let t = rd(); if (WO.some(o => t.hasLifecycleHook(e, o)))
    return !0; let n = t.propMetadata(e); for (let o in n) {
    let r = n[o];
    for (let i = 0; i < r.length; i++) {
        let s = r[i], a = s.ngMetadataName;
        if (VT(s) || FT(s) || jT(s) || a === "Output" || a === "HostBinding" || a === "HostListener")
            return !0;
    }
} return !1; }
function BT(e, t) { let n = null, o = null; Object.defineProperty(e, Je, { get: () => { if (o === null) {
        let r = kg(e, t), i = ne({ usage: 0, kind: "pipe", type: r.type });
        o = i.compileFactory(ve, `ng:///${r.name}/\u0275fac.js`, { name: r.name, type: r.type, typeArgumentCount: 0, deps: Qs(e), target: i.FactoryTarget.Pipe });
    } return o; }, configurable: !1 }), Object.defineProperty(e, er, { get: () => { if (n === null) {
        let r = kg(e, t);
        n = ne({ usage: 0, kind: "pipe", type: r.type }).compilePipe(ve, `ng:///${r.name}/\u0275pipe.js`, r);
    } return n; }, configurable: !1 }); }
function kg(e, t) { return { type: e, name: e.name, pipeName: t.name, pure: t.pure !== void 0 ? t.pure : !0, isStandalone: t.standalone === void 0 ? !0 : !!t.standalone }; }
var $T = zr("Directive", (e = {}) => e, void 0, void 0, (e, t) => up(e, t)), QO = zr("Component", (e = {}) => U({ changeDetection: Zs.Default }, e), $T, void 0, (e, t) => OT(e, t)), ZO = zr("Pipe", e => U({ pure: !0 }, e), void 0, void 0, (e, t) => BT(e, t)), YO = Tt("Input", e => e ? typeof e == "string" ? { alias: e } : e : {}), KO = Tt("Output", e => ({ alias: e })), JO = Tt("HostBinding", e => ({ hostPropertyName: e })), XO = Tt("HostListener", (e, t) => ({ eventName: e, args: t })), ek = zr("NgModule", e => e, void 0, void 0, (e, t) => RT(e, t)), Gs = class {
    ngModuleFactory;
    componentFactories;
    constructor(t, n) { this.ngModuleFactory = t, this.componentFactories = n; }
}, tk = (() => { class e {
    compileModuleSync(n) { return new ho(n); }
    compileModuleAsync(n) { return Promise.resolve(this.compileModuleSync(n)); }
    compileModuleAndAllComponentsSync(n) { let o = this.compileModuleSync(n), r = tn(n), i = Yn(r.declarations).reduce((s, a) => { let c = q(a); return c && s.push(new Gt(c)), s; }, []); return new Gs(o, i); }
    compileModuleAndAllComponentsAsync(n) { return Promise.resolve(this.compileModuleAndAllComponentsSync(n)); }
    clearCache() { }
    clearCacheFor(n) { }
    getModuleId(n) { }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), UT = new C(""), Ju = class {
}, nk = (() => { class e {
    zone = E($);
    changeDetectionScheduler = E(Ne);
    applicationRef = E(Qe);
    applicationErrorHandler = E(st);
    _onMicrotaskEmptySubscription;
    initialize() { this._onMicrotaskEmptySubscription || (this._onMicrotaskEmptySubscription = this.zone.onMicrotaskEmpty.subscribe({ next: () => { this.changeDetectionScheduler.runningTick || this.zone.run(() => { try {
            this.applicationRef.dirtyFlags |= 1, this.applicationRef._tick();
        }
        catch (n) {
            this.applicationErrorHandler(n);
        } }); } })); }
    ngOnDestroy() { this._onMicrotaskEmptySubscription?.unsubscribe(); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })(), qT = new C("", { factory: () => !1 });
function za({ ngZoneFactory: e, ignoreChangesOutsideZone: t, scheduleInRootZone: n }) { return e ??= () => new $(Me(U({}, Qa()), { scheduleInRootZone: n })), [{ provide: $, useFactory: e }, { provide: Le, multi: !0, useFactory: () => { let o = E(nk, { optional: !0 }); return () => o.initialize(); } }, { provide: Le, multi: !0, useFactory: () => { let o = E(rk); return () => { o.initialize(); }; } }, t === !0 ? { provide: wl, useValue: !0 } : [], { provide: Yi, useValue: n ?? EE }, { provide: st, useFactory: () => { let o = E($), r = E(be), i; return s => { o.runOutsideAngular(() => { r.destroyed && !i ? setTimeout(() => { throw s; }) : (i ??= r.get(Xe), i.handleError(s)); }); }; } }]; }
function ok(e) { let t = e?.ignoreChangesOutsideZone, n = e?.scheduleInRootZone, o = za({ ngZoneFactory: () => { let r = Qa(e); return r.scheduleInRootZone = n, r.shouldCoalesceEventChangeDetection && ee("NgZone_CoalesceEvent"), new $(r); }, ignoreChangesOutsideZone: t, scheduleInRootZone: n }); return Ue([{ provide: qT, useValue: !0 }, { provide: $n, useValue: !1 }, o]); }
function Qa(e) { return { enableLongStackTrace: !1, shouldCoalesceEventChangeDetection: e?.eventCoalescing ?? !1, shouldCoalesceRunChangeDetection: e?.runCoalescing ?? !1 }; }
var rk = (() => { class e {
    subscription = new td;
    initialized = !1;
    zone = E($);
    pendingTasks = E(gt);
    initialize() { if (this.initialized)
        return; this.initialized = !0; let n = null; !this.zone.isStable && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (n = this.pendingTasks.add()), this.zone.runOutsideAngular(() => { this.subscription.add(this.zone.onStable.subscribe(() => { $.assertNotInAngularZone(), queueMicrotask(() => { n !== null && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (this.pendingTasks.remove(n), n = null); }); })); }), this.subscription.add(this.zone.onUnstable.subscribe(() => { $.assertInAngularZone(), n ??= this.pendingTasks.add(); })); }
    ngOnDestroy() { this.subscription.unsubscribe(); }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
var Za = (() => { class e {
    applicationErrorHandler = E(st);
    appRef = E(Qe);
    taskService = E(gt);
    ngZone = E($);
    zonelessEnabled = E($n);
    tracing = E(Lo, { optional: !0 });
    disableScheduling = E(wl, { optional: !0 }) ?? !1;
    zoneIsDefined = typeof Zone < "u" && !!Zone.root.run;
    schedulerTickApplyArgs = [{ data: { __scheduler_tick__: !0 } }];
    subscriptions = new td;
    angularZoneId = this.zoneIsDefined ? this.ngZone._inner?.get(Fs) : null;
    scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (E(Yi, { optional: !0 }) ?? !1);
    cancelScheduledCallback = null;
    useMicrotaskScheduler = !1;
    runningTick = !1;
    pendingRenderTaskId = null;
    constructor() { this.subscriptions.add(this.appRef.afterTick.subscribe(() => { this.runningTick || this.cleanup(); })), this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => { this.runningTick || this.cleanup(); })), this.disableScheduling ||= !this.zonelessEnabled && (this.ngZone instanceof go || !this.zoneIsDefined); }
    notify(n) { if (!this.zonelessEnabled && n === 5)
        return; let o = !1; switch (n) {
        case 0: {
            this.appRef.dirtyFlags |= 2;
            break;
        }
        case 3:
        case 2:
        case 4:
        case 5:
        case 1: {
            this.appRef.dirtyFlags |= 4;
            break;
        }
        case 6: {
            this.appRef.dirtyFlags |= 2, o = !0;
            break;
        }
        case 12: {
            this.appRef.dirtyFlags |= 16, o = !0;
            break;
        }
        case 13: {
            this.appRef.dirtyFlags |= 2, o = !0;
            break;
        }
        case 11: {
            o = !0;
            break;
        }
        case 9:
        case 8:
        case 7:
        case 10:
        default: this.appRef.dirtyFlags |= 8;
    } if (this.appRef.tracingSnapshot = this.tracing?.snapshot(this.appRef.tracingSnapshot) ?? null, !this.shouldScheduleTick(o))
        return; let r = this.useMicrotaskScheduler ? ag : IE; this.pendingRenderTaskId = this.taskService.add(), this.scheduleInRootZone ? this.cancelScheduledCallback = Zone.root.run(() => r(() => this.tick())) : this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() => r(() => this.tick())); }
    shouldScheduleTick(n) { return !(this.disableScheduling && !n || this.appRef.destroyed || this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick || !this.zonelessEnabled && this.zoneIsDefined && Zone.current.get(Fs + this.angularZoneId)); }
    tick() { if (this.runningTick || this.appRef.destroyed)
        return; if (this.appRef.dirtyFlags === 0) {
        this.cleanup();
        return;
    } !this.zonelessEnabled && this.appRef.dirtyFlags & 7 && (this.appRef.dirtyFlags |= 1); let n = this.taskService.add(); try {
        this.ngZone.run(() => { this.runningTick = !0, this.appRef._tick(); }, void 0, this.schedulerTickApplyArgs);
    }
    catch (o) {
        this.taskService.remove(n), this.applicationErrorHandler(o);
    }
    finally {
        this.cleanup();
    } this.useMicrotaskScheduler = !0, ag(() => { this.useMicrotaskScheduler = !1, this.taskService.remove(n); }); }
    ngOnDestroy() { this.subscriptions.unsubscribe(), this.cleanup(); }
    cleanup() { if (this.runningTick = !1, this.cancelScheduledCallback?.(), this.cancelScheduledCallback = null, this.pendingRenderTaskId !== null) {
        let n = this.pendingRenderTaskId;
        this.pendingRenderTaskId = null, this.taskService.remove(n);
    } }
    static \u0275fac = function (o) { return new (o || e); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "root" });
} return e; })();
function ik() { return ee("NgZoneless"), Ue([{ provide: Ne, useExisting: Za }, { provide: $, useClass: go }, { provide: $n, useValue: !0 }, { provide: Yi, useValue: !1 }, []]); }
function sk() { return typeof $localize < "u" && $localize.locale || hi; }
var dp = new C("", { providedIn: "root", factory: () => E(dp, { optional: !0, skipSelf: !0 }) || sk() }), ak = new C("", { providedIn: "root", factory: () => vA }), ck = new C(""), lk = new C(""), GT = (function (e) { return e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Ignore = 2] = "Ignore", e; })(GT || {}), Xu = class {
    name;
    callback;
    constructor(t, n) { this.name = t, this.callback = n; }
};
function uk(e) { return e.map(t => t.nativeElement); }
var Wr = class {
    nativeNode;
    constructor(t) { this.nativeNode = t; }
    get parent() { let t = this.nativeNode.parentNode; return t ? new Tn(t) : null; }
    get injector() { return kN(this.nativeNode); }
    get componentInstance() { let t = this.nativeNode; return t && (Fh(t) || ON(t)); }
    get context() { return Fh(this.nativeNode) || AN(this.nativeNode); }
    get listeners() { return jN(this.nativeNode).filter(t => t.type === "dom"); }
    get references() { return LN(this.nativeNode); }
    get providerTokens() { return xN(this.nativeNode); }
}, Tn = class extends Wr {
    constructor(t) { super(t); }
    get nativeElement() { return this.nativeNode.nodeType == Node.ELEMENT_NODE ? this.nativeNode : null; }
    get name() { let t = Se(this.nativeNode), n = t ? t.lView : null; return n !== null ? n[y].data[t.nodeIndex].value : this.nativeNode.nodeName; }
    get properties() { let t = Se(this.nativeNode), n = t ? t.lView : null; if (n === null)
        return {}; let o = n[y].data, r = o[t.nodeIndex], i = {}; return dk(this.nativeElement, i), pk(i, r, n, o), i; }
    get attributes() { let t = {}, n = this.nativeElement; if (!n)
        return t; let o = Se(n), r = o ? o.lView : null; if (r === null)
        return {}; let i = r[y].data[o.nodeIndex].attrs, s = []; if (i) {
        let a = 0;
        for (; a < i.length;) {
            let c = i[a];
            if (typeof c != "string")
                break;
            let l = i[a + 1];
            t[c] = l, s.push(c.toLowerCase()), a += 2;
        }
    } for (let a of n.attributes)
        s.includes(a.name) || (t[a.name] = a.value); return t; }
    get styles() { return this.nativeElement?.style ?? {}; }
    get classes() { let t = {}, o = this.nativeElement.className; return (typeof o != "string" ? o.baseVal.split(" ") : o.split(" ")).forEach(i => t[i] = !0), t; }
    get childNodes() { let t = this.nativeNode.childNodes, n = []; for (let o = 0; o < t.length; o++) {
        let r = t[o];
        n.push(Io(r));
    } return n; }
    get children() { let t = this.nativeElement; if (!t)
        return []; let n = t.children, o = []; for (let r = 0; r < n.length; r++) {
        let i = n[r];
        o.push(Io(i));
    } return o; }
    query(t) { return this.queryAll(t)[0] || null; }
    queryAll(t) { let n = []; return xg(this, t, n, !0), n; }
    queryAllNodes(t) { let n = []; return xg(this, t, n, !1), n; }
    triggerEventHandler(t, n) { let o = this.nativeNode, r = []; this.listeners.forEach(i => { if (i.name === t) {
        let s = i.callback;
        s.call(o, n), r.push(s);
    } }), typeof o.eventListeners == "function" && o.eventListeners(t).forEach(i => { if (i.toString().indexOf("__ngUnwrap__") !== -1) {
        let s = i("__ngUnwrap__");
        return r.indexOf(s) === -1 && s.call(o, n);
    } }); }
};
function dk(e, t) { if (e) {
    let n = Object.getPrototypeOf(e), o = Node.prototype;
    for (; n !== null && n !== o;) {
        let r = Object.getOwnPropertyDescriptors(n);
        for (let i in r)
            if (!i.startsWith("__") && !i.startsWith("on")) {
                let s = e[i];
                fk(s) && (t[i] = s);
            }
        n = Object.getPrototypeOf(n);
    }
} }
function fk(e) { return typeof e == "string" || typeof e == "boolean" || typeof e == "number" || e === null; }
function xg(e, t, n, o) { let r = Se(e.nativeNode), i = r ? r.lView : null; if (i !== null) {
    let s = i[y].data[r.nodeIndex];
    pn(s, i, t, n, o, e.nativeNode);
}
else
    fp(e.nativeNode, t, n, o); }
function pn(e, t, n, o, r, i) { let s = lh(e, t); if (e.type & 11) {
    if (Jl(s, n, o, r, i), we(e)) {
        let c = ge(e.index, t);
        c && c[y].firstChild && pn(c[y].firstChild, c, n, o, r, i);
    }
    else
        e.child && pn(e.child, t, n, o, r, i), s && fp(s, n, o, r);
    let a = t[e.index];
    Y(a) && Pg(a, n, o, r, i);
}
else if (e.type & 4) {
    let a = t[e.index];
    Jl(a[Ge], n, o, r, i), Pg(a, n, o, r, i);
}
else if (e.type & 16) {
    let a = t[J], l = a[se].projection[e.projection];
    if (Array.isArray(l))
        for (let u of l)
            Jl(u, n, o, r, i);
    else if (l) {
        let u = a[G], d = u[y].data[l.index];
        pn(d, u, n, o, r, i);
    }
}
else
    e.child && pn(e.child, t, n, o, r, i); if (i !== s) {
    let a = e.flags & 2 ? e.projectionNext : e.next;
    a && pn(a, t, n, o, r, i);
} }
function Pg(e, t, n, o, r) { for (let i = Z; i < e.length; i++) {
    let s = e[i], a = s[y].firstChild;
    a && pn(a, s, t, n, o, r);
} }
function Jl(e, t, n, o, r) { if (r !== e) {
    let i = Io(e);
    if (!i)
        return;
    (o && i instanceof Tn && t(i) && n.indexOf(i) === -1 || !o && t(i) && n.indexOf(i) === -1) && n.push(i);
} }
function fp(e, t, n, o) { let r = e.childNodes, i = r.length; for (let s = 0; s < i; s++) {
    let a = r[s], c = Io(a);
    c && ((o && c instanceof Tn && t(c) && n.indexOf(c) === -1 || !o && t(c) && n.indexOf(c) === -1) && n.push(c), fp(a, t, n, o));
} }
function pk(e, t, n, o) { let r = t.propertyBindings; if (r !== null)
    for (let i = 0; i < r.length; i++) {
        let s = r[i], c = o[s].split(Qw), l = c[0];
        if (c.length > 1) {
            let u = c[1];
            for (let d = 1; d < c.length - 1; d++)
                u += b(n[s + d - 1]) + c[d + 1];
            e[l] = u;
        }
        else
            e[l] = n[s];
    } }
var Xl = "__ng_debug__";
function Io(e) { return e instanceof Node ? (e.hasOwnProperty(Xl) || (e[Xl] = e.nodeType == Node.ELEMENT_NODE ? new Tn(e) : new Wr(e)), e[Xl]) : null; }
var yi = class {
    destroyed = !1;
    listeners = null;
    errorHandler = E(Xe, { optional: !0 });
    destroyRef = E(Fe);
    constructor() { this.destroyRef.onDestroy(() => { this.destroyed = !0, this.listeners = null; }); }
    subscribe(t) { if (this.destroyed)
        throw new T(953, !1); return (this.listeners ??= []).push(t), { unsubscribe: () => { let n = this.listeners?.indexOf(t); n !== void 0 && n !== -1 && this.listeners?.splice(n, 1); } }; }
    emit(t) { if (this.destroyed) {
        console.warn(An(953, !1));
        return;
    } if (this.listeners === null)
        return; let n = A(null); try {
        for (let o of this.listeners)
            try {
                o(t);
            }
            catch (r) {
                this.errorHandler?.handleError(r);
            }
    }
    finally {
        A(n);
    } }
};
function hk(e) { return e.destroyRef; }
function Ze(e) { return qp(e); }
function _n(e, t) { return Mi(e, t?.equal); }
var pp = class {
    [re];
    constructor(t) { this[re] = t; }
    destroy() { this[re].destroy(); }
};
function QT(e, t) { let n = t?.injector ?? E(ie), o = t?.manualCleanup !== !0 ? n.get(Fe) : null, r, i = n.get(cn, null, { optional: !0 }), s = n.get(Ne); return i !== null ? (r = yk(i.view, s, e), o instanceof zo && o._lView === i.view && (o = null)) : r = vk(e, n.get(gr), s), r.injector = n, o !== null && (r.onDestroyFn = o.onDestroy(() => r.destroy())), new pp(r); }
var ZT = Me(U({}, Gp), { cleanupFns: void 0, zone: null, onDestroyFn: ln, run() { let e = Hn(!1); try {
        Wp(this);
    }
    finally {
        Hn(e);
    } }, cleanup() { if (!this.cleanupFns?.length)
        return; let e = A(null); try {
        for (; this.cleanupFns.length;)
            this.cleanupFns.pop()();
    }
    finally {
        this.cleanupFns = [], A(e);
    } } }), gk = Me(U({}, ZT), { consumerMarkedDirty() { this.scheduler.schedule(this), this.notifier.notify(12); }, destroy() { Ot(this), this.onDestroyFn(), this.cleanup(), this.scheduler.remove(this); } }), mk = Me(U({}, ZT), { consumerMarkedDirty() { this.view[M] |= 8192, Ft(this.view), this.notifier.notify(13); }, destroy() { Ot(this), this.onDestroyFn(), this.cleanup(), this.view[pt]?.delete(this); } });
function yk(e, t, n) { let o = Object.create(mk); return o.view = e, o.zone = typeof Zone < "u" ? Zone.current : null, o.notifier = t, o.fn = YT(o, n), e[pt] ??= new Set, e[pt].add(o), o.consumerMarkedDirty(o), o; }
function vk(e, t, n) { let o = Object.create(gk); return o.fn = YT(o, e), o.scheduler = t, o.notifier = n, o.zone = typeof Zone < "u" ? Zone.current : null, o.scheduler.add(o), o.notifier.notify(12), o; }
function YT(e, t) { return () => { t(n => (e.cleanupFns ??= []).push(n)); }; }
var Ek = e => e;
function hp(e, t) { if (typeof e == "function") {
    let n = Ec(e, Ek, t?.equal);
    return WT(n);
}
else {
    let n = Ec(e.source, e.computation, e.equal);
    return WT(n);
} }
function WT(e) { let t = e[re], n = e; return n.set = o => $p(t, o), n.update = o => Up(t, o), n.asReadonly = Bn.bind(e), n; }
var KT = !0;
function Ik(e) { let t = e.request, n = e.params ?? t ?? (() => null); return new Ya(n, Tk(e), e.defaultValue, e.equal ? Dk(e.equal) : void 0, e.injector ?? E(ie), KT); }
var gp = class {
    value;
    constructor(t) { this.value = t, this.value.set = this.set.bind(this), this.value.update = this.update.bind(this), this.value.asReadonly = Bn; }
    isError = _n(() => this.status() === "error");
    update(t) { this.set(t(Ze(this.value))); }
    isLoading = _n(() => this.status() === "loading" || this.status() === "reloading");
    isValueDefined = _n(() => this.isError() ? !1 : this.value() !== void 0);
    hasValue() { return this.isValueDefined(); }
    asReadonly() { return this; }
}, Ya = class extends gp {
    loaderFn;
    equal;
    pendingTasks;
    state;
    extRequest;
    effectRef;
    pendingController;
    resolvePendingTask = void 0;
    destroyed = !1;
    unregisterOnDestroy;
    constructor(t, n, o, r, i, s = KT) { super(_n(() => { let a = this.state().stream?.(); if (!a || this.state().status === "loading" && this.error())
        return o; if (!mp(a)) {
        if (s)
            throw new yp(this.error());
        return o;
    } return a.value; }, { equal: r })), this.loaderFn = n, this.equal = r, this.extRequest = hp({ source: t, computation: a => ({ request: a, reload: 0 }) }), this.state = hp({ source: this.extRequest, computation: (a, c) => { let l = a.request === void 0 ? "idle" : "loading"; return c ? { extRequest: a, status: l, previousStatus: zT(c.value), stream: c.value.extRequest.request === a.request ? c.value.stream : void 0 } : { extRequest: a, status: l, previousStatus: "idle", stream: void 0 }; } }), this.effectRef = QT(this.loadEffect.bind(this), { injector: i, manualCleanup: !0 }), this.pendingTasks = i.get(hr), this.unregisterOnDestroy = i.get(Fe).onDestroy(() => this.destroy()); }
    status = _n(() => zT(this.state()));
    error = _n(() => { let t = this.state().stream?.(); return t && !mp(t) ? t.error : void 0; });
    set(t) { if (this.destroyed)
        return; let n = Ze(this.error), o = Ze(this.state); if (!n) {
        let r = Ze(this.value);
        if (o.status === "local" && (this.equal ? this.equal(r, t) : r === t))
            return;
    } this.state.set({ extRequest: o.extRequest, status: "local", previousStatus: "local", stream: Vt({ value: t }) }), this.abortInProgressLoad(); }
    reload() { let { status: t } = Ze(this.state); return t === "idle" || t === "loading" ? !1 : (this.extRequest.update(({ request: n, reload: o }) => ({ request: n, reload: o + 1 })), !0); }
    destroy() { this.destroyed = !0, this.unregisterOnDestroy(), this.effectRef.destroy(), this.abortInProgressLoad(), this.state.set({ extRequest: { request: void 0, reload: 0 }, status: "idle", previousStatus: "idle", stream: void 0 }); }
    loadEffect() { return At(this, null, function* () { let t = this.extRequest(), { status: n, previousStatus: o } = Ze(this.state); if (t.request === void 0)
        return; if (n !== "loading")
        return; this.abortInProgressLoad(); let r = this.resolvePendingTask = this.pendingTasks.add(), { signal: i } = this.pendingController = new AbortController; try {
        let s = yield Ze(() => this.loaderFn({ params: t.request, request: t.request, abortSignal: i, previous: { status: o } }));
        if (i.aborted || Ze(this.extRequest) !== t)
            return;
        this.state.set({ extRequest: t, status: "resolved", previousStatus: "resolved", stream: s });
    }
    catch (s) {
        if (i.aborted || Ze(this.extRequest) !== t)
            return;
        this.state.set({ extRequest: t, status: "resolved", previousStatus: "error", stream: Vt({ error: Ep(s) }) });
    }
    finally {
        r?.(), r = void 0;
    } }); }
    abortInProgressLoad() { Ze(() => this.pendingController?.abort()), this.pendingController = void 0, this.resolvePendingTask?.(), this.resolvePendingTask = void 0; }
};
function Dk(e) { return (t, n) => t === void 0 || n === void 0 ? t === n : e(t, n); }
function Tk(e) { return Ck(e) ? e.stream : t => At(null, null, function* () { try {
    return Vt({ value: yield e.loader(t) });
}
catch (n) {
    return Vt({ error: Ep(n) });
} }); }
function Ck(e) { return !!e.stream; }
function zT(e) { switch (e.status) {
    case "loading": return e.extRequest.reload === 0 ? "loading" : "reloading";
    case "resolved": return mp(e.stream()) ? "resolved" : "error";
    default: return e.status;
} }
function mp(e) { return e.error === void 0; }
function Ep(e) { return e instanceof Error ? e : new vp(e); }
var yp = class extends Error {
    constructor(t) { super(t.message, { cause: t }); }
}, vp = class extends Error {
    constructor(t) { super(String(t), { cause: t }); }
};
var Mp = { JSACTION: "__jsaction", OWNER: "__owner" }, tC = {};
function Mk(e) { return e[Mp.JSACTION]; }
function JT(e, t) { e[Mp.JSACTION] = t; }
function Nk(e) { return tC[e]; }
function wk(e, t) { tC[e] = t; }
var N = { AUXCLICK: "auxclick", CHANGE: "change", CLICK: "click", CLICKMOD: "clickmod", CLICKONLY: "clickonly", DBLCLICK: "dblclick", FOCUS: "focus", FOCUSIN: "focusin", BLUR: "blur", FOCUSOUT: "focusout", SUBMIT: "submit", KEYDOWN: "keydown", KEYPRESS: "keypress", KEYUP: "keyup", MOUSEUP: "mouseup", MOUSEDOWN: "mousedown", MOUSEOVER: "mouseover", MOUSEOUT: "mouseout", MOUSEENTER: "mouseenter", MOUSELEAVE: "mouseleave", MOUSEMOVE: "mousemove", POINTERUP: "pointerup", POINTERDOWN: "pointerdown", POINTEROVER: "pointerover", POINTEROUT: "pointerout", POINTERENTER: "pointerenter", POINTERLEAVE: "pointerleave", POINTERMOVE: "pointermove", POINTERCANCEL: "pointercancel", GOTPOINTERCAPTURE: "gotpointercapture", LOSTPOINTERCAPTURE: "lostpointercapture", ERROR: "error", LOAD: "load", UNLOAD: "unload", TOUCHSTART: "touchstart", TOUCHEND: "touchend", TOUCHMOVE: "touchmove", INPUT: "input", SCROLL: "scroll", TOGGLE: "toggle", CUSTOM: "_custom" }, _k = [N.MOUSEENTER, N.MOUSELEAVE, "pointerenter", "pointerleave"], Sk = [N.CLICK, N.DBLCLICK, N.FOCUSIN, N.FOCUSOUT, N.KEYDOWN, N.KEYUP, N.KEYPRESS, N.MOUSEOVER, N.MOUSEOUT, N.SUBMIT, N.TOUCHSTART, N.TOUCHEND, N.TOUCHMOVE, "touchcancel", "auxclick", "change", "compositionstart", "compositionupdate", "compositionend", "beforeinput", "input", "select", "copy", "cut", "paste", "mousedown", "mouseup", "wheel", "contextmenu", "dragover", "dragenter", "dragleave", "drop", "dragstart", "dragend", "pointerdown", "pointermove", "pointerup", "pointercancel", "pointerover", "pointerout", "gotpointercapture", "lostpointercapture", "ended", "loadedmetadata", "pagehide", "pageshow", "visibilitychange", "beforematch"], nC = [N.FOCUS, N.BLUR, N.ERROR, N.LOAD, N.TOGGLE], nc = e => nC.indexOf(e) >= 0, bk = Sk.concat(nC), oC = e => bk.indexOf(e) >= 0;
function Rk(e) { return e === N.MOUSEENTER ? N.MOUSEOVER : e === N.MOUSELEAVE ? N.MOUSEOUT : e === N.POINTERENTER ? N.POINTEROVER : e === N.POINTERLEAVE ? N.POINTEROUT : e; }
function Ak(e, t, n, o) { let r = !1; nc(t) && (r = !0); let i = typeof o == "boolean" ? { capture: r, passive: o } : r; return e.addEventListener(t, n, i), { eventType: t, handler: n, capture: r, passive: o }; }
function Ok(e, t) { if (e.removeEventListener) {
    let n = typeof t.passive == "boolean" ? { capture: t.capture } : t.capture;
    e.removeEventListener(t.eventType, t.handler, n);
}
else
    e.detachEvent && e.detachEvent(`on${t.eventType}`, t.handler); }
function kk(e) { e.preventDefault ? e.preventDefault() : e.returnValue = !1; }
var XT = typeof navigator < "u" && /Macintosh/.test(navigator.userAgent);
function xk(e) { return e.which === 2 || e.which == null && e.button === 4; }
function Pk(e) { return XT && e.metaKey || !XT && e.ctrlKey || xk(e) || e.shiftKey; }
function Lk(e, t, n) { let o = e.relatedTarget; return (e.type === N.MOUSEOVER && t === N.MOUSEENTER || e.type === N.MOUSEOUT && t === N.MOUSELEAVE || e.type === N.POINTEROVER && t === N.POINTERENTER || e.type === N.POINTEROUT && t === N.POINTERLEAVE) && (!o || o !== n && !n.contains(o)); }
function Fk(e, t) { let n = {}; for (let o in e) {
    if (o === "srcElement" || o === "target")
        continue;
    let r = o, i = e[r];
    typeof i != "function" && (n[r] = i);
} return e.type === N.MOUSEOVER ? n.type = N.MOUSEENTER : e.type === N.MOUSEOUT ? n.type = N.MOUSELEAVE : e.type === N.POINTEROVER ? n.type = N.POINTERENTER : n.type = N.POINTERLEAVE, n.target = n.srcElement = t, n.bubbles = !1, n._originalEvent = e, n; }
var jk = typeof navigator < "u" && /iPhone|iPad|iPod/.test(navigator.userAgent), ec = class {
    element;
    handlerInfos = [];
    constructor(t) { this.element = t; }
    addEventListener(t, n, o) { jk && (this.element.style.cursor = "pointer"), this.handlerInfos.push(Ak(this.element, t, n(this.element), o)); }
    cleanUp() { for (let t = 0; t < this.handlerInfos.length; t++)
        Ok(this.element, this.handlerInfos[t]); this.handlerInfos = []; }
}, Vk = { NAMESPACE_ACTION_SEPARATOR: ".", EVENT_ACTION_SEPARATOR: ":" };
function zt(e) { return e.eventType; }
function Np(e, t) { e.eventType = t; }
function Ja(e) { return e.event; }
function rC(e, t) { e.event = t; }
function iC(e) { return e.targetElement; }
function sC(e, t) { e.targetElement = t; }
function aC(e) { return e.eic; }
function Hk(e, t) { e.eic = t; }
function Bk(e) { return e.timeStamp; }
function $k(e, t) { e.timeStamp = t; }
function Xa(e) { return e.eia; }
function cC(e, t, n) { e.eia = [t, n]; }
function Ip(e) { e.eia = void 0; }
function Ka(e) { return e[1]; }
function Uk(e) { return e.eirp; }
function lC(e, t) { e.eirp = t; }
function uC(e) { return e.eir; }
function dC(e, t) { e.eir = t; }
function fC(e) { return { eventType: e.eventType, event: e.event, targetElement: e.targetElement, eic: e.eic, eia: e.eia, timeStamp: e.timeStamp, eirp: e.eirp, eiack: e.eiack, eir: e.eir }; }
function qk(e, t, n, o, r, i, s, a) { return { eventType: e, event: t, targetElement: n, eic: o, timeStamp: r, eia: i, eirp: s, eiack: a }; }
var Dp = class e {
    eventInfo;
    constructor(t) { this.eventInfo = t; }
    getEventType() { return zt(this.eventInfo); }
    setEventType(t) { Np(this.eventInfo, t); }
    getEvent() { return Ja(this.eventInfo); }
    setEvent(t) { rC(this.eventInfo, t); }
    getTargetElement() { return iC(this.eventInfo); }
    setTargetElement(t) { sC(this.eventInfo, t); }
    getContainer() { return aC(this.eventInfo); }
    setContainer(t) { Hk(this.eventInfo, t); }
    getTimestamp() { return Bk(this.eventInfo); }
    setTimestamp(t) { $k(this.eventInfo, t); }
    getAction() { let t = Xa(this.eventInfo); if (t)
        return { name: t[0], element: t[1] }; }
    setAction(t) { if (!t) {
        Ip(this.eventInfo);
        return;
    } cC(this.eventInfo, t.name, t.element); }
    getIsReplay() { return Uk(this.eventInfo); }
    setIsReplay(t) { lC(this.eventInfo, t); }
    getResolved() { return uC(this.eventInfo); }
    setResolved(t) { dC(this.eventInfo, t); }
    clone() { return new e(fC(this.eventInfo)); }
}, Gk = {}, Wk = /\s*;\s*/, zk = N.CLICK, Tp = class {
    a11yClickSupport = !1;
    clickModSupport = !0;
    syntheticMouseEventSupport;
    updateEventInfoForA11yClick = void 0;
    preventDefaultForA11yClick = void 0;
    populateClickOnlyAction = void 0;
    constructor({ syntheticMouseEventSupport: t = !1, clickModSupport: n = !0 } = {}) { this.syntheticMouseEventSupport = t, this.clickModSupport = n; }
    resolveEventType(t) { this.clickModSupport && zt(t) === N.CLICK && Pk(Ja(t)) ? Np(t, N.CLICKMOD) : this.a11yClickSupport && this.updateEventInfoForA11yClick(t); }
    resolveAction(t) { uC(t) || (this.populateAction(t, iC(t)), dC(t, !0)); }
    resolveParentAction(t) { let n = Xa(t), o = n && Ka(n); Ip(t); let r = o && this.getParentNode(o); r && this.populateAction(t, r); }
    populateAction(t, n) { let o = n; for (; o && o !== aC(t) && (o.nodeType === Node.ELEMENT_NODE && this.populateActionOnElement(o, t), !Xa(t));)
        o = this.getParentNode(o); let r = Xa(t); if (r && (this.a11yClickSupport && this.preventDefaultForA11yClick(t), this.syntheticMouseEventSupport && (zt(t) === N.MOUSEENTER || zt(t) === N.MOUSELEAVE || zt(t) === N.POINTERENTER || zt(t) === N.POINTERLEAVE)))
        if (Lk(Ja(t), zt(t), Ka(r))) {
            let i = Fk(Ja(t), Ka(r));
            rC(t, i), sC(t, Ka(r));
        }
        else
            Ip(t); }
    getParentNode(t) { let n = t[Mp.OWNER]; if (n)
        return n; let o = t.parentNode; return o?.nodeName === "#document-fragment" ? o?.host ?? null : o; }
    populateActionOnElement(t, n) { let o = this.parseActions(t), r = o[zt(n)]; r !== void 0 && cC(n, r, t), this.a11yClickSupport && this.populateClickOnlyAction(t, n, o); }
    parseActions(t) { let n = Mk(t); if (!n) {
        let o = t.getAttribute(Un.JSACTION);
        if (!o)
            n = Gk, JT(t, n);
        else {
            if (n = Nk(o), !n) {
                n = {};
                let r = o.split(Wk);
                for (let i = 0; i < r.length; i++) {
                    let s = r[i];
                    if (!s)
                        continue;
                    let a = s.indexOf(Vk.EVENT_ACTION_SEPARATOR), c = a !== -1, l = c ? s.substr(0, a).trim() : zk, u = c ? s.substr(a + 1).trim() : s;
                    n[l] = u;
                }
                wk(o, n);
            }
            JT(t, n);
        }
    } return n; }
    addA11yClickSupport(t, n, o) { this.a11yClickSupport = !0, this.updateEventInfoForA11yClick = t, this.preventDefaultForA11yClick = n, this.populateClickOnlyAction = o; }
}, pC = (function (e) { return e[e.I_AM_THE_JSACTION_FRAMEWORK = 0] = "I_AM_THE_JSACTION_FRAMEWORK", e; })(pC || {}), Cp = class {
    dispatchDelegate;
    actionResolver;
    eventReplayer;
    eventReplayScheduled = !1;
    replayEventInfoWrappers = [];
    constructor(t, { actionResolver: n, eventReplayer: o } = {}) { this.dispatchDelegate = t, this.actionResolver = n, this.eventReplayer = o; }
    dispatch(t) { let n = new Dp(t); this.actionResolver?.resolveEventType(t), this.actionResolver?.resolveAction(t); let o = n.getAction(); if (o && Qk(o.element, n) && kk(n.getEvent()), this.eventReplayer && n.getIsReplay()) {
        this.scheduleEventInfoWrapperReplay(n);
        return;
    } this.dispatchDelegate(n); }
    scheduleEventInfoWrapperReplay(t) { this.replayEventInfoWrappers.push(t), !this.eventReplayScheduled && (this.eventReplayScheduled = !0, Promise.resolve().then(() => { this.eventReplayScheduled = !1, this.eventReplayer(this.replayEventInfoWrappers); })); }
};
function Qk(e, t) { return e.tagName === "A" && (t.getEventType() === N.CLICK || t.getEventType() === N.CLICKMOD); }
var hC = Symbol.for("propagationStopped"), wp = { REPLAY: 101 };
var Zk = "`preventDefault` called during event replay.";
var Yk = "`composedPath` called during event replay.", tc = class {
    dispatchDelegate;
    clickModSupport;
    actionResolver;
    dispatcher;
    constructor(t, n = !0) { this.dispatchDelegate = t, this.clickModSupport = n, this.actionResolver = new Tp({ clickModSupport: n }), this.dispatcher = new Cp(o => { this.dispatchToDelegate(o); }, { actionResolver: this.actionResolver }); }
    dispatch(t) { this.dispatcher.dispatch(t); }
    dispatchToDelegate(t) { for (t.getIsReplay() && Xk(t), Kk(t); t.getAction();) {
        if (ex(t), nc(t.getEventType()) && t.getAction().element !== t.getTargetElement() || (this.dispatchDelegate(t.getEvent(), t.getAction().name), Jk(t)))
            return;
        this.actionResolver.resolveParentAction(t.eventInfo);
    } }
};
function Kk(e) { let t = e.getEvent(), n = e.getEvent().stopPropagation.bind(t), o = () => { t[hC] = !0, n(); }; Sn(t, "stopPropagation", o), Sn(t, "stopImmediatePropagation", o); }
function Jk(e) { return !!e.getEvent()[hC]; }
function Xk(e) { let t = e.getEvent(), n = e.getTargetElement(), o = t.preventDefault.bind(t); Sn(t, "target", n), Sn(t, "eventPhase", wp.REPLAY), Sn(t, "preventDefault", () => { throw o(), new Error(Zk + ""); }), Sn(t, "composedPath", () => { throw new Error(Yk + ""); }); }
function ex(e) { let t = e.getEvent(), n = e.getAction()?.element; n && Sn(t, "currentTarget", n, { configurable: !0 }); }
function Sn(e, t, n, { configurable: o = !1 } = {}) { Object.defineProperty(e, t, { value: n, configurable: o }); }
function gC(e, t) { e.ecrd(n => { t.dispatch(n); }, pC.I_AM_THE_JSACTION_FRAMEWORK); }
function tx(e) { return e?.q ?? []; }
function nx(e) { e && (eC(e.c, e.et, e.h), eC(e.c, e.etc, e.h, !0)); }
function eC(e, t, n, o) { for (let r = 0; r < t.length; r++)
    e.removeEventListener(t[r], n, o); }
var ox = !1, mC = (() => { class e {
    static MOUSE_SPECIAL_SUPPORT = ox;
    containerManager;
    eventHandlers = {};
    browserEventTypeToExtraEventTypes = {};
    dispatcher = null;
    queuedEventInfos = [];
    constructor(n) { this.containerManager = n; }
    handleEvent(n, o, r) { let i = qk(n, o, o.target, r, Date.now()); this.handleEventInfo(i); }
    handleEventInfo(n) { if (!this.dispatcher) {
        lC(n, !0), this.queuedEventInfos?.push(n);
        return;
    } this.dispatcher(n); }
    addEvent(n, o, r) { if (n in this.eventHandlers || !this.containerManager || !e.MOUSE_SPECIAL_SUPPORT && _k.indexOf(n) >= 0)
        return; let i = (a, c, l) => { this.handleEvent(a, c, l); }; this.eventHandlers[n] = i; let s = Rk(o || n); if (s !== n) {
        let a = this.browserEventTypeToExtraEventTypes[s] || [];
        a.push(n), this.browserEventTypeToExtraEventTypes[s] = a;
    } this.containerManager.addEventListener(s, a => c => { i(n, c, a); }, r); }
    replayEarlyEvents(n = window._ejsa) { n && (this.replayEarlyEventInfos(n.q), nx(n), delete window._ejsa); }
    replayEarlyEventInfos(n) { for (let o = 0; o < n.length; o++) {
        let r = n[o], i = this.getEventTypesForBrowserEventType(r.eventType);
        for (let s = 0; s < i.length; s++) {
            let a = fC(r);
            Np(a, i[s]), this.handleEventInfo(a);
        }
    } }
    getEventTypesForBrowserEventType(n) { let o = []; return this.eventHandlers[n] && o.push(n), this.browserEventTypeToExtraEventTypes[n] && o.push(...this.browserEventTypeToExtraEventTypes[n]), o; }
    handler(n) { return this.eventHandlers[n]; }
    cleanUp() { this.containerManager?.cleanUp(), this.containerManager = null, this.eventHandlers = {}, this.browserEventTypeToExtraEventTypes = {}, this.dispatcher = null, this.queuedEventInfos = []; }
    registerDispatcher(n, o) { this.ecrd(n, o); }
    ecrd(n, o) { if (this.dispatcher = n, this.queuedEventInfos?.length) {
        for (let r = 0; r < this.queuedEventInfos.length; r++)
            this.handleEventInfo(this.queuedEventInfos[r]);
        this.queuedEventInfos = null;
    } }
} return e; })();
function yC(e, t = window) { return tx(t._ejsas?.[e]); }
function _p(e, t = window) { t._ejsas && (t._ejsas[e] = void 0); }
import "rxjs";
import "@angular/core/primitives/signals";
import "@angular/core/primitives/di";
import "rxjs/operators";
typeof globalThis.ngServerMode > "u" && (globalThis.ngServerMode = typeof window > "u");
var uc = Symbol("InputSignalNode#UNSET"), FC = Me(U({}, vc), { transformFn: void 0, applyValueToInputSignal(e, t) { yc(e, t); } }), BL = Symbol();
function jC(e, t) { let n = Object.create(FC); n.value = e, n.transformFn = t?.transform; function o() { if (Di(n), n.value === uc) {
    let r = null;
    throw new T(-950, r);
} return n.value; } return o[re] = n, o; }
var Vo = (function (e) { return e[e.Directive = 0] = "Directive", e[e.Component = 1] = "Component", e[e.Injectable = 2] = "Injectable", e[e.Pipe = 3] = "Pipe", e[e.NgModule = 4] = "NgModule", e; })(Vo || {});
var vC = class {
    attributeName;
    constructor(t) { this.attributeName = t; }
    __NG_ELEMENT_ID__ = () => zs(this.attributeName);
    toString() { return `HostAttributeToken ${this.attributeName}`; }
}, rx = new C("");
rx.__NG_ELEMENT_ID__ = e => { let t = _(); if (t === null)
    throw new T(204, !1); if (t.type & 2)
    return t.value; if (e & 8)
    return null; throw new T(204, !1); };
function $L(e) { return new yi; }
function EC(e, t) { return jC(e, t); }
function ix(e) { return jC(uc, e); }
var UL = (EC.required = ix, EC);
function IC(e, t) { return nf(t); }
function sx(e, t) { return of(t); }
var qL = (IC.required = sx, IC);
function GL(e, t) { return rf(t); }
function DC(e, t) { return nf(t); }
function ax(e, t) { return of(t); }
var WL = (DC.required = ax, DC);
function zL(e, t) { return rf(t); }
function VC(e, t) { let n = Object.create(FC), o = new yi; n.value = e; function r() { return Di(n), TC(n.value), n.value; } return r[re] = n, r.asReadonly = Bn.bind(r), r.set = i => { n.equal(n.value, i) || (yc(n, i), o.emit(i)); }, r.update = i => { TC(n.value), r.set(i(n.value)); }, r.subscribe = o.subscribe.bind(o), r.destroyRef = o.destroyRef, r; }
function TC(e) { if (e === uc)
    throw new T(952, !1); }
function CC(e, t) { return VC(e, t); }
function cx(e) { return VC(uc, e); }
var QL = (CC.required = cx, CC), HC = !0, Bo = class {
}, ZL = Tt("ContentChildren", (e, t = {}) => U({ selector: e, first: !1, isViewQuery: !1, descendants: !1, emitDistinctChangesOnly: HC }, t), Bo), YL = Tt("ContentChild", (e, t = {}) => U({ selector: e, first: !0, isViewQuery: !1, descendants: !0 }, t), Bo), KL = Tt("ViewChildren", (e, t = {}) => U({ selector: e, first: !1, isViewQuery: !0, descendants: !0, emitDistinctChangesOnly: HC }, t), Bo), JL = Tt("ViewChild", (e, t) => U({ selector: e, first: !0, isViewQuery: !0, descendants: !0 }, t), Bo), Rp = class {
    full;
    major;
    minor;
    patch;
    constructor(t) { this.full = t; let n = t.split("."); this.major = n[0], this.minor = n[1], this.patch = n.slice(2).join("."); }
}, XL = new Rp("20.3.0");
function lx(e, t, n) { let o = new ho(n); return Promise.resolve(o); }
function MC(e) { for (let t = e.length - 1; t >= 0; t--)
    if (e[t] !== void 0)
        return e[t]; }
var ic = new C(""), ux = new C("");
function vi(e) { return !e.moduleRef; }
function BC(e) { let t = vi(e) ? e.r3Injector : e.moduleRef.injector, n = t.get($); return n.run(() => { vi(e) ? e.r3Injector.resolveInjectorInitializers() : e.moduleRef.resolveInjectorInitializers(); let o = t.get(st), r; if (n.runOutsideAngular(() => { r = n.onError.subscribe({ next: o }); }), vi(e)) {
    let i = () => t.destroy(), s = e.platformInjector.get(ic);
    s.add(i), t.onDestroy(() => { r.unsubscribe(), s.delete(i); });
}
else {
    let i = () => e.moduleRef.destroy(), s = e.platformInjector.get(ic);
    s.add(i), e.moduleRef.onDestroy(() => { Tr(e.allPlatformModules, e.moduleRef), r.unsubscribe(), s.delete(i); });
} return fx(o, n, () => { let i = t.get(gt), s = i.add(), a = t.get(Cf); return a.runInitializers(), a.donePromise.then(() => { let c = t.get(dp, hi); if (FI(c || hi), !t.get(ux, !0))
    return vi(e) ? t.get(Qe) : (e.allPlatformModules.push(e.moduleRef), e.moduleRef); if (vi(e)) {
    let u = t.get(Qe);
    return e.rootComponent !== void 0 && u.bootstrap(e.rootComponent), u;
}
else
    return $C?.(e.moduleRef, e.allPlatformModules), e.moduleRef; }).finally(() => void i.remove(s)); }); }); }
var $C;
function NC() { $C = dx; }
function dx(e, t) { let n = e.injector.get(Qe); if (e._bootstrapComponents.length > 0)
    e._bootstrapComponents.forEach(o => n.bootstrap(o));
else if (e.instance.ngDoBootstrap)
    e.instance.ngDoBootstrap(n);
else
    throw new T(-403, !1); t.push(e); }
function fx(e, t, n) { try {
    let o = n();
    return Df(o) ? o.catch(r => { throw t.runOutsideAngular(() => e(r)), r; }) : o;
}
catch (o) {
    throw t.runOutsideAngular(() => e(o)), o;
} }
var UC = (() => { class e {
    _injector;
    _modules = [];
    _destroyListeners = [];
    _destroyed = !1;
    constructor(n) { this._injector = n; }
    bootstrapModuleFactory(n, o) { let r = o?.scheduleInRootZone, i = () => TE(o?.ngZone, Me(U({}, Qa({ eventCoalescing: o?.ngZoneEventCoalescing, runCoalescing: o?.ngZoneRunCoalescing })), { scheduleInRootZone: r })), s = o?.ignoreChangesOutsideZone, a = [za({ ngZoneFactory: i, ignoreChangesOutsideZone: s }), { provide: Ne, useExisting: Za }, Cl], c = nE(n.moduleType, this.injector, a); return NC(), BC({ moduleRef: c, allPlatformModules: this._modules, platformInjector: this.injector }); }
    bootstrapModule(n, o = []) { let r = Nf({}, o); return NC(), lx(this.injector, r, n).then(i => this.bootstrapModuleFactory(i, r)); }
    onDestroy(n) { this._destroyListeners.push(n); }
    get injector() { return this._injector; }
    destroy() { if (this._destroyed)
        throw new T(404, !1); this._modules.slice().forEach(o => o.destroy()), this._destroyListeners.forEach(o => o()); let n = this._injector.get(ic, null); n && (n.forEach(o => o()), n.clear()), this._destroyed = !0; }
    get destroyed() { return this._destroyed; }
    static \u0275fac = function (o) { return new (o || e)(de(ie)); };
    static \u0275prov = F({ token: e, factory: e.\u0275fac, providedIn: "platform" });
} return e; })(), Ho = null;
function px(e) { if (dc())
    throw new T(400, !1); Mf(), Ho = typeof ngServerMode > "u" || !ngServerMode ? e : null; let t = e.get(UC); return GC(e), t; }
function hx(e, t, n = []) { let o = `Platform: ${t}`, r = new C(o); return (i = []) => { let s = dc(); if (!s) {
    let a = [...n, ...i, { provide: r, useValue: !0 }];
    s = e?.(a) ?? px(qC(a, o));
} return typeof ngServerMode < "u" && ngServerMode ? s : gx(r); }; }
function qC(e = [], t) { return ie.create({ name: t, providers: [{ provide: $c, useValue: "platform" }, { provide: ic, useValue: new Set([() => Ho = null]) }, ...e] }); }
function gx(e) { let t = dc(); if (!t)
    throw new T(401, !1); return t; }
function dc() { return typeof ngServerMode < "u" && ngServerMode ? null : Ho?.get(UC) ?? null; }
function eF() { dc()?.destroy(); }
function mx(e = []) { if (Ho)
    return Ho; let t = qC(e); return (typeof ngServerMode > "u" || !ngServerMode) && (Ho = t), Mf(), GC(t), t; }
function tF(e) { return Ue([{ provide: sd, useValue: e, multi: !0 }]); }
function GC(e) { let t = e.get(sd, null); Li(e, () => { t?.forEach(n => n()); }); }
function nF(e) { return Ue([]); }
function oF() { return !1; }
function rF() { }
function iF(e) { let t = af(e); if (!t)
    throw WC(e); return new ho(t); }
function sF(e) { let t = af(e); if (!t)
    throw WC(e); return t; }
function WC(e) { return new Error(`No module with ID ${e} loaded`); }
var yx = (() => { class e {
    static __NG_ELEMENT_ID__ = vx;
} return e; })();
function vx(e) { return Ex(_(), g(), (e & 16) === 16); }
function Ex(e, t, n) { if (we(e) && !n) {
    let o = ge(e.index, t);
    return new qt(o, o);
}
else if (e.type & 175) {
    let o = t[J];
    return new qt(o, t);
} return null; }
var Ap = class extends yx {
}, wC = class extends Ap {
}, sc = class {
    constructor() { }
    supports(t) { return Vr(t); }
    create(t) { return new Op(t); }
}, Ix = (e, t) => t, Op = class {
    length = 0;
    collection;
    _linkedRecords = null;
    _unlinkedRecords = null;
    _previousItHead = null;
    _itHead = null;
    _itTail = null;
    _additionsHead = null;
    _additionsTail = null;
    _movesHead = null;
    _movesTail = null;
    _removalsHead = null;
    _removalsTail = null;
    _identityChangesHead = null;
    _identityChangesTail = null;
    _trackByFn;
    constructor(t) { this._trackByFn = t || Ix; }
    forEachItem(t) { let n; for (n = this._itHead; n !== null; n = n._next)
        t(n); }
    forEachOperation(t) { let n = this._itHead, o = this._removalsHead, r = 0, i = null; for (; n || o;) {
        let s = !o || n && n.currentIndex < _C(o, r, i) ? n : o, a = _C(s, r, i), c = s.currentIndex;
        if (s === o)
            r--, o = o._nextRemoved;
        else if (n = n._next, s.previousIndex == null)
            r++;
        else {
            i || (i = []);
            let l = a - r, u = c - r;
            if (l != u) {
                for (let f = 0; f < l; f++) {
                    let p = f < i.length ? i[f] : i[f] = 0, h = p + f;
                    u <= h && h < l && (i[f] = p + 1);
                }
                let d = s.previousIndex;
                i[d] = u - l;
            }
        }
        a !== c && t(s, a, c);
    } }
    forEachPreviousItem(t) { let n; for (n = this._previousItHead; n !== null; n = n._nextPrevious)
        t(n); }
    forEachAddedItem(t) { let n; for (n = this._additionsHead; n !== null; n = n._nextAdded)
        t(n); }
    forEachMovedItem(t) { let n; for (n = this._movesHead; n !== null; n = n._nextMoved)
        t(n); }
    forEachRemovedItem(t) { let n; for (n = this._removalsHead; n !== null; n = n._nextRemoved)
        t(n); }
    forEachIdentityChange(t) { let n; for (n = this._identityChangesHead; n !== null; n = n._nextIdentityChange)
        t(n); }
    diff(t) { if (t == null && (t = []), !Vr(t))
        throw new T(900, !1); return this.check(t) ? this : null; }
    onDestroy() { }
    check(t) { this._reset(); let n = this._itHead, o = !1, r, i, s; if (Array.isArray(t)) {
        this.length = t.length;
        for (let a = 0; a < this.length; a++)
            i = t[a], s = this._trackByFn(a, i), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, i, s, a), o = !0) : (o && (n = this._verifyReinsertion(n, i, s, a)), Object.is(n.item, i) || this._addIdentityChange(n, i)), n = n._next;
    }
    else
        r = 0, Sv(t, a => { s = this._trackByFn(r, a), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, a, s, r), o = !0) : (o && (n = this._verifyReinsertion(n, a, s, r)), Object.is(n.item, a) || this._addIdentityChange(n, a)), n = n._next, r++; }), this.length = r; return this._truncate(n), this.collection = t, this.isDirty; }
    get isDirty() { return this._additionsHead !== null || this._movesHead !== null || this._removalsHead !== null || this._identityChangesHead !== null; }
    _reset() { if (this.isDirty) {
        let t;
        for (t = this._previousItHead = this._itHead; t !== null; t = t._next)
            t._nextPrevious = t._next;
        for (t = this._additionsHead; t !== null; t = t._nextAdded)
            t.previousIndex = t.currentIndex;
        for (this._additionsHead = this._additionsTail = null, t = this._movesHead; t !== null; t = t._nextMoved)
            t.previousIndex = t.currentIndex;
        this._movesHead = this._movesTail = null, this._removalsHead = this._removalsTail = null, this._identityChangesHead = this._identityChangesTail = null;
    } }
    _mismatch(t, n, o, r) { let i; return t === null ? i = this._itTail : (i = t._prev, this._remove(t)), t = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(o, null), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._reinsertAfter(t, i, r)) : (t = this._linkedRecords === null ? null : this._linkedRecords.get(o, r), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._moveAfter(t, i, r)) : t = this._addAfter(new kp(n, o), i, r)), t; }
    _verifyReinsertion(t, n, o, r) { let i = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(o, null); return i !== null ? t = this._reinsertAfter(i, t._prev, r) : t.currentIndex != r && (t.currentIndex = r, this._addToMoves(t, r)), t; }
    _truncate(t) { for (; t !== null;) {
        let n = t._next;
        this._addToRemovals(this._unlink(t)), t = n;
    } this._unlinkedRecords !== null && this._unlinkedRecords.clear(), this._additionsTail !== null && (this._additionsTail._nextAdded = null), this._movesTail !== null && (this._movesTail._nextMoved = null), this._itTail !== null && (this._itTail._next = null), this._removalsTail !== null && (this._removalsTail._nextRemoved = null), this._identityChangesTail !== null && (this._identityChangesTail._nextIdentityChange = null); }
    _reinsertAfter(t, n, o) { this._unlinkedRecords !== null && this._unlinkedRecords.remove(t); let r = t._prevRemoved, i = t._nextRemoved; return r === null ? this._removalsHead = i : r._nextRemoved = i, i === null ? this._removalsTail = r : i._prevRemoved = r, this._insertAfter(t, n, o), this._addToMoves(t, o), t; }
    _moveAfter(t, n, o) { return this._unlink(t), this._insertAfter(t, n, o), this._addToMoves(t, o), t; }
    _addAfter(t, n, o) { return this._insertAfter(t, n, o), this._additionsTail === null ? this._additionsTail = this._additionsHead = t : this._additionsTail = this._additionsTail._nextAdded = t, t; }
    _insertAfter(t, n, o) { let r = n === null ? this._itHead : n._next; return t._next = r, t._prev = n, r === null ? this._itTail = t : r._prev = t, n === null ? this._itHead = t : n._next = t, this._linkedRecords === null && (this._linkedRecords = new ac), this._linkedRecords.put(t), t.currentIndex = o, t; }
    _remove(t) { return this._addToRemovals(this._unlink(t)); }
    _unlink(t) { this._linkedRecords !== null && this._linkedRecords.remove(t); let n = t._prev, o = t._next; return n === null ? this._itHead = o : n._next = o, o === null ? this._itTail = n : o._prev = n, t; }
    _addToMoves(t, n) { return t.previousIndex === n || (this._movesTail === null ? this._movesTail = this._movesHead = t : this._movesTail = this._movesTail._nextMoved = t), t; }
    _addToRemovals(t) { return this._unlinkedRecords === null && (this._unlinkedRecords = new ac), this._unlinkedRecords.put(t), t.currentIndex = null, t._nextRemoved = null, this._removalsTail === null ? (this._removalsTail = this._removalsHead = t, t._prevRemoved = null) : (t._prevRemoved = this._removalsTail, this._removalsTail = this._removalsTail._nextRemoved = t), t; }
    _addIdentityChange(t, n) { return t.item = n, this._identityChangesTail === null ? this._identityChangesTail = this._identityChangesHead = t : this._identityChangesTail = this._identityChangesTail._nextIdentityChange = t, t; }
}, kp = class {
    item;
    trackById;
    currentIndex = null;
    previousIndex = null;
    _nextPrevious = null;
    _prev = null;
    _next = null;
    _prevDup = null;
    _nextDup = null;
    _prevRemoved = null;
    _nextRemoved = null;
    _nextAdded = null;
    _nextMoved = null;
    _nextIdentityChange = null;
    constructor(t, n) { this.item = t, this.trackById = n; }
}, xp = class {
    _head = null;
    _tail = null;
    add(t) { this._head === null ? (this._head = this._tail = t, t._nextDup = null, t._prevDup = null) : (this._tail._nextDup = t, t._prevDup = this._tail, t._nextDup = null, this._tail = t); }
    get(t, n) { let o; for (o = this._head; o !== null; o = o._nextDup)
        if ((n === null || n <= o.currentIndex) && Object.is(o.trackById, t))
            return o; return null; }
    remove(t) { let n = t._prevDup, o = t._nextDup; return n === null ? this._head = o : n._nextDup = o, o === null ? this._tail = n : o._prevDup = n, this._head === null; }
}, ac = class {
    map = new Map;
    put(t) { let n = t.trackById, o = this.map.get(n); o || (o = new xp, this.map.set(n, o)), o.add(t); }
    get(t, n) { let o = t, r = this.map.get(o); return r ? r.get(t, n) : null; }
    remove(t) { let n = t.trackById; return this.map.get(n).remove(t) && this.map.delete(n), t; }
    get isEmpty() { return this.map.size === 0; }
    clear() { this.map.clear(); }
};
function _C(e, t, n) { let o = e.previousIndex; if (o === null)
    return o; let r = 0; return n && o < n.length && (r = n[o]), o + t + r; }
var cc = class {
    constructor() { }
    supports(t) { return t instanceof Map || Sa(t); }
    create() { return new Pp; }
}, Pp = class {
    _records = new Map;
    _mapHead = null;
    _appendAfter = null;
    _previousMapHead = null;
    _changesHead = null;
    _changesTail = null;
    _additionsHead = null;
    _additionsTail = null;
    _removalsHead = null;
    _removalsTail = null;
    get isDirty() { return this._additionsHead !== null || this._changesHead !== null || this._removalsHead !== null; }
    forEachItem(t) { let n; for (n = this._mapHead; n !== null; n = n._next)
        t(n); }
    forEachPreviousItem(t) { let n; for (n = this._previousMapHead; n !== null; n = n._nextPrevious)
        t(n); }
    forEachChangedItem(t) { let n; for (n = this._changesHead; n !== null; n = n._nextChanged)
        t(n); }
    forEachAddedItem(t) { let n; for (n = this._additionsHead; n !== null; n = n._nextAdded)
        t(n); }
    forEachRemovedItem(t) { let n; for (n = this._removalsHead; n !== null; n = n._nextRemoved)
        t(n); }
    diff(t) { if (!t)
        t = new Map;
    else if (!(t instanceof Map || Sa(t)))
        throw new T(900, !1); return this.check(t) ? this : null; }
    onDestroy() { }
    check(t) { this._reset(); let n = this._mapHead; if (this._appendAfter = null, this._forEach(t, (o, r) => { if (n && n.key === r)
        this._maybeAddToChanges(n, o), this._appendAfter = n, n = n._next;
    else {
        let i = this._getOrCreateRecordForKey(r, o);
        n = this._insertBeforeOrAppend(n, i);
    } }), n) {
        n._prev && (n._prev._next = null), this._removalsHead = n;
        for (let o = n; o !== null; o = o._nextRemoved)
            o === this._mapHead && (this._mapHead = null), this._records.delete(o.key), o._nextRemoved = o._next, o.previousValue = o.currentValue, o.currentValue = null, o._prev = null, o._next = null;
    } return this._changesTail && (this._changesTail._nextChanged = null), this._additionsTail && (this._additionsTail._nextAdded = null), this.isDirty; }
    _insertBeforeOrAppend(t, n) { if (t) {
        let o = t._prev;
        return n._next = t, n._prev = o, t._prev = n, o && (o._next = n), t === this._mapHead && (this._mapHead = n), this._appendAfter = t, t;
    } return this._appendAfter ? (this._appendAfter._next = n, n._prev = this._appendAfter) : this._mapHead = n, this._appendAfter = n, null; }
    _getOrCreateRecordForKey(t, n) { if (this._records.has(t)) {
        let r = this._records.get(t);
        this._maybeAddToChanges(r, n);
        let i = r._prev, s = r._next;
        return i && (i._next = s), s && (s._prev = i), r._next = null, r._prev = null, r;
    } let o = new Lp(t); return this._records.set(t, o), o.currentValue = n, this._addToAdditions(o), o; }
    _reset() { if (this.isDirty) {
        let t;
        for (this._previousMapHead = this._mapHead, t = this._previousMapHead; t !== null; t = t._next)
            t._nextPrevious = t._next;
        for (t = this._changesHead; t !== null; t = t._nextChanged)
            t.previousValue = t.currentValue;
        for (t = this._additionsHead; t != null; t = t._nextAdded)
            t.previousValue = t.currentValue;
        this._changesHead = this._changesTail = null, this._additionsHead = this._additionsTail = null, this._removalsHead = null;
    } }
    _maybeAddToChanges(t, n) { Object.is(n, t.currentValue) || (t.previousValue = t.currentValue, t.currentValue = n, this._addToChanges(t)); }
    _addToAdditions(t) { this._additionsHead === null ? this._additionsHead = this._additionsTail = t : (this._additionsTail._nextAdded = t, this._additionsTail = t); }
    _addToChanges(t) { this._changesHead === null ? this._changesHead = this._changesTail = t : (this._changesTail._nextChanged = t, this._changesTail = t); }
    _forEach(t, n) { t instanceof Map ? t.forEach(n) : Object.keys(t).forEach(o => n(t[o], o)); }
}, Lp = class {
    key;
    previousValue = null;
    currentValue = null;
    _nextPrevious = null;
    _next = null;
    _prev = null;
    _nextAdded = null;
    _nextRemoved = null;
    _nextChanged = null;
    constructor(t) { this.key = t; }
};
function SC() { return new zC([new sc]); }
var zC = (() => { class e {
    factories;
    static \u0275prov = F({ token: e, providedIn: "root", factory: SC });
    constructor(n) { this.factories = n; }
    static create(n, o) { if (o != null) {
        let r = o.factories.slice();
        n = n.concat(r);
    } return new e(n); }
    static extend(n) { return { provide: e, useFactory: () => { let o = E(e, { optional: !0, skipSelf: !0 }); return e.create(n, o || SC()); } }; }
    find(n) { let o = this.factories.find(r => r.supports(n)); if (o != null)
        return o; throw new T(901, !1); }
} return e; })();
function bC() { return new QC([new cc]); }
var QC = (() => { class e {
    static \u0275prov = F({ token: e, providedIn: "root", factory: bC });
    factories;
    constructor(n) { this.factories = n; }
    static create(n, o) { if (o) {
        let r = o.factories.slice();
        n = n.concat(r);
    } return new e(n); }
    static extend(n) { return { provide: e, useFactory: () => { let o = E(e, { optional: !0, skipSelf: !0 }); return e.create(n, o || bC()); } }; }
    find(n) { let o = this.factories.find(r => r.supports(n)); if (o)
        return o; throw new T(901, !1); }
} return e; })(), Dx = [new cc], Tx = [new sc], aF = new zC(Tx), cF = new QC(Dx), lF = hx(null, "core", []), uF = (() => { class e {
    constructor(n) { }
    static \u0275fac = function (o) { return new (o || e)(de(Qe)); };
    static \u0275mod = lf({ type: e });
    static \u0275inj = Ko({});
} return e; })();
function dF(e) { let { rootComponent: t, appProviders: n, platformProviders: o, platformRef: r } = e; if (j(8), typeof ngServerMode < "u" && ngServerMode && !r)
    throw new T(401, !1); try {
    let i = r?.injector ?? mx(o), s = [za({}), { provide: Ne, useExisting: Za }, Cl, ...n || []], a = new Br({ providers: s, parent: i, debugName: "", runEnvironmentInitializers: !1 });
    return BC({ r3Injector: a.injector, platformInjector: i, rootComponent: t });
}
catch (i) {
    return Promise.reject(i);
}
finally {
    j(9);
} }
var oc = new WeakSet, RC = "", rc = [];
function AC(e) { return e.get(na, fd); }
function Cx() { let e = [{ provide: na, useFactory: () => { let t = !0; if (typeof ngServerMode > "u" || !ngServerMode) {
            let n = E(Mt);
            t = !!window._ejsas?.[n];
        } return t && ee("NgEventReplay"), t; } }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: Le, useValue: () => { let t = E(Qe), { injector: n } = t; if (!oc.has(t)) {
        let o = E(Xr);
        if (AC(n)) {
            Om();
            let r = n.get(Mt), i = Rm(r, (s, a, c) => { s.nodeType === Node.ELEMENT_NODE && (bm(s, a, c), gd(s, o)); });
            t.onDestroy(i);
        }
    } }, multi: !0 }, { provide: di, useFactory: () => { let t = E(Qe), { injector: n } = t; return () => { if (!AC(n) || oc.has(t))
        return; oc.add(t); let o = n.get(Mt); t.onDestroy(() => { oc.delete(t), typeof ngServerMode < "u" && !ngServerMode && _p(o); }), t.whenStable().then(() => { if (t.destroyed)
        return; let r = n.get(yd); Mx(r, n); let i = n.get(Xr); i.get(RC)?.forEach(md), i.delete(RC); let s = r.instance; sa(n) ? t.onDestroy(() => s.cleanUp()) : s.cleanUp(); }); }; }, multi: !0 }), e; }
var Mx = (e, t) => { let n = t.get(Mt), o = window._ejsas[n], r = e.instance = new mC(new ec(o.c)); for (let a of o.et)
    r.addEvent(a); for (let a of o.etc)
    r.addEvent(a); let i = yC(n); r.replayEarlyEventInfos(i), _p(n); let s = new tc(a => { wx(t, a, a.currentTarget); }); gC(r, s); };
function Nx(e, t, n) { let o = new Map, r = t[xt], i = e.cleanup; if (!i || !r)
    return o; for (let s = 0; s < i.length;) {
    let a = i[s++], c = i[s++];
    if (typeof a != "string")
        continue;
    let l = a;
    if (!oC(l))
        continue;
    nc(l) ? n.capture.add(l) : n.regular.add(l);
    let u = k(t[c]);
    s++;
    let d = i[s++];
    (typeof d == "boolean" || d >= 0) && (o.has(u) ? o.get(u).push(l) : o.set(u, [l]));
} return o; }
function wx(e, t, n) { let o = (n && n.getAttribute(_o)) ?? ""; /d\d+/.test(o) ? _x(o, e, t, n) : t.eventPhase === wp.REPLAY && vd(t, n); }
function _x(e, t, n, o) { rc.push({ event: n, currentTarget: o }), bt(t, e, Sx); }
function Sx(e) { let t = [...rc], n = new Set(e); rc = []; for (let { event: o, currentTarget: r } of t) {
    let i = r.getAttribute(_o);
    n.has(i) ? vd(o, r) : rc.push({ event: o, currentTarget: r });
} }
var Fp = class {
    views = [];
    indexByContent = new Map;
    add(t) { let n = JSON.stringify(t); if (!this.indexByContent.has(n)) {
        let o = this.views.length;
        return this.views.push(t), this.indexByContent.set(n, o), o;
    } return this.indexByContent.get(n); }
    getAll() { return this.views; }
}, bx = 0;
function ZC(e) { return e.ssrId || (e.ssrId = `t${bx++}`), e.ssrId; }
function YC(e, t, n) { let o = []; return co(e, t, n, o), o.length; }
function Rx(e) { let t = []; return Ia(e, t), t.length; }
function KC(e, t, n) { let o = e[B]; return o && !o.hasAttribute(Co) ? lc(o, e, null, t) : null; }
function JC(e, t, n) { let o = ar(e[B]), r = KC(o, t); if (r === null)
    return; let i = k(o[B]), s = e[G], a = lc(i, s, null, t), c = o[w], l = `${r}|${a}`; c.setAttribute(i, eo, l); }
function fF(e, t) { let n = e.injector, o = dv(n), r = sa(n), i = new Fp, s = new Map, a = e._views, c = n.get(na, fd), l = { regular: new Set, capture: new Set }, u = new Map, d = e.injector.get(Mt); for (let h of a) {
    let m = Ed(h);
    if (m !== null) {
        let v = { serializedViewCollection: i, corruptedTextNodes: s, isI18nHydrationEnabled: o, isIncrementalHydrationEnabled: r, i18nChildren: new Map, eventTypesToReplay: l, shouldReplayEvents: c, appId: d, deferBlocks: u };
        Y(m) ? JC(m, v) : KC(m, v), Px(s, t);
    }
} let f = i.getAll(), p = n.get(Cn); if (p.set(oa, f), u.size > 0) {
    let h = {};
    for (let [m, v] of u.entries())
        h[m] = v;
    p.set(ra, h);
} return l; }
function Ax(e, t, n, o, r) { let i = [], s = ""; for (let a = Z; a < e.length; a++) {
    let c = e[a], l, u, d;
    if (tt(c) && (c = c[I], Y(c))) {
        u = Rx(c) + 1, JC(c, r);
        let p = ar(c[B]);
        d = { [Js]: p[y].ssrId, [Et]: u };
    }
    if (!d) {
        let p = c[y];
        p.type === 1 ? (l = p.ssrId, u = 1) : (l = ZC(p), u = YC(p, c, p.firstChild)), d = { [Js]: l, [Et]: u };
        let h = !1;
        if (SE(n[y], t)) {
            let m = Te(n, t), v = ue(n[y], t);
            if (r.isIncrementalHydrationEnabled && v.hydrateTriggers !== null) {
                let D = `d${r.deferBlocks.size}`;
                v.hydrateTriggers.has(7) && (h = !0);
                let L = [];
                Ia(e, L);
                let he = { [Et]: L.length, [Jr]: m[St] }, Ye = Ox(v.hydrateTriggers);
                Ye.length > 0 && (he[ta] = Ye), o !== null && (he[ld] = o), r.deferBlocks.set(D, he);
                let Ee = k(e);
                Ee !== void 0 ? Ee.nodeType === Node.COMMENT_NODE && OC(Ee, D) : OC(Ee, D), h || Fx(v, L, D, r), o = D, d[ea] = D;
            }
            d[Jr] = m[St];
        }
        h || Object.assign(d, XC(e[a], o, r));
    }
    let f = JSON.stringify(d);
    if (i.length > 0 && f === s) {
        let p = i[i.length - 1];
        p[Yr] ??= 1, p[Yr]++;
    }
    else
        s = f, i.push(d);
} return i; }
function Ox(e) { let t = new Set([0, 1, 2, 5]), n = []; for (let [o, r] of e)
    t.has(o) && (r === null ? n.push(o) : n.push({ trigger: o, delay: r.delay })); return n; }
function Ei(e, t, n, o) { let r = t.index - I; e[Kr] ??= {}, e[Kr][r] ??= sv(t, n, o); }
function Sp(e, t) { let n = typeof t == "number" ? t : t.index - I; e[wo] ??= [], e[wo].includes(n) || e[wo].push(n); }
function XC(e, t = null, n) { let o = {}, r = e[y], i = fv(r, n), s = n.shouldReplayEvents ? Nx(r, e, n.eventTypesToReplay) : null; for (let a = I; a < r.bindingStartIndex; a++) {
    let c = r.data[a], l = a - I, u = pv(e, a, n);
    if (u) {
        o[Xs] ??= {}, o[Xs][l] = u.caseQueue;
        for (let d of u.disconnectedNodes)
            Sp(o, d);
        for (let d of u.disjointNodes) {
            let f = r.data[d + I];
            Ei(o, f, e, i);
        }
        continue;
    }
    if (Ws(c) && !So(c)) {
        if (Y(e[a]) && c.tView && (o[Ks] ??= {}, o[Ks][l] = ZC(c.tView)), xo(c, e) && Lx(c)) {
            Sp(o, c);
            continue;
        }
        if (Array.isArray(c.projection)) {
            for (let d of c.projection)
                if (d)
                    if (!Array.isArray(d))
                        !zc(d) && !Mo(d) && (xo(d, e) ? Sp(o, d) : Ei(o, d, e, i));
                    else
                        throw Ky(k(e[a]));
        }
        if (kx(o, c, e, i), Y(e[a])) {
            let d = e[a][B];
            if (Array.isArray(d)) {
                let f = k(d);
                f.hasAttribute(Co) || lc(f, d, t, n);
            }
            o[No] ??= {}, o[No][l] = Ax(e[a], c, e, t, n);
        }
        else if (Array.isArray(e[a]) && !Zg(c)) {
            let d = k(e[a][B]);
            d.hasAttribute(Co) || lc(d, e[a], t, n);
        }
        else if (c.type & 8)
            o[Zr] ??= {}, o[Zr][l] = YC(r, e, c.child);
        else if (c.type & 144) {
            let d = c.next;
            for (; d !== null && d.type & 144;)
                d = d.next;
            d && !Mo(d) && Ei(o, d, e, i);
        }
        else if (c.type & 1) {
            let d = k(e[a]);
            Dd(n, d);
        }
        if (s && c.type & 2) {
            let d = k(e[a]);
            s.has(d) && hd(d, s.get(d), t);
        }
    }
} return o; }
function kx(e, t, n, o) { zc(t) || (t.projectionNext && t.projectionNext !== t.next && !Mo(t.projectionNext) && Ei(e, t.projectionNext, n, o), t.prev === null && t.parent !== null && xo(t.parent, n) && !xo(t, n) && Ei(e, t, n, o)); }
function xx(e) { let t = e[V]; return t?.constructor ? q(t.constructor)?.encapsulation === It.ShadowDom : !1; }
function lc(e, t, n, o) { let r = t[w]; if (ch(t) && !Ma() || xx(t))
    return r.setAttribute(e, Co, ""), null; {
    let i = XC(t, n, o), s = o.serializedViewCollection.add(i);
    return r.setAttribute(e, eo, s.toString()), s;
} }
function OC(e, t) { e.textContent = `ngh=${t}`; }
function Px(e, t) { for (let [n, o] of e)
    n.after(t.createComment(o)); }
function Lx(e) { let t = e; for (; t != null;) {
    if (we(t))
        return !0;
    t = t.parent;
} return !1; }
function Fx(e, t, n, o) { let r = qm(e.hydrateTriggers); for (let i of r)
    o.eventTypesToReplay.regular.add(i); if (r.length > 0) {
    let i = t.filter(s => s.nodeType === Node.ELEMENT_NODE);
    for (let s of i)
        hd(s, r, n);
} }
var kC = !1, xC = !1, PC = !1;
function jx() { kC || (kC = !0, jm(), RI(), MD(), AI(), mE(), Hv(), Ev(), Ly()); }
function Vx() { xC || (xC = !0, VI(), uv(), gv()); }
function Hx() { PC || (PC = !0, zm()); }
function Bx(e) { return e.whenStable(); }
var pF = "ngcm";
function hF() { let e = [{ provide: Mn, useFactory: () => { let t = !0; return (typeof ngServerMode > "u" || !ngServerMode) && (t = !!E(Cn, { optional: !0 })?.get(oa, null)), t && ee("NgHydration"), t; } }, { provide: Le, useValue: () => { zd(!1), !(typeof ngServerMode < "u" && ngServerMode) && E(Mn) && (Zm(Ct()), jx()); }, multi: !0 }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: ud, useFactory: () => E(Mn) }, { provide: di, useFactory: () => { if (E(Mn)) {
        let t = E(Qe);
        return () => { Bx(t).then(() => { t.destroyed || Qd(t); }); };
    } return () => { }; }, multi: !0 }), Ue(e); }
function gF() { return [{ provide: dd, useFactory: () => E(Mn) }, { provide: Le, useValue: () => { E(Mn) && (Vx(), zd(!0), ee("NgI18nHydration")); }, multi: !0 }]; }
function mF() { let e = [Cx(), { provide: pd, useValue: !0 }, { provide: Nt, useClass: km }, { provide: Le, useValue: () => { Hx(), ee("NgIncrementalHydration"); }, multi: !0 }]; return (typeof ngServerMode > "u" || !ngServerMode) && e.push({ provide: di, useFactory: () => { let t = E(ie), n = Ct(); return () => { let o = Qm(t), r = av(n, n.body); GE(t, o, r), Gm(n, t); }; }, multi: !0 }), e; }
function yF(e) { return typeof e == "boolean" ? e : e != null && e !== "false"; }
function vF(e, t = NaN) { return !isNaN(parseFloat(e)) && !isNaN(Number(e)) ? Number(e) : t; }
var $x = "\u{1F170}\uFE0F", fc = !1;
function EF(e) { if (!fc)
    return; let { startLabel: t } = eM(e); performance.mark(t); }
function IF(e) { if (!fc)
    return; let { startLabel: t, labelName: n, endLabel: o } = eM(e); performance.mark(o), performance.measure(n, t, o), performance.clearMarks(t), performance.clearMarks(o); }
function eM(e) { let t = `${$x}:${e}`; return { labelName: t, startLabel: `start:${t}`, endLabel: `end:${t}` }; }
var LC = !1;
function DF() { if (!LC && (typeof performance > "u" || !performance.mark || !performance.measure)) {
    LC = !0, console.warn("Performance API is not supported on this platform");
    return;
} fc = !0; }
function TF() { fc = !1; }
function CF(e) { let t = e; for (; t;) {
    let n = pm(t);
    if (n !== null)
        for (let o = I; o < n.length; o++) {
            let r = n[o];
            if (!X(r) && !Y(r) || r[B] !== t)
                continue;
            let i = n[y], s = ht(i, o);
            if (we(s)) {
                let a = i.data[s.directiveStart + s.componentOffset], c = a.debugInfo?.className || a.type.name;
                if (c)
                    return c;
                break;
            }
        }
    t = t.parentNode;
} return null; }
function MF(e) { }
function NF(e) { return ne({ usage: 1, kind: "directive", type: e.type }).compileDirectiveDeclaration(ve, `ng:///${e.type.name}/\u0275fac.js`, e); }
function wF(e) { Ef(e.type, e.decorators, e.ctorParameters ?? null, e.propDecorators ?? null); }
function _F(e) { xE(e.type, e.resolveDeferredDeps, (...t) => { let n = e.resolveMetadata(...t); Ef(e.type, n.decorators, n.ctorParameters, n.propDecorators); }); }
function SF(e) { return ne({ usage: 1, kind: "component", type: e.type }).compileComponentDeclaration(ve, `ng:///${e.type.name}/\u0275cmp.js`, e); }
function bF(e) { return ne({ usage: 1, kind: Ux(e.target), type: e.type }).compileFactoryDeclaration(ve, `ng:///${e.type.name}/\u0275fac.js`, e); }
function Ux(e) { switch (e) {
    case Vo.Directive: return "directive";
    case Vo.Component: return "component";
    case Vo.Injectable: return "injectable";
    case Vo.Pipe: return "pipe";
    case Vo.NgModule: return "NgModule";
} }
function RF(e) { return ne({ usage: 1, kind: "injectable", type: e.type }).compileInjectableDeclaration(ve, `ng:///${e.type.name}/\u0275prov.js`, e); }
function AF(e) { return ne({ usage: 1, kind: "NgModule", type: e.type }).compileInjectorDeclaration(ve, `ng:///${e.type.name}/\u0275inj.js`, e); }
function OF(e) { return ne({ usage: 1, kind: "NgModule", type: e.type }).compileNgModuleDeclaration(ve, `ng:///${e.type.name}/\u0275mod.js`, e); }
function kF(e) { return ne({ usage: 1, kind: "pipe", type: e.type }).compilePipeDeclaration(ve, `ng:///${e.type.name}/\u0275pipe.js`, e); }
var bp = Symbol("NOT_SET"), tM = new Set, qx = Me(U({}, vc), { consumerIsAlwaysLive: !0, consumerAllowSignalWrites: !0, value: bp, cleanup: null, consumerMarkedDirty() { if (this.sequence.impl.executing) {
        if (this.sequence.lastPhase === null || this.sequence.lastPhase < this.phase)
            return;
        this.sequence.erroredOrDestroyed = !0;
    } this.sequence.scheduler.notify(7); }, phaseFn(e) { if (this.sequence.lastPhase = this.phase, !this.dirty)
        return this.signal; if (this.dirty = !1, this.value !== bp && !Ci(this))
        return this.signal; try {
        for (let r of this.cleanup ?? tM)
            r();
    }
    finally {
        this.cleanup?.clear();
    } let t = []; e !== void 0 && t.push(e), t.push(this.registerCleanupFn); let n = $o(this), o; try {
        o = this.userFn.apply(null, t);
    }
    finally {
        Ti(this, n);
    } return (this.value === bp || !this.equal(this.value, o)) && (this.value = o, this.version++), this.signal; } }), jp = class extends Ur {
    scheduler;
    lastPhase = null;
    nodes = [void 0, void 0, void 0, void 0];
    constructor(t, n, o, r, i, s = null) { super(t, [void 0, void 0, void 0, void 0], o, !1, i.get(Fe), s), this.scheduler = r; for (let a of mf) {
        let c = n[a];
        if (c === void 0)
            continue;
        let l = Object.create(qx);
        l.sequence = this, l.phase = a, l.userFn = c, l.dirty = !0, l.signal = () => (Di(l), l.value), l.signal[re] = l, l.registerCleanupFn = u => (l.cleanup ??= new Set).add(u), this.nodes[a] = l, this.hooks[a] = u => l.phaseFn(u);
    } }
    afterRun() { super.afterRun(), this.lastPhase = null; }
    destroy() { super.destroy(); for (let t of this.nodes)
        if (t)
            try {
                for (let n of t.cleanup ?? tM)
                    n();
            }
            finally {
                Ot(t);
            } }
};
function xF(e, t) { if (typeof ngServerMode < "u" && ngServerMode)
    return xa; let n = t?.injector ?? E(ie), o = n.get(Ne), r = n.get(ka), i = n.get(Lo, null, { optional: !0 }); r.impl ??= n.get(yf); let s = e; typeof s == "function" && (s = { mixedReadWrite: e }); let a = n.get(cn, null, { optional: !0 }), c = new jp(r.impl, [s.earlyRead, s.write, s.mixedReadWrite, s.read], a?.view, o, n, i?.snapshot(null)); return r.impl.register(c), c; }
function PF(e, t) { let n = q(e), o = t.elementInjector || Pn(); return new Gt(n).create(o, t.projectableNodes, t.hostElement, t.environmentInjector, t.directives, t.bindings); }
function LF(e) { let t = q(e); if (!t)
    return null; let n = new Gt(t); return { get selector() { return n.selector; }, get type() { return n.componentType; }, get inputs() { return n.inputs; }, get outputs() { return n.outputs; }, get ngContentSelectors() { return n.ngContentSelectors; }, get isStandalone() { return t.standalone; }, get isSignal() { return t.signals; } }; }
function FF(...e) { return e.reduce((t, n) => Object.assign(t, n, { providers: [...t.providers, ...n.providers] }), { providers: [] }); }
var jF = new C("", { providedIn: "platform", factory: () => null }), VF = new C("", { providedIn: "platform", factory: () => null }), HF = new C("", { providedIn: "platform", factory: () => null });
export { WN as ANIMATION_MODULE_TYPE, di as APP_BOOTSTRAP_LISTENER, Mt as APP_ID, Tf as APP_INITIALIZER, Cf as ApplicationInitStatus, uF as ApplicationModule, Qe as ApplicationRef, am as Attribute, UT as COMPILER_OPTIONS, zN as CSP_NONCE, $w as CUSTOM_ELEMENTS_SCHEMA, Zs as ChangeDetectionStrategy, yx as ChangeDetectorRef, tk as Compiler, Ju as CompilerFactory, QO as Component, _a as ComponentFactory, ai as ComponentFactoryResolver, Tv as ComponentRef, YL as ContentChild, ZL as ContentChildren, ak as DEFAULT_CURRENCY_CODE, Mh as DOCUMENT, Tn as DebugElement, Xu as DebugEventListener, Wr as DebugNode, Op as DefaultIterableDiffer, Fe as DestroyRef, $T as Directive, Le as ENVIRONMENT_INITIALIZER, Qr as ElementRef, wC as EmbeddedViewRef, be as EnvironmentInjector, Xe as ErrorHandler, yt as EventEmitter, rx as HOST_TAG_NAME, Hg as Host, vC as HostAttributeToken, JO as HostBinding, XO as HostListener, Vc as INJECTOR, Lg as Inject, yN as Injectable, C as InjectionToken, ie as Injector, YO as Input, zC as IterableDiffers, QC as KeyValueDiffers, dp as LOCALE_ID, GR as MAX_ANIMATION_TIMEOUT, GT as MissingTranslationStrategy, Gs as ModuleWithComponentFactories, Uw as NO_ERRORS_SCHEMA, ek as NgModule, eE as NgModuleFactory, fo as NgModuleRef, ju as NgProbeToken, $ as NgZone, Fg as Optional, KO as Output, yi as OutputEmitterRef, GN as PACKAGE_ROOT_URL, qN as PLATFORM_ID, sd as PLATFORM_INITIALIZER, hr as PendingTasks, ZO as Pipe, UC as PlatformRef, Bo as Query, Ds as QueryList, jF as REQUEST, HF as REQUEST_CONTEXT, VF as RESPONSE_INIT, BS as Renderer2, jr as RendererFactory2, ws as RendererStyleFlags2, Cv as Sanitizer, Nn as SecurityContext, jg as Self, ms as SimpleChange, Vg as SkipSelf, ck as TRANSLATIONS, lk as TRANSLATIONS_FORMAT, Lr as TemplateRef, RR as Testability, FE as TestabilityRegistry, Cn as TransferState, Bg as Type, XL as VERSION, Rp as Version, JL as ViewChild, KL as ViewChildren, Ra as ViewContainerRef, It as ViewEncapsulation, Ap as ViewRef, CE as afterEveryRender, ME as afterNextRender, xF as afterRenderEffect, uk as asNativeElements, AM as assertInInjectionContext, VM as assertNotInReactiveContext, gx as assertPlatform, yF as booleanAttribute, _n as computed, WL as contentChild, zL as contentChildren, PF as createComponent, cf as createEnvironmentInjector, tE as createNgModule, Pb as createNgModuleRef, px as createPlatform, hx as createPlatformFactory, lM as defineInjectable, eF as destroyPlatform, QT as effect, rF as enableProdMode, wR as enableProfiling, Qo as forwardRef, Io as getDebugNode, iF as getModuleFactory, sF as getNgModuleById, dc as getPlatform, rh as importProvidersFrom, E as inject, UL as input, Ov as inputBinding, oF as isDevMode, Ml as isSignal, rr as isStandalone, hp as linkedSignal, Ue as makeEnvironmentProviders, ZN as makeStateKey, FF as mergeApplicationConfig, QL as model, vF as numberAttribute, $L as output, kv as outputBinding, lF as platformCore, AR as provideAppInitializer, FM as provideBrowserGlobalErrorListeners, nF as provideCheckNoChangesConfig, oh as provideEnvironmentInitializer, Bw as provideNgReflectAttributes, tF as providePlatformInitializer, ok as provideZoneChangeDetection, ik as provideZonelessChangeDetection, LF as reflectComponentType, O as resolveForwardRef, Ik as resource, Li as runInInjectionContext, jE as setTestabilityGetter, Vt as signal, ab as twoWayBinding, Ze as untracked, qL as viewChild, GL as viewChildren, gI as \u0275ANIMATIONS_DISABLED, Im as \u0275AcxChangeDetectionStrategy, Dm as \u0275AcxViewEncapsulation, ka as \u0275AfterRenderManager, pF as \u0275CLIENT_RENDER_MODE_FLAG, Z as \u0275CONTAINER_HEADER_OFFSET, Ne as \u0275ChangeDetectionScheduler, Za as \u0275ChangeDetectionSchedulerImpl, _a as \u0275ComponentFactory, NR as \u0275Console, hi as \u0275DEFAULT_LOCALE_ID, AE as \u0275DEFER_BLOCK_CONFIG, IR as \u0275DEFER_BLOCK_DEPENDENCY_INTERCEPTOR, Nt as \u0275DEHYDRATED_BLOCK_REGISTRY, pf as \u0275DeferBlockBehavior, z as \u0275DeferBlockState, ux as \u0275ENABLE_ROOT_COMPONENT_BOOTSTRAP, gr as \u0275EffectScheduler, js as \u0275ElementRegistry, Em as \u0275Framework, Hm as \u0275HydrationStatus, QN as \u0275IMAGE_CONFIG, Tm as \u0275IMAGE_CONFIG_DEFAULTS, $c as \u0275INJECTOR_SCOPE, BL as \u0275INPUT_SIGNAL_BRAND_WRITE_TYPE, st as \u0275INTERNAL_APPLICATION_ERROR_HANDLER, KN as \u0275IS_ENABLED_BLOCKING_INITIAL_NAVIGATION, Mn as \u0275IS_HYDRATION_DOM_REUSE_ENABLED, pd as \u0275IS_INCREMENTAL_HYDRATION_ENABLED, Xr as \u0275JSACTION_BLOCK_ELEMENT_MAP, yd as \u0275JSACTION_EVENT_CONTRACT, Ts as \u0275LContext, yo as \u0275LocaleDataIndex, Xt as \u0275NG_COMP_DEF, Xo as \u0275NG_DIR_DEF, en as \u0275NG_ELEMENT_ID, Go as \u0275NG_INJ_DEF, bi as \u0275NG_MOD_DEF, er as \u0275NG_PIPE_DEF, On as \u0275NG_PROV_DEF, us as \u0275NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR, H as \u0275NO_CHANGE, ho as \u0275NgModuleFactory, go as \u0275NoopNgZone, $x as \u0275PERFORMANCE_MARK_PREFIX, qT as \u0275PROVIDED_NG_ZONE, gt as \u0275PendingTasksInternal, Jt as \u0275R3Injector, gs as \u0275ReflectionCapabilities, Gt as \u0275Render3ComponentFactory, xs as \u0275Render3ComponentRef, po as \u0275Render3NgModuleRef, Ya as \u0275ResourceImpl, T as \u0275RuntimeError, re as \u0275SIGNAL, Lm as \u0275SSR_CONTENT_INTEGRITY_MARKER, PE as \u0275TESTABILITY, LE as \u0275TESTABILITY_GETTER, RE as \u0275TimerScheduler, Oa as \u0275TracingAction, Lo as \u0275TracingService, qt as \u0275ViewRef, _i as \u0275XSS_SECURITY_URL, $n as \u0275ZONELESS_ENABLED, iy as \u0275_sanitizeHtml, la as \u0275_sanitizeUrl, Ro as \u0275allowSanitizationBypassAndThrow, fF as \u0275annotateForHydration, MF as \u0275assertType, yw as \u0275bypassSanitizationTrustHtml, Dw as \u0275bypassSanitizationTrustResourceUrl, Ew as \u0275bypassSanitizationTrustScript, vw as \u0275bypassSanitizationTrustStyle, Iw as \u0275bypassSanitizationTrustUrl, Yv as \u0275clearResolutionOfComponentResourcesQueue, OT as \u0275compileComponent, up as \u0275compileDirective, RT as \u0275compileNgModule, AT as \u0275compileNgModuleDefs, lx as \u0275compileNgModuleFactory, BT as \u0275compilePipe, Yt as \u0275convertToBitFlags, Rc as \u0275createInjector, mx as \u0275createOrReusePlatformInjector, aF as \u0275defaultIterableDiffers, cF as \u0275defaultKeyValueDiffers, lo as \u0275depsTracker, bv as \u0275devModeEqual, TF as \u0275disableProfiling, DF as \u0275enableProfiling, Ep as \u0275encapsulateResourceError, Hf as \u0275findLocaleData, ST as \u0275flushModuleScopingQueueAsMuchAsPossible, An as \u0275formatRuntimeError, PO as \u0275generateStandaloneInDeclarationsError, Zi as \u0275getAnimationElementRemovalRegistry, MR as \u0275getAsyncClassMetadataFn, CF as \u0275getClosestComponentName, q as \u0275getComponentDef, Io as \u0275getDebugNode, ps as \u0275getDeferBlocks, PN as \u0275getDirectives, Ct as \u0275getDocument, FN as \u0275getHostElement, Jo as \u0275getInjectableDef, Se as \u0275getLContext, pA as \u0275getLocaleCurrencyCode, kI as \u0275getLocalePluralCase, hk as \u0275getOutputDestroyRef, Jm as \u0275getSanitizationBypassType, _R as \u0275getTransferState, Gw as \u0275getUnknownElementStrictMode, zw as \u0275getUnknownPropertyStrictMode, Re as \u0275global, xv as \u0275inferTagNameFromDefinition, vx as \u0275injectChangeDetectorRef, dF as \u0275internalCreateApplication, za as \u0275internalProvideZoneChangeDetection, HE as \u0275isBoundToModule, bb as \u0275isComponentDefPendingResolution, Oc as \u0275isEnvironmentProviders, uM as \u0275isInjectable, fn as \u0275isNgModule, Df as \u0275isPromise, VE as \u0275isSubscribable, G_ as \u0275isViewDirty, W_ as \u0275markForRefresh, ct as \u0275noSideEffects, cp as \u0275patchComponentDefWithScope, ee as \u0275performanceMarkFeature, SR as \u0275publishExternalGlobalUtil, aw as \u0275readHydrationInfo, fA as \u0275registerLocaleData, vt as \u0275renderDeferBlockState, jO as \u0275resetCompiledComponents, kO as \u0275resetJitOptions, Qv as \u0275resolveComponentResources, Rb as \u0275restoreComponentResolutionQueue, xb as \u0275setAllowDuplicateNgModuleIdsForTest, nM as \u0275setAlternateWeakRefImpl, MT as \u0275setClassDebugInfo, Ef as \u0275setClassMetadata, xE as \u0275setClassMetadataAsync, Ke as \u0275setCurrentInjector, $N as \u0275setDocument, pM as \u0275setInjectorProfilerContext, FI as \u0275setLocaleId, qw as \u0275setUnknownElementStrictMode, Ww as \u0275setUnknownPropertyStrictMode, EF as \u0275startMeasuring, IF as \u0275stopMeasuring, cr as \u0275store, He as \u0275stringify, lp as \u0275transitiveScopesFor, Fa as \u0275triggerResourceLoading, aM as \u0275truncateMiddle, hA as \u0275unregisterLocaleData, wt as \u0275unwrapSafeValue, jM as \u0275unwrapWritableSignal, hF as \u0275withDomHydration, Cx as \u0275withEventReplay, gF as \u0275withI18nSupport, mF as \u0275withIncrementalHydration, JD as \u0275\u0275AnimationsFeature, uE as \u0275\u0275CopyDefinitionFeature, KD as \u0275\u0275ExternalStylesFeature, Vo as \u0275\u0275FactoryTarget, dE as \u0275\u0275HostDirectivesFeature, uf as \u0275\u0275InheritDefinitionFeature, Ug as \u0275\u0275NgOnChangesFeature, YD as \u0275\u0275ProvidersFeature, Cy as \u0275\u0275advance, Cr as \u0275\u0275animateEnter, Mr as \u0275\u0275animateEnterListener, Nr as \u0275\u0275animateLeave, Hs as \u0275\u0275animateLeaveListener, wf as \u0275\u0275ariaProperty, jD as \u0275\u0275attachSourceLocations, _f as \u0275\u0275attribute, hD as \u0275\u0275classMap, Zf as \u0275\u0275classProp, CI as \u0275\u0275componentInstance, NI as \u0275\u0275conditional, Va as \u0275\u0275conditionalBranchCreate, MI as \u0275\u0275conditionalCreate, tD as \u0275\u0275contentQuery, iD as \u0275\u0275contentQuerySignal, ap as \u0275\u0275declareLet, WE as \u0275\u0275defer, kE as \u0275\u0275deferEnableTimerScheduling, YE as \u0275\u0275deferHydrateNever, cI as \u0275\u0275deferHydrateOnHover, XE as \u0275\u0275deferHydrateOnIdle, nI as \u0275\u0275deferHydrateOnImmediate, dI as \u0275\u0275deferHydrateOnInteraction, iI as \u0275\u0275deferHydrateOnTimer, hI as \u0275\u0275deferHydrateOnViewport, ZE as \u0275\u0275deferHydrateWhen, sI as \u0275\u0275deferOnHover, KE as \u0275\u0275deferOnIdle, eI as \u0275\u0275deferOnImmediate, lI as \u0275\u0275deferOnInteraction, oI as \u0275\u0275deferOnTimer, fI as \u0275\u0275deferOnViewport, aI as \u0275\u0275deferPrefetchOnHover, JE as \u0275\u0275deferPrefetchOnIdle, tI as \u0275\u0275deferPrefetchOnImmediate, uI as \u0275\u0275deferPrefetchOnInteraction, rI as \u0275\u0275deferPrefetchOnTimer, pI as \u0275\u0275deferPrefetchOnViewport, QE as \u0275\u0275deferPrefetchWhen, zE as \u0275\u0275deferWhen, oE as \u0275\u0275defineComponent, iE as \u0275\u0275defineDirective, F as \u0275\u0275defineInjectable, Ko as \u0275\u0275defineInjector, lf as \u0275\u0275defineNgModule, sE as \u0275\u0275definePipe, Po as \u0275\u0275directiveInject, rl as \u0275\u0275disableBindings, Of as \u0275\u0275domElement, Lf as \u0275\u0275domElementContainer, Pf as \u0275\u0275domElementContainerEnd, Ga as \u0275\u0275domElementContainerStart, Ua as \u0275\u0275domElementEnd, $a as \u0275\u0275domElementStart, Wf as \u0275\u0275domListener, jf as \u0275\u0275domProperty, ff as \u0275\u0275domTemplate, Af as \u0275\u0275element, xf as \u0275\u0275elementContainer, pi as \u0275\u0275elementContainerEnd, qa as \u0275\u0275elementContainerStart, Ba as \u0275\u0275elementEnd, Ha as \u0275\u0275elementStart, ol as \u0275\u0275enableBindings, CT as \u0275\u0275getComponentDepsFactory, OI as \u0275\u0275getCurrentView, im as \u0275\u0275getInheritedFactory, NT as \u0275\u0275getReplaceMetadataURL, QI as \u0275\u0275i18n, YI as \u0275\u0275i18nApply, ZI as \u0275\u0275i18nAttributes, $f as \u0275\u0275i18nEnd, Uf as \u0275\u0275i18nExp, KI as \u0275\u0275i18nPostprocess, Bf as \u0275\u0275i18nStart, de as \u0275\u0275inject, zs as \u0275\u0275injectAttribute, VD as \u0275\u0275interpolate, HD as \u0275\u0275interpolate1, BD as \u0275\u0275interpolate2, $D as \u0275\u0275interpolate3, UD as \u0275\u0275interpolate4, qD as \u0275\u0275interpolate5, GD as \u0275\u0275interpolate6, WD as \u0275\u0275interpolate7, zD as \u0275\u0275interpolate8, QD as \u0275\u0275interpolateV, Mv as \u0275\u0275invalidFactory, Ai as \u0275\u0275invalidFactoryDep, qf as \u0275\u0275listener, rD as \u0275\u0275loadQuery, Il as \u0275\u0275namespaceHTML, El as \u0275\u0275namespaceMathML, vl as \u0275\u0275namespaceSVG, JI as \u0275\u0275nextContext, wF as \u0275\u0275ngDeclareClassMetadata, _F as \u0275\u0275ngDeclareClassMetadataAsync, SF as \u0275\u0275ngDeclareComponent, NF as \u0275\u0275ngDeclareDirective, bF as \u0275\u0275ngDeclareFactory, RF as \u0275\u0275ngDeclareInjectable, AF as \u0275\u0275ngDeclareInjector, OF as \u0275\u0275ngDeclareNgModule, kF as \u0275\u0275ngDeclarePipe, mT as \u0275\u0275pipe, yT as \u0275\u0275pipeBind1, vT as \u0275\u0275pipeBind2, ET as \u0275\u0275pipeBind3, IT as \u0275\u0275pipeBind4, DT as \u0275\u0275pipeBindV, eD as \u0275\u0275projection, XI as \u0275\u0275projectionDef, Rf as \u0275\u0275property, tT as \u0275\u0275pureFunction0, nT as \u0275\u0275pureFunction1, oT as \u0275\u0275pureFunction2, rT as \u0275\u0275pureFunction3, iT as \u0275\u0275pureFunction4, sT as \u0275\u0275pureFunction5, aT as \u0275\u0275pureFunction6, cT as \u0275\u0275pureFunction7, lT as \u0275\u0275pureFunction8, uT as \u0275\u0275pureFunctionV, aD as \u0275\u0275queryAdvance, oD as \u0275\u0275queryRefresh, FD as \u0275\u0275readContextLet, cD as \u0275\u0275reference, sf as \u0275\u0275registerNgModuleType, bI as \u0275\u0275repeater, SI as \u0275\u0275repeaterCreate, _I as \u0275\u0275repeaterTrackByIdentity, wI as \u0275\u0275repeaterTrackByIndex, wT as \u0275\u0275replaceMetadata, al as \u0275\u0275resetView, _d as \u0275\u0275resolveBody, gy as \u0275\u0275resolveDocument, hy as \u0275\u0275resolveWindow, sl as \u0275\u0275restoreView, sy as \u0275\u0275sanitizeHtml, wd as \u0275\u0275sanitizeResourceUrl, cy as \u0275\u0275sanitizeScript, ay as \u0275\u0275sanitizeStyle, Nd as \u0275\u0275sanitizeUrl, dy as \u0275\u0275sanitizeUrlOrResourceUrl, XD as \u0275\u0275setComponentScope, eT as \u0275\u0275setNgModuleScope, LD as \u0275\u0275storeLet, pD as \u0275\u0275styleMap, Qf as \u0275\u0275styleProp, Gf as \u0275\u0275syntheticHostListener, Vf as \u0275\u0275syntheticHostProperty, df as \u0275\u0275template, TT as \u0275\u0275templateRefExtractor, TD as \u0275\u0275text, Yf as \u0275\u0275textInterpolate, Wa as \u0275\u0275textInterpolate1, Kf as \u0275\u0275textInterpolate2, Jf as \u0275\u0275textInterpolate3, Xf as \u0275\u0275textInterpolate4, ep as \u0275\u0275textInterpolate5, tp as \u0275\u0275textInterpolate6, np as \u0275\u0275textInterpolate7, op as \u0275\u0275textInterpolate8, rp as \u0275\u0275textInterpolateV, ly as \u0275\u0275trustConstantHtml, uy as \u0275\u0275trustConstantResourceUrl, xD as \u0275\u0275twoWayBindingSet, sp as \u0275\u0275twoWayListener, ip as \u0275\u0275twoWayProperty, Xv as \u0275\u0275validateIframeAttribute, nD as \u0275\u0275viewQuery, sD as \u0275\u0275viewQuerySignal };
/*! Bundled license information:

@angular/core/fesm2022/root_effect_scheduler.mjs:
@angular/core/fesm2022/attribute.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/resource.mjs:
@angular/core/fesm2022/primitives/event-dispatch.mjs:
@angular/core/fesm2022/core.mjs:
  (**
   * @license Angular v20.3.0
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)

@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/debug_node.mjs:
@angular/core/fesm2022/core.mjs:
@angular/core/fesm2022/core.mjs:
  (*!
   * @license
   * Copyright Google LLC All Rights Reserved.
   *
   * Use of this source code is governed by an MIT-style license that can be
   * found in the LICENSE file at https://angular.dev/license
   *)
*/
