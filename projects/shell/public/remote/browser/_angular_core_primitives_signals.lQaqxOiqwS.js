import { A as U, B as G, C as V, D as B, E as b, F as j, G as q, H, I as z, J, a as y, b as s, c as A, d as E, e as c, f as N, g as l, h as P, i as D, j as w, k, l as v, m as a, n as I, o as i, p as f, q as d, r as p, s as O, t as W, u as _, v as R, w as x, x as L, y as M, z as T } from "@nf-internal/chunk-VXB7DLWE";
import { a as u, b as o } from "@nf-internal/chunk-EQDQRRRY";
function X(r, m, h) { let e = Object.create(K); h && (e.consumerAllowSignalWrites = !0), e.fn = r, e.schedule = m; let F = n => { e.cleanupFn = n; }; function g(n) { return n.fn === null && n.schedule === null; } function S(n) { g(n) || (p(n), n.cleanupFn(), n.fn = null, n.schedule = null, n.cleanupFn = t); } let C = () => { if (e.fn === null)
    return; if (c())
    throw new Error(""); if (e.dirty = !1, e.hasRun && !d(e))
    return; e.hasRun = !0; let n = i(e); try {
    e.cleanupFn(), e.cleanupFn = t, e.fn(F);
}
finally {
    f(e, n);
} }; return e.ref = { notify: () => a(e), run: C, cleanup: () => e.cleanupFn(), destroy: () => S(e), [s]: e }, e.ref; }
var t = () => { }, K = o(u({}, l), { consumerIsAlwaysLive: !0, consumerAllowSignalWrites: !1, consumerMarkedDirty: r => { r.schedule !== null && r.schedule(r.ref); }, hasRun: !1, cleanupFn: t });
export { H as BASE_EFFECT_NODE, l as REACTIVE_NODE, s as SIGNAL, V as SIGNAL_NODE, f as consumerAfterComputation, i as consumerBeforeComputation, p as consumerDestroy, a as consumerMarkDirty, d as consumerPollProducersForChange, _ as createComputed, B as createLinkedSignal, x as createSignal, X as createWatch, y as defaultEquals, E as getActiveConsumer, c as isInNotificationPhase, N as isReactive, b as linkedSignalSetFn, j as linkedSignalUpdateFn, P as producerAccessed, D as producerIncrementEpoch, I as producerMarkClean, k as producerNotifyConsumers, w as producerUpdateValueVersion, v as producerUpdatesAllowed, z as runEffect, O as runPostProducerCreatedFn, G as runPostSignalSetFn, A as setActiveConsumer, J as setAlternateWeakRefImpl, W as setPostProducerCreatedFn, L as setPostSignalSetFn, R as setThrowInvalidWriteToSignalError, M as signalGetFn, T as signalSetFn, U as signalUpdateFn, q as untracked };
/*! Bundled license information:

@angular/core/fesm2022/primitives/signals.mjs:
  (**
   * @license Angular v20.3.0
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
