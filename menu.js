/* Mobile menu: a "Menu" button in the header opens a full-screen panel with the site links.
   Shared by every page; the button is only shown on small screens (see mobile.css). */
(() => {
  const header = document.querySelector('.hd, .nav');
  if (!header) return;
  const here = location.pathname.split('/').pop() || 'index.html';
  const links = [['work.html', 'Work'], ['services.html', 'Services'], ['about.html', 'About'], ['contact.html', 'Contact']];

  const btn = document.createElement('button');
  btn.className = 'mnav-btn';
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'mnav');
  btn.innerHTML = '<span class="mnav-o">Menu</span><span class="mnav-c">Close</span>';
  header.appendChild(btn);

  const panel = document.createElement('div');
  panel.className = 'mnav';
  panel.id = 'mnav';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Menu');
  panel.innerHTML =
    '<nav class="mnav-l">' +
    links.map(([href, t], i) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}><i>0${i + 1}</i>${t}</a>`).join('') +
    '</nav>' +
    '<div class="mnav-f"><p>Kyiv, Ukraine<br><a href="mailto:hello@nexus.studio">hello@nexus.studio</a></p>' +
    '<a class="mnav-cta" href="contact.html">START A PROJECT</a></div>';
  document.body.appendChild(panel);

  const set = open => {
    document.documentElement.classList.toggle('mnav-open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) panel.querySelector('a').focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => set(!document.documentElement.classList.contains('mnav-open')));
  panel.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  matchMedia('(min-width:761px)').addEventListener('change', e => e.matches && set(false));
})();
