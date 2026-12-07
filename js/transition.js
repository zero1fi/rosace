// Chargé dans <head> : choisit l'animation entre deux pages (page tournée ou livre ouvert).
// Sans View Transitions, la page change normalement.
const Sens = {
  poser(s) { try { sessionStorage.setItem('sens', s); } catch {} },
  prendre() { try { const s = sessionStorage.getItem('sens'); sessionStorage.removeItem('sens'); return s; } catch { return null; } }
};
addEventListener('pagereveal', e => {
  const s = Sens.prendre();
  if (e.viewTransition && s === 'ouvrir') {
    const h = document.documentElement;
    h.classList.add('depuis-livre', 'morphe');
    e.viewTransition.finished.finally(() => h.classList.remove('morphe'));
  }
  if (e.viewTransition && s) e.viewTransition.types?.add(s);
});
