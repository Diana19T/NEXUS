/* Project page: one template for every work, chosen by ?p=<slug> (e.g. project.html?p=mono). */
(() => {
  const PROJECTS = {
    'mono': {
      title: 'MONO',
      sub: ['Brand identity', 'for a modern fashion label'],
      meta: 'Brand Identity · Fashion · 2024',
      text: 'MONO is a fashion label built on contrast: soft tailoring, sharp silhouettes and a strictly black-and-white palette. We created an identity that feels as considered as the garments themselves — a bold wordmark, a calm editorial grid and a photography direction that lets texture and shape do the talking across campaigns, packaging and the online store.',
      images: ['images/works/mono-1.jpg', 'images/works/mono-2.jpg', 'images/works/mono-3.jpg']
    },
    'aether-mobility': {
      title: 'AETHER MOBILITY',
      sub: ['Identity and digital platform', 'for advanced transport'],
      meta: 'Brand Identity · Automotive · 2024',
      text: 'Aether Mobility develops advanced transport systems for cities that move faster than ever. We shaped a brand that speaks of motion and precision: a fluid monogram drawn from a single line, a restrained colour system and a digital platform that presents complex engineering with clarity, from first impression to technical detail.',
      images: ['images/works/aether-1.jpg', 'images/works/aether-2.jpg', 'images/works/aether-3.jpg']
    },
    'vexel': {
      title: 'VEXEL',
      sub: ['Digital product', 'for a data platform'],
      meta: 'Digital Product · Platform · 2023',
      text: 'Vexel turns large data sets into decisions teams can act on. We designed the product from the ground up — research, information architecture, interface and design system — creating a calm, modular workspace where light, depth and colour guide attention, so every screen feels fast, focused and easy to trust.',
      images: ['images/works/vexel-1.jpg', 'images/works/vexel-2.jpg', 'images/works/vexel-3.jpg']
    },
    'void': {
      title: 'VOID',
      sub: ['Art direction', 'for a technology launch'],
      meta: 'Art Direction · Technology · 2025',
      text: 'VOID is a launch campaign for wearable technology that blurs the line between the physical and the digital. We led the art direction across film, stills and digital touchpoints — a dark, minimal world where light reveals form, giving the product a confident, human presence in every frame.',
      images: ['images/works/void-1.jpg', 'images/works/void-2.jpg', 'images/works/void-3.jpg']
    }
  };
  const ORDER = Object.keys(PROJECTS);

  const slug = new URLSearchParams(location.search).get('p');
  const key = PROJECTS[slug] ? slug : ORDER[0];
  const p = PROJECTS[key];
  const $ = id => document.getElementById(id);

  document.title = `${p.title} — NEXUS®`;
  $('pt').textContent = p.title.charAt(0) + p.title.slice(1).toLowerCase();
  $('ps').innerHTML = p.sub.map(s => `<span>${s}</span>`).join('');
  $('pm').textContent = p.meta;
  $('pd').textContent = p.text;

  const next = ORDER[(ORDER.indexOf(key) + 1) % ORDER.length];
  $('pn').href = `project.html?p=${next}`;
  $('pn').querySelector('span').textContent = `NEXT PROJECT — ${PROJECTS[next].title}`;

  /* bottom navigation: every project + all works */
  $('pnav').innerHTML = ORDER.map(k =>
    `<a href="project.html?p=${k}"${k === key ? ' aria-current="page"' : ''}>${PROJECTS[k].title}</a>`
  ).join('') + '<a href="work.html">ALL WORKS</a>';

  /* main photo + thumbnails (click to switch, cross-fade) */
  const ph = $('pph'), th = $('pth');
  /* an image marked "|contain" (e.g. a centred logo) is shown whole, over a blurred copy of itself */
  const imgs = p.images.map(s => { const [src, fit] = s.split('|'); return { src, fit }; });
  ph.innerHTML = imgs.map(({ src, fit }, i) =>
    `<div class="sl${i ? '' : ' on'}${fit === 'contain' ? ' fit' : ''}">` +
    (fit === 'contain' ? `<img class="bg" src="${src}" alt="" draggable="false">` : '') +
    `<img src="${src}" alt="${p.title} — image ${i + 1}" draggable="false"></div>`).join('');
  th.innerHTML = imgs.map(({ src }, i) =>
    `<button type="button" role="tab" aria-selected="${!i}" aria-label="Show image ${i + 1}"${i ? '' : ' class="on"'}><img src="${src}" alt="" draggable="false"></button>`).join('');
  const big = [...ph.children], small = [...th.children];
  const show = n => {
    big.forEach((b, i) => b.classList.toggle('on', i === n));
    small.forEach((s, i) => { s.classList.toggle('on', i === n); s.setAttribute('aria-selected', i === n); });
  };
  small.forEach((s, i) => s.addEventListener('click', () => show(i)));
  if (p.images.length < 2) th.hidden = true;

  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
