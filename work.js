(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Scroll reveal */
  $$('.top .rv').forEach((el, i) => (el.style.transitionDelay = i * 0.1 + 's'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* Category filters */
  const btns = $$('.flt button'), cards = $$('.pj'), empty = document.getElementById('empty');
  btns.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.f;
    btns.forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    let shown = 0;
    cards.forEach(c => {
      const hit = f === 'all' || c.dataset.cat.split(' ').includes(f);
      c.classList.toggle('out', !hit);
      if (hit) { shown++; c.classList.add('in'); }
    });
    empty.hidden = shown > 0;
  }));
})();
