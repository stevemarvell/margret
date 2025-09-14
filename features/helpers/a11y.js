// Minimal accessibility helper for BDD tests and potential reuse
// ESM export so it can be consumed by cucumber-js directly
export function toggleClassOnRoot(doc, cls, enabled) {
  if (!doc || !doc.documentElement) throw new Error('Document with documentElement is required');
  doc.documentElement.classList.toggle(cls, !!enabled);
  return doc.documentElement.classList.contains(cls);
}
