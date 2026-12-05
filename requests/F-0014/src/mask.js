// Masks people's names at render time: every DOM text node, attribute title/alt/aria-label, and canvas text.
// window.__MASK = [[pattern, replacement], ...] is set before this runs (from team.json, never written to a file).
(() => { const M = (window.__MASK || []).map(([k, v]) => [new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi'), v]);
 const MC = (window.__MASK_CANVAS || window.__MASK || []).map(([k, v]) => [new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi'), v]);
 const anonC = s => { if (typeof s !== 'string' || !s) return s; for (const [r, v] of MC) s = s.replace(r, v); return s };
 const anon = s => { if (typeof s !== 'string' || !s) return s; for (const [r, v] of M) s = s.replace(r, v); return s }; window.__anon = anon;
 for (const C of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) if (C) for (const f of ['fillText', 'strokeText', 'measureText']) { const o = C.prototype[f]; C.prototype[f] = function (t, ...a) { return o.call(this, anonC(String(t)), ...a) } }
 const fix = n => { if (n.nodeType === 3) { const sv = n.parentNode && n.parentNode.namespaceURI === 'http://www.w3.org/2000/svg'; const t = (sv ? anonC : anon)(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return } if (n.nodeType === 11) { for (const c of n.childNodes) fix(c); return } if (n.nodeType !== 1) return; for (const a of ['title', 'alt', 'aria-label', 'placeholder']) if (n.hasAttribute && n.hasAttribute(a)) { const v = anon(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v) } if (n.shadowRoot) watch(n.shadowRoot); for (const c of n.childNodes) fix(c) };
 const watch = root => { new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') fix(m.target); else if (m.type === 'attributes') fix(m.target); else m.addedNodes.forEach(fix) } }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['title', 'alt', 'aria-label', 'placeholder'] }); fix(root) };
 const ash = Element.prototype.attachShadow; Element.prototype.attachShadow = function (o) { const r = ash.call(this, o); queueMicrotask(() => watch(r)); return r };
 document.addEventListener('DOMContentLoaded', () => watch(document.documentElement)); document.title = anon(document.title);
})();
