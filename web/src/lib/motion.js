// Gentle motion: pages cross-fade when you move between them, and blocks ease in as they scroll
// into view. Nothing moves for people who ask their device for reduced motion.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Run a page change inside a view transition where the browser supports it. */
export function withTransition(fn) {
  if (calm() || !document.startViewTransition || document.hidden) return fn();
  const vt = document.startViewTransition(fn);
  // A transition can be skipped (tab hidden, quick double click); the page still changes.
  vt.ready.catch(() => {});
  vt.finished.catch(() => {});
}

const BLOCKS = [
  '#view section.blk',
  '#view .shead',
  '#view .rgrid > *',
  '#view .nw-c',
  '#view .xt',
  '#view .topic',
  '#view .xp-row',
  '#view .mrow',
  '#view .art-body > p',
  '#view .art-body > figure',
  '#view .art-body > blockquote',
  '#view .sc',
  '#view .km',
].join(',');

let io;
// Safety net: whatever is on screen after a scroll is shown, even if the observer missed it.
let queued = false;
function sweep() {
  queued = false;
  document.querySelectorAll('.rv:not(.rv-in)').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) show(el);
  });
}
addEventListener('scroll', () => !queued && (queued = true) && requestAnimationFrame(sweep), { passive: true });

function show(el) {
  el.classList.add('rv-in');
  io?.unobserve(el);
  // Once it has arrived, hand the element back to its own styles (hover lifts and so on).
  setTimeout(() => el.classList.remove('rv', 'rv-in'), 900);
}

/** Mark the blocks below the fold so they ease in when they reach the screen. */
export function reveal() {
  if (calm() || !('IntersectionObserver' in window)) return;
  io?.disconnect();
  io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        show(e.target);
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  const fold = innerHeight;
  let n = 0;
  document.querySelectorAll(BLOCKS).forEach((el) => {
    if (el.getBoundingClientRect().top < fold) return; // already on screen: leave it be
    el.classList.add('rv');
    el.style.setProperty('--rv-d', `${(n++ % 3) * 70}ms`);
    io.observe(el);
  });
}
