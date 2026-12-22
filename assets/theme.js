/* Dark and light mode, shared by every page. Dark is the default; the choice is remembered on this device.
   Loaded in <head> so the right colours are there before anything is drawn. */
{
  const el = document.documentElement;
  const saved = () => { try { return localStorage.getItem('mode'); } catch (e) { return null; } };
  const apply = m => {
    el.dataset.mode = m;
    const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = m === 'light' ? '#ffffff' : '#000000';
    document.querySelectorAll('.mode').forEach(b => { const t = 'Switch to ' + (m === 'light' ? 'dark' : 'light') + ' mode'; b.setAttribute('aria-label', t); b.title = t; });
    dispatchEvent(new Event('modechange'));
  };
  window.isLight = () => el.dataset.mode === 'light';
  apply(saved() === 'light' ? 'light' : 'dark');
  addEventListener('DOMContentLoaded', () => apply(el.dataset.mode));
  /* coming back to a page the browser kept in memory */
  addEventListener('pageshow', e => { const s = saved(); if (e.persisted && s && s !== el.dataset.mode) apply(s); });
  document.addEventListener('click', e => {
    const b = e.target.closest('.mode'); if (!b) return;
    if (e.detail) b.blur(); /* no focus ring after a mouse click or tap */
    const next = isLight() ? 'dark' : 'light';
    try { localStorage.setItem('mode', next); } catch (err) {}
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(next);
    /* the new colours open out in a circle from the button */
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    el.classList.add('modeswap');
    const vt = document.startViewTransition(() => apply(next));
    vt.ready.then(() => el.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 550, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    vt.finished.catch(() => {}).then(() => el.classList.remove('modeswap'));
  });
  /* the three-dots menu on phones: closes on a choice, a tap outside, Escape or a scroll */
  let at = 0;
  const show = on => {
    const d = document.getElementById('drop'), b = document.querySelector('.more'); if (!d || !b) return;
    d.classList.toggle('open', on); b.setAttribute('aria-expanded', on); at = scrollY;
  };
  const isOpen = () => { const d = document.getElementById('drop'); return !!d && d.classList.contains('open'); };
  document.addEventListener('click', e => {
    if (e.target.closest('.more')) return show(!isOpen());
    if (isOpen() && (!e.target.closest('#drop') || e.target.closest('#drop a, #drop button'))) show(false);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { show(false); document.querySelector('.more').focus(); } });
  addEventListener('scroll', () => { if (isOpen() && Math.abs(scrollY - at) > 40) show(false); }, { passive: true });
  addEventListener('resize', () => { if (isOpen() && innerWidth > 700) show(false); });
}
