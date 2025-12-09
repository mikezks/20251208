import { a as N, b as Q } from "@nf-internal/chunk-EQDQRRRY";
import { \u0275DomAdapter as Ve, \u0275setRootDomAdapter as ze, \u0275parseCookieValue as Ge, \u0275getDOM as he, DOCUMENT as A, \u0275PLATFORM_BROWSER_ID as $e, XhrFactory as Ze, CommonModule as Ye } from "@angular/common";
import * as m from "@angular/core";
import { \u0275global as E, \u0275RuntimeError as Ke, \u0275internalCreateApplication as me, PLATFORM_ID as Xe, PLATFORM_INITIALIZER as We, createPlatformFactory as Je, platformCore as qe, InjectionToken as qt, \u0275TESTABILITY_GETTER as Y, \u0275TESTABILITY as Qe, Testability as K, NgZone as ue, TestabilityRegistry as fe, \u0275INJECTOR_SCOPE as et, ErrorHandler as ge, RendererFactory2 as tt, ApplicationModule as nt, \u0275setDocument as rt } from "@angular/core";
import { DOCUMENT as re, \u0275getDOM as Oe } from "@angular/common";
import * as c from "@angular/core";
import { InjectionToken as oe, \u0275RuntimeError as z, APP_ID as se, CSP_NONCE as ie, PLATFORM_ID as ae, \u0275getAnimationElementRemovalRegistry as Ne, ViewEncapsulation as L, \u0275ANIMATIONS_DISABLED as Le, MAX_ANIMATION_TIMEOUT as He, \u0275TracingService as Pe, RendererStyleFlags2 as H } from "@angular/core";
var M = new oe(""), x = (() => { class n {
    _zone;
    _plugins;
    _eventNameToPlugin = new Map;
    constructor(e, t) { this._zone = t, e.forEach(o => { o.manager = this; }), this._plugins = e.slice().reverse(); }
    addEventListener(e, t, o, s) { return this._findPluginFor(t).addEventListener(e, t, o, s); }
    getZone() { return this._zone; }
    _findPluginFor(e) { let t = this._eventNameToPlugin.get(e); if (t)
        return t; if (t = this._plugins.find(s => s.supports(e)), !t)
        throw new z(5101, !1); return this._eventNameToPlugin.set(e, t), t; }
    static \u0275fac = function (t) { return new (t || n)(c.\u0275\u0275inject(M), c.\u0275\u0275inject(c.NgZone)); };
    static \u0275prov = c.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), y = class {
    _doc;
    constructor(r) { this._doc = r; }
    manager;
}, P = "ng-app-id";
function ee(n) { for (let r of n)
    r.remove(); }
function te(n, r) { let e = r.createElement("style"); return e.textContent = n, e; }
function ke(n, r, e, t) { let o = n.head?.querySelectorAll(`style[${P}="${r}"],link[${P}="${r}"]`); if (o)
    for (let s of o)
        s.removeAttribute(P), s instanceof HTMLLinkElement ? t.set(s.href.slice(s.href.lastIndexOf("/") + 1), { usage: 0, elements: [s] }) : s.textContent && e.set(s.textContent, { usage: 0, elements: [s] }); }
function G(n, r) { let e = r.createElement("link"); return e.setAttribute("rel", "stylesheet"), e.setAttribute("href", n), e; }
var j = (() => { class n {
    doc;
    appId;
    nonce;
    inline = new Map;
    external = new Map;
    hosts = new Set;
    constructor(e, t, o, s = {}) { this.doc = e, this.appId = t, this.nonce = o, ke(e, t, this.inline, this.external), this.hosts.add(e.head); }
    addStyles(e, t) { for (let o of e)
        this.addUsage(o, this.inline, te); t?.forEach(o => this.addUsage(o, this.external, G)); }
    removeStyles(e, t) { for (let o of e)
        this.removeUsage(o, this.inline); t?.forEach(o => this.removeUsage(o, this.external)); }
    addUsage(e, t, o) { let s = t.get(e); s ? s.usage++ : t.set(e, { usage: 1, elements: [...this.hosts].map(i => this.addElement(i, o(e, this.doc))) }); }
    removeUsage(e, t) { let o = t.get(e); o && (o.usage--, o.usage <= 0 && (ee(o.elements), t.delete(e))); }
    ngOnDestroy() { for (let [, { elements: e }] of [...this.inline, ...this.external])
        ee(e); this.hosts.clear(); }
    addHost(e) { this.hosts.add(e); for (let [t, { elements: o }] of this.inline)
        o.push(this.addElement(e, te(t, this.doc))); for (let [t, { elements: o }] of this.external)
        o.push(this.addElement(e, G(t, this.doc))); }
    removeHost(e) { this.hosts.delete(e); }
    addElement(e, t) { return this.nonce && t.setAttribute("nonce", this.nonce), typeof ngServerMode < "u" && ngServerMode && t.setAttribute(P, this.appId), e.appendChild(t); }
    static \u0275fac = function (t) { return new (t || n)(c.\u0275\u0275inject(re), c.\u0275\u0275inject(se), c.\u0275\u0275inject(ie, 8), c.\u0275\u0275inject(ae)); };
    static \u0275prov = c.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), V = { svg: "http://www.w3.org/2000/svg", xhtml: "http://www.w3.org/1999/xhtml", xlink: "http://www.w3.org/1999/xlink", xml: "http://www.w3.org/XML/1998/namespace", xmlns: "http://www.w3.org/2000/xmlns/", math: "http://www.w3.org/1998/Math/MathML" }, Z = /%COMP%/g;
var ce = "%COMP%", xe = `_nghost-${ce}`, je = `_ngcontent-${ce}`, Ue = !0, le = new oe("", { providedIn: "root", factory: () => Ue });
function Be(n) { return je.replace(Z, n); }
function Fe(n) { return xe.replace(Z, n); }
function de(n, r) { return r.map(e => e.replace(Z, n)); }
var U = (() => { class n {
    eventManager;
    sharedStylesHost;
    appId;
    removeStylesOnCompDestroy;
    doc;
    platformId;
    ngZone;
    nonce;
    animationDisabled;
    maxAnimationTimeout;
    tracingService;
    rendererByCompId = new Map;
    defaultRenderer;
    platformIsServer;
    registry;
    constructor(e, t, o, s, i, a, l, f = null, p, h, u = null) { this.eventManager = e, this.sharedStylesHost = t, this.appId = o, this.removeStylesOnCompDestroy = s, this.doc = i, this.platformId = a, this.ngZone = l, this.nonce = f, this.animationDisabled = p, this.maxAnimationTimeout = h, this.tracingService = u, this.platformIsServer = typeof ngServerMode < "u" && ngServerMode, this.defaultRenderer = new w(e, i, l, this.platformIsServer, this.tracingService, this.registry = Ne(), this.maxAnimationTimeout); }
    createRenderer(e, t) { if (!e || !t)
        return this.defaultRenderer; typeof ngServerMode < "u" && ngServerMode && t.encapsulation === L.ShadowDom && (t = Q(N({}, t), { encapsulation: L.Emulated })); let o = this.getOrCreateRenderer(e, t); return o instanceof k ? o.applyToHost(e) : o instanceof D && o.applyStyles(), o; }
    getOrCreateRenderer(e, t) { let o = this.rendererByCompId, s = o.get(t.id); if (!s) {
        let i = this.doc, a = this.ngZone, l = this.eventManager, f = this.sharedStylesHost, p = this.removeStylesOnCompDestroy, h = this.platformIsServer, u = this.tracingService;
        switch (t.encapsulation) {
            case L.Emulated:
                s = new k(l, f, t, this.appId, p, i, a, h, u, this.registry, this.animationDisabled, this.maxAnimationTimeout);
                break;
            case L.ShadowDom: return new $(l, f, e, t, i, a, this.nonce, h, u, this.registry, this.maxAnimationTimeout);
            default:
                s = new D(l, f, t, p, i, a, h, u, this.registry, this.animationDisabled, this.maxAnimationTimeout);
                break;
        }
        o.set(t.id, s);
    } return s; }
    ngOnDestroy() { this.rendererByCompId.clear(); }
    componentReplaced(e) { this.rendererByCompId.delete(e); }
    static \u0275fac = function (t) { return new (t || n)(c.\u0275\u0275inject(x), c.\u0275\u0275inject(j), c.\u0275\u0275inject(se), c.\u0275\u0275inject(le), c.\u0275\u0275inject(re), c.\u0275\u0275inject(ae), c.\u0275\u0275inject(c.NgZone), c.\u0275\u0275inject(ie), c.\u0275\u0275inject(Le), c.\u0275\u0275inject(He), c.\u0275\u0275inject(Pe, 8)); };
    static \u0275prov = c.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), w = class {
    eventManager;
    doc;
    ngZone;
    platformIsServer;
    tracingService;
    registry;
    maxAnimationTimeout;
    data = Object.create(null);
    throwOnSyntheticProps = !0;
    constructor(r, e, t, o, s, i, a) { this.eventManager = r, this.doc = e, this.ngZone = t, this.platformIsServer = o, this.tracingService = s, this.registry = i, this.maxAnimationTimeout = a; }
    destroy() { }
    destroyNode = null;
    createElement(r, e) { return e ? this.doc.createElementNS(V[e] || e, r) : this.doc.createElement(r); }
    createComment(r) { return this.doc.createComment(r); }
    createText(r) { return this.doc.createTextNode(r); }
    appendChild(r, e) { (ne(r) ? r.content : r).appendChild(e); }
    insertBefore(r, e, t) { r && (ne(r) ? r.content : r).insertBefore(e, t); }
    removeChild(r, e) { let { elements: t } = this.registry; if (t) {
        t.animate(e, () => e.remove(), this.maxAnimationTimeout);
        return;
    } e.remove(); }
    selectRootElement(r, e) { let t = typeof r == "string" ? this.doc.querySelector(r) : r; if (!t)
        throw new z(-5104, !1); return e || (t.textContent = ""), t; }
    parentNode(r) { return r.parentNode; }
    nextSibling(r) { return r.nextSibling; }
    setAttribute(r, e, t, o) { if (o) {
        e = o + ":" + e;
        let s = V[o];
        s ? r.setAttributeNS(s, e, t) : r.setAttribute(e, t);
    }
    else
        r.setAttribute(e, t); }
    removeAttribute(r, e, t) { if (t) {
        let o = V[t];
        o ? r.removeAttributeNS(o, e) : r.removeAttribute(`${t}:${e}`);
    }
    else
        r.removeAttribute(e); }
    addClass(r, e) { r.classList.add(e); }
    removeClass(r, e) { r.classList.remove(e); }
    setStyle(r, e, t, o) { o & (H.DashCase | H.Important) ? r.style.setProperty(e, t, o & H.Important ? "important" : "") : r.style[e] = t; }
    removeStyle(r, e, t) { t & H.DashCase ? r.style.removeProperty(e) : r.style[e] = ""; }
    setProperty(r, e, t) { r != null && (r[e] = t); }
    setValue(r, e) { r.nodeValue = e; }
    listen(r, e, t, o) { if (typeof r == "string" && (r = Oe().getGlobalEventTarget(this.doc, r), !r))
        throw new z(5102, !1); let s = this.decoratePreventDefault(t); return this.tracingService?.wrapEventListener && (s = this.tracingService.wrapEventListener(r, e, s)), this.eventManager.addEventListener(r, e, s, o); }
    decoratePreventDefault(r) { return e => { if (e === "__ngUnwrap__")
        return r; (typeof ngServerMode < "u" && ngServerMode ? this.ngZone.runGuarded(() => r(e)) : r(e)) === !1 && e.preventDefault(); }; }
};
function ne(n) { return n.tagName === "TEMPLATE" && n.content !== void 0; }
var $ = class extends w {
    sharedStylesHost;
    hostEl;
    shadowRoot;
    constructor(r, e, t, o, s, i, a, l, f, p, h) { super(r, s, i, l, f, p, h), this.sharedStylesHost = e, this.hostEl = t, this.shadowRoot = t.attachShadow({ mode: "open" }), this.sharedStylesHost.addHost(this.shadowRoot); let u = o.styles; u = de(o.id, u); for (let _ of u) {
        let S = document.createElement("style");
        a && S.setAttribute("nonce", a), S.textContent = _, this.shadowRoot.appendChild(S);
    } let g = o.getExternalStyles?.(); if (g)
        for (let _ of g) {
            let S = G(_, s);
            a && S.setAttribute("nonce", a), this.shadowRoot.appendChild(S);
        } }
    nodeOrShadowRoot(r) { return r === this.hostEl ? this.shadowRoot : r; }
    appendChild(r, e) { return super.appendChild(this.nodeOrShadowRoot(r), e); }
    insertBefore(r, e, t) { return super.insertBefore(this.nodeOrShadowRoot(r), e, t); }
    removeChild(r, e) { return super.removeChild(null, e); }
    parentNode(r) { return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(r))); }
    destroy() { this.sharedStylesHost.removeHost(this.shadowRoot); }
}, D = class extends w {
    sharedStylesHost;
    removeStylesOnCompDestroy;
    styles;
    styleUrls;
    _animationDisabled;
    constructor(r, e, t, o, s, i, a, l, f, p, h, u) { super(r, s, i, a, l, f, h), this.sharedStylesHost = e, this.removeStylesOnCompDestroy = o, this._animationDisabled = p; let g = t.styles; this.styles = u ? de(u, g) : g, this.styleUrls = t.getExternalStyles?.(u); }
    applyStyles() { this.sharedStylesHost.addStyles(this.styles, this.styleUrls); }
    destroy() { if (this.removeStylesOnCompDestroy) {
        if ((typeof ngServerMode > "u" || !ngServerMode) && !this._animationDisabled && this.registry.elements) {
            this.ngZone.runOutsideAngular(() => { setTimeout(() => { this.sharedStylesHost.removeStyles(this.styles, this.styleUrls); }, this.maxAnimationTimeout); });
            return;
        }
        this.sharedStylesHost.removeStyles(this.styles, this.styleUrls);
    } }
}, k = class extends D {
    contentAttr;
    hostAttr;
    constructor(r, e, t, o, s, i, a, l, f, p, h, u) { let g = o + "-" + t.id; super(r, e, t, s, i, a, l, f, p, h, u, g), this.contentAttr = Be(g), this.hostAttr = Fe(g); }
    applyToHost(r) { this.applyStyles(), this.setAttribute(r, this.hostAttr, ""); }
    createElement(r, e) { let t = super.createElement(r, e); return super.setAttribute(t, this.contentAttr, ""), t; }
};
var B = class n extends Ve {
    supportsDOMEvents = !0;
    static makeCurrent() { ze(new n); }
    onAndCancel(r, e, t, o) { return r.addEventListener(e, t, o), () => { r.removeEventListener(e, t, o); }; }
    dispatchEvent(r, e) { r.dispatchEvent(e); }
    remove(r) { r.remove(); }
    createElement(r, e) { return e = e || this.getDefaultDocument(), e.createElement(r); }
    createHtmlDocument() { return document.implementation.createHTMLDocument("fakeTitle"); }
    getDefaultDocument() { return document; }
    isElementNode(r) { return r.nodeType === Node.ELEMENT_NODE; }
    isShadowRoot(r) { return r instanceof DocumentFragment; }
    getGlobalEventTarget(r, e) { return e === "window" ? window : e === "document" ? r : e === "body" ? r.body : null; }
    getBaseHref(r) { let e = ot(); return e == null ? null : st(e); }
    resetBaseElement() { R = null; }
    getUserAgent() { return window.navigator.userAgent; }
    getCookie(r) { return Ge(document.cookie, r); }
}, R = null;
function ot() { return R = R || document.head.querySelector("base"), R ? R.getAttribute("href") : null; }
function st(n) { return new URL(n, document.baseURI).pathname; }
var F = class {
    addToWindow(r) { E.getAngularTestability = (t, o = !0) => { let s = r.findTestabilityInTree(t, o); if (s == null)
        throw new Ke(5103, !1); return s; }, E.getAllAngularTestabilities = () => r.getAllTestabilities(), E.getAllAngularRootElements = () => r.getAllRootElements(); let e = t => { let o = E.getAllAngularTestabilities(), s = o.length, i = function () { s--, s == 0 && t(); }; o.forEach(a => { a.whenStable(i); }); }; E.frameworkStabilizers || (E.frameworkStabilizers = []), E.frameworkStabilizers.push(e); }
    findTestabilityInTree(r, e, t) { if (e == null)
        return null; let o = r.getTestability(e); return o ?? (t ? he().isShadowRoot(e) ? this.findTestabilityInTree(r, e.host, !0) : this.findTestabilityInTree(r, e.parentElement, !0) : null); }
}, it = (() => { class n {
    build() { return new XMLHttpRequest; }
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), ve = (() => { class n extends y {
    constructor(e) { super(e); }
    supports(e) { return !0; }
    addEventListener(e, t, o, s) { return e.addEventListener(t, o, s), () => this.removeEventListener(e, t, o, s); }
    removeEventListener(e, t, o, s) { return e.removeEventListener(t, o, s); }
    static \u0275fac = function (t) { return new (t || n)(m.\u0275\u0275inject(A)); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), pe = ["alt", "control", "meta", "shift"], at = { "\b": "Backspace", "	": "Tab", "\x7F": "Delete", "\x1B": "Escape", Del: "Delete", Esc: "Escape", Left: "ArrowLeft", Right: "ArrowRight", Up: "ArrowUp", Down: "ArrowDown", Menu: "ContextMenu", Scroll: "ScrollLock", Win: "OS" }, ct = { alt: n => n.altKey, control: n => n.ctrlKey, meta: n => n.metaKey, shift: n => n.shiftKey }, ye = (() => { class n extends y {
    constructor(e) { super(e); }
    supports(e) { return n.parseEventName(e) != null; }
    addEventListener(e, t, o, s) { let i = n.parseEventName(t), a = n.eventCallback(i.fullKey, o, this.manager.getZone()); return this.manager.getZone().runOutsideAngular(() => he().onAndCancel(e, i.domEventName, a, s)); }
    static parseEventName(e) { let t = e.toLowerCase().split("."), o = t.shift(); if (t.length === 0 || !(o === "keydown" || o === "keyup"))
        return null; let s = n._normalizeKey(t.pop()), i = "", a = t.indexOf("code"); if (a > -1 && (t.splice(a, 1), i = "code."), pe.forEach(f => { let p = t.indexOf(f); p > -1 && (t.splice(p, 1), i += f + "."); }), i += s, t.length != 0 || s.length === 0)
        return null; let l = {}; return l.domEventName = o, l.fullKey = i, l; }
    static matchEventFullKeyCode(e, t) { let o = at[e.key] || e.key, s = ""; return t.indexOf("code.") > -1 && (o = e.code, s = "code."), o == null || !o ? !1 : (o = o.toLowerCase(), o === " " ? o = "space" : o === "." && (o = "dot"), pe.forEach(i => { if (i !== o) {
        let a = ct[i];
        a(e) && (s += i + ".");
    } }), s += o, s === t); }
    static eventCallback(e, t, o) { return s => { n.matchEventFullKeyCode(s, e) && o.runGuarded(() => t(s)); }; }
    static _normalizeKey(e) { return e === "esc" ? "escape" : e; }
    static \u0275fac = function (t) { return new (t || n)(m.\u0275\u0275inject(A)); };
    static \u0275prov = m.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })();
function lt(n, r, e) { let t = N({ rootComponent: n, platformRef: e?.platformRef }, Ee(r)); return me(t); }
function dt(n) { return me(Ee(n)); }
function Ee(n) { return { appProviders: [...Te, ...n?.providers ?? []], platformProviders: Se }; }
function ut() { return [...Me]; }
function ft() { B.makeCurrent(); }
function pt() { return new ge; }
function ht() { return rt(document), document; }
var Se = [{ provide: Xe, useValue: $e }, { provide: We, useValue: ft, multi: !0 }, { provide: A, useFactory: ht }], mt = Je(qe, "browser", Se);
var Me = [{ provide: Y, useClass: F }, { provide: Qe, useClass: K, deps: [ue, fe, Y] }, { provide: K, useClass: K, deps: [ue, fe, Y] }], Te = [{ provide: et, useValue: "root" }, { provide: ge, useFactory: pt }, { provide: M, useClass: ve, multi: !0, deps: [A] }, { provide: M, useClass: ye, multi: !0, deps: [A] }, U, j, x, { provide: tt, useExisting: U }, { provide: Ze, useClass: it }, []], gt = (() => { class n {
    constructor() { }
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275mod = m.\u0275\u0275defineNgModule({ type: n });
    static \u0275inj = m.\u0275\u0275defineInjector({ providers: [...Te, ...Me], imports: [Ye, nt] });
} return n; })();
import { \u0275getDOM as De, DOCUMENT as b } from "@angular/common";
import { \u0275getDOM as kn } from "@angular/common";
import * as d from "@angular/core";
import { \u0275global as _e, ApplicationRef as vt, InjectionToken as Re, \u0275Console as ln, Optional as yt, Injector as Et, \u0275RuntimeError as X, SecurityContext as T, \u0275allowSanitizationBypassAndThrow as I, \u0275unwrapSafeValue as C, \u0275_sanitizeUrl as St, \u0275_sanitizeHtml as Mt, \u0275bypassSanitizationTrustHtml as Tt, \u0275bypassSanitizationTrustStyle as _t, \u0275bypassSanitizationTrustScript as wt, \u0275bypassSanitizationTrustUrl as Dt, \u0275bypassSanitizationTrustResourceUrl as Rt, \u0275withI18nSupport as At, \u0275withEventReplay as It, \u0275withIncrementalHydration as Ct, makeEnvironmentProviders as bt, \u0275withDomHydration as Ot, ENVIRONMENT_INITIALIZER as pn, inject as hn, NgZone as mn, \u0275ZONELESS_ENABLED as gn, \u0275formatRuntimeError as vn, \u0275IS_ENABLED_BLOCKING_INITIAL_NAVIGATION as yn, Version as Nt } from "@angular/core";
import { \u0275withHttpTransferCache as Ae } from "@angular/common/http";
var Mn = (() => { class n {
    _doc;
    _dom;
    constructor(e) { this._doc = e, this._dom = De(); }
    addTag(e, t = !1) { return e ? this._getOrCreateElement(e, t) : null; }
    addTags(e, t = !1) { return e ? e.reduce((o, s) => (s && o.push(this._getOrCreateElement(s, t)), o), []) : []; }
    getTag(e) { return e && this._doc.querySelector(`meta[${e}]`) || null; }
    getTags(e) { if (!e)
        return []; let t = this._doc.querySelectorAll(`meta[${e}]`); return t ? [].slice.call(t) : []; }
    updateTag(e, t) { if (!e)
        return null; t = t || this._parseSelector(e); let o = this.getTag(t); return o ? this._setMetaElementAttributes(e, o) : this._getOrCreateElement(e, !0); }
    removeTag(e) { this.removeTagElement(this.getTag(e)); }
    removeTagElement(e) { e && this._dom.remove(e); }
    _getOrCreateElement(e, t = !1) { if (!t) {
        let i = this._parseSelector(e), a = this.getTags(i).filter(l => this._containsAttributes(e, l))[0];
        if (a !== void 0)
            return a;
    } let o = this._dom.createElement("meta"); return this._setMetaElementAttributes(e, o), this._doc.getElementsByTagName("head")[0].appendChild(o), o; }
    _setMetaElementAttributes(e, t) { return Object.keys(e).forEach(o => t.setAttribute(this._getMetaKeyMap(o), e[o])), t; }
    _parseSelector(e) { let t = e.name ? "name" : "property"; return `${t}="${e[t]}"`; }
    _containsAttributes(e, t) { return Object.keys(e).every(o => t.getAttribute(this._getMetaKeyMap(o)) === e[o]); }
    _getMetaKeyMap(e) { return Lt[e] || e; }
    static \u0275fac = function (t) { return new (t || n)(d.\u0275\u0275inject(b)); };
    static \u0275prov = d.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac, providedIn: "root" });
} return n; })(), Lt = { httpEquiv: "http-equiv" }, Tn = (() => { class n {
    _doc;
    constructor(e) { this._doc = e; }
    getTitle() { return this._doc.title; }
    setTitle(e) { this._doc.title = e || ""; }
    static \u0275fac = function (t) { return new (t || n)(d.\u0275\u0275inject(b)); };
    static \u0275prov = d.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac, providedIn: "root" });
} return n; })();
function Ie(n, r) { if (typeof COMPILED > "u" || !COMPILED) {
    let e = _e.ng = _e.ng || {};
    e[n] = r;
} }
var W = class {
    msPerTick;
    numTicks;
    constructor(r, e) { this.msPerTick = r, this.numTicks = e; }
}, J = class {
    appRef;
    constructor(r) { this.appRef = r.injector.get(vt); }
    timeChangeDetection(r) { let e = r && r.record, t = "Change Detection"; e && "profile" in console && typeof console.profile == "function" && console.profile(t); let o = performance.now(), s = 0; for (; s < 5 || performance.now() - o < 500;)
        this.appRef.tick(), s++; let i = performance.now(); e && "profileEnd" in console && typeof console.profileEnd == "function" && console.profileEnd(t); let a = (i - o) / s; return console.log(`ran ${s} change detection cycles`), console.log(`${a.toFixed(2)} ms per check`), new W(a, s); }
}, Ce = "profiler";
function _n(n) { return Ie(Ce, new J(n)), n; }
function wn() { Ie(Ce, null); }
var we = class {
    static all() { return () => !0; }
    static css(r) { return e => e.nativeElement != null ? Ht(e.nativeElement, r) : !1; }
    static directive(r) { return e => e.providerTokens.indexOf(r) !== -1; }
};
function Ht(n, r) { return De().isElementNode(n) ? n.matches && n.matches(r) || n.msMatchesSelector && n.msMatchesSelector(r) || n.webkitMatchesSelector && n.webkitMatchesSelector(r) : !1; }
var Pt = { pan: !0, panstart: !0, panmove: !0, panend: !0, pancancel: !0, panleft: !0, panright: !0, panup: !0, pandown: !0, pinch: !0, pinchstart: !0, pinchmove: !0, pinchend: !0, pinchcancel: !0, pinchin: !0, pinchout: !0, press: !0, pressup: !0, rotate: !0, rotatestart: !0, rotatemove: !0, rotateend: !0, rotatecancel: !0, swipe: !0, swipeleft: !0, swiperight: !0, swipeup: !0, swipedown: !0, tap: !0, doubletap: !0 }, q = new Re(""), be = new Re(""), kt = (() => { class n {
    events = [];
    overrides = {};
    options;
    buildHammer(e) { let t = new Hammer(e, this.options); t.get("pinch").set({ enable: !0 }), t.get("rotate").set({ enable: !0 }); for (let o in this.overrides)
        t.get(o).set(this.overrides[o]); return t; }
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275prov = d.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), xt = (() => { class n extends y {
    _config;
    _injector;
    loader;
    _loaderPromise = null;
    constructor(e, t, o, s) { super(e), this._config = t, this._injector = o, this.loader = s; }
    supports(e) { return !(!Pt.hasOwnProperty(e.toLowerCase()) && !this.isCustomEvent(e) || !window.Hammer && !this.loader); }
    addEventListener(e, t, o) { let s = this.manager.getZone(); if (t = t.toLowerCase(), !window.Hammer && this.loader) {
        this._loaderPromise = this._loaderPromise || s.runOutsideAngular(() => this.loader());
        let i = !1, a = () => { i = !0; };
        return s.runOutsideAngular(() => this._loaderPromise.then(() => { if (!window.Hammer) {
            a = () => { };
            return;
        } i || (a = this.addEventListener(e, t, o)); }).catch(() => { a = () => { }; })), () => { a(); };
    } return s.runOutsideAngular(() => { let i = this._config.buildHammer(e), a = function (l) { s.runGuarded(function () { o(l); }); }; return i.on(t, a), () => { i.off(t, a), typeof i.destroy == "function" && i.destroy(); }; }); }
    isCustomEvent(e) { return this._config.events.indexOf(e) > -1; }
    static \u0275fac = function (t) { return new (t || n)(d.\u0275\u0275inject(b), d.\u0275\u0275inject(q), d.\u0275\u0275inject(d.Injector), d.\u0275\u0275inject(be, 8)); };
    static \u0275prov = d.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac });
} return n; })(), Dn = (() => { class n {
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275mod = d.\u0275\u0275defineNgModule({ type: n });
    static \u0275inj = d.\u0275\u0275defineInjector({ providers: [{ provide: M, useClass: xt, multi: !0, deps: [b, q, Et, [new yt, be]] }, { provide: q, useClass: kt }] });
} return n; })(), jt = (() => { class n {
    static \u0275fac = function (t) { return new (t || n); };
    static \u0275prov = d.\u0275\u0275defineInjectable({ token: n, factory: function (t) { let o = null; return t ? o = new (t || n) : o = d.\u0275\u0275inject(Ut), o; }, providedIn: "root" });
} return n; })(), Ut = (() => { class n extends jt {
    _doc;
    constructor(e) { super(), this._doc = e; }
    sanitize(e, t) { if (t == null)
        return null; switch (e) {
        case T.NONE: return t;
        case T.HTML: return I(t, "HTML") ? C(t) : Mt(this._doc, String(t)).toString();
        case T.STYLE: return I(t, "Style") ? C(t) : t;
        case T.SCRIPT:
            if (I(t, "Script"))
                return C(t);
            throw new X(5200, !1);
        case T.URL: return I(t, "URL") ? C(t) : St(String(t));
        case T.RESOURCE_URL:
            if (I(t, "ResourceURL"))
                return C(t);
            throw new X(5201, !1);
        default: throw new X(5202, !1);
    } }
    bypassSecurityTrustHtml(e) { return Tt(e); }
    bypassSecurityTrustStyle(e) { return _t(e); }
    bypassSecurityTrustScript(e) { return wt(e); }
    bypassSecurityTrustUrl(e) { return Dt(e); }
    bypassSecurityTrustResourceUrl(e) { return Rt(e); }
    static \u0275fac = function (t) { return new (t || n)(d.\u0275\u0275inject(b)); };
    static \u0275prov = d.\u0275\u0275defineInjectable({ token: n, factory: n.\u0275fac, providedIn: "root" });
} return n; })(), v = (function (n) { return n[n.NoHttpTransferCache = 0] = "NoHttpTransferCache", n[n.HttpTransferCacheOptions = 1] = "HttpTransferCacheOptions", n[n.I18nSupport = 2] = "I18nSupport", n[n.EventReplay = 3] = "EventReplay", n[n.IncrementalHydration = 4] = "IncrementalHydration", n; })(v || {});
function O(n, r = [], e = {}) { return { \u0275kind: n, \u0275providers: r }; }
function Rn() { return O(v.NoHttpTransferCache); }
function An(n) { return O(v.HttpTransferCacheOptions, Ae(n)); }
function In() { return O(v.I18nSupport, At()); }
function Cn() { return O(v.EventReplay, It()); }
function bn() { return O(v.IncrementalHydration, Ct()); }
function On(...n) { let r = [], e = new Set; for (let { \u0275providers: o, \u0275kind: s } of n)
    e.add(s), o.length && r.push(o); let t = e.has(v.HttpTransferCacheOptions); return bt([[], [], Ot(), e.has(v.NoHttpTransferCache) || t ? [] : Ae({}), r]); }
var Nn = new Nt("20.3.0");
export { gt as BrowserModule, we as By, jt as DomSanitizer, M as EVENT_MANAGER_PLUGINS, x as EventManager, y as EventManagerPlugin, q as HAMMER_GESTURE_CONFIG, be as HAMMER_LOADER, kt as HammerGestureConfig, Dn as HammerModule, v as HydrationFeatureKind, Mn as Meta, le as REMOVE_STYLES_ON_COMPONENT_DESTROY, Tn as Title, Nn as VERSION, lt as bootstrapApplication, dt as createApplication, wn as disableDebugTools, _n as enableDebugTools, mt as platformBrowser, On as provideClientHydration, ut as provideProtractorTestingSupport, Cn as withEventReplay, An as withHttpTransferCacheOptions, In as withI18nSupport, bn as withIncrementalHydration, Rn as withNoHttpTransferCache, B as \u0275BrowserDomAdapter, F as \u0275BrowserGetTestability, ve as \u0275DomEventsPlugin, U as \u0275DomRendererFactory2, Ut as \u0275DomSanitizerImpl, xt as \u0275HammerGesturesPlugin, ye as \u0275KeyEventsPlugin, j as \u0275SharedStylesHost, kn as \u0275getDOM };
/*! Bundled license information:

@angular/platform-browser/fesm2022/dom_renderer.mjs:
@angular/platform-browser/fesm2022/browser.mjs:
@angular/platform-browser/fesm2022/platform-browser.mjs:
  (**
   * @license Angular v20.3.0
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
