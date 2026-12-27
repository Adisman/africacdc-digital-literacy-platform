// Shared UI state + action registries (event delegation keeps the app CSP-safe: no inline handlers).
export const S = { user: null, tenant: null, facility: null, summary: null, route: '', rt: 0 };
// A handler may be registered once only: a second module that reuses a name would silently switch off the first one.
export const DUPLICATES = [];
const registry = (kind) => new Proxy({}, { set(o, k, v) { if (k in o && o[k] !== v) { DUPLICATES.push(`${kind}:${String(k)}`); console.error(`Handler ${kind}:${String(k)} is defined twice`); } o[k] = v; return true; } });
export const ACT = registry('ACT'), FORM = registry('FORM'), INPUT = registry('INPUT'), CHG = registry('CHG');
export const hooks = { render: () => {}, refreshMe: async () => {} };
export const go = (h) => { if (location.hash === '#' + h) hooks.render(); else location.hash = h; };
export const isAdmin = () => ['super_admin', 'ms_admin', 'facility_admin'].includes(S.user.role);
export const canAuthor = () => ['ms_admin', 'trainer'].includes(S.user.role);
