/* archiva.hn — estructura compartida: iconos, encabezado, pie y efectos */
(() => {
  const S = 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
  const icons = {
    upload: `<path ${S} d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path ${S} d="M4 14v3.5A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V14"/>`,
    pages: `<rect ${S} x="7" y="3" width="12" height="15" rx="2"/><path ${S} d="M5 6.5V19a2 2 0 0 0 2 2h9.5"/><path ${S} d="M10 8h6M10 11.5h6M10 15h3.5"/>`,
    scan: `<path ${S} d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path ${S} d="M3 12h18"/><path ${S} d="M8 8.5h8M8 15.5h5" opacity=".6"/>`,
    text: `<path ${S} d="M5 6V4.5h14V6M12 4.5V19M9 19h6"/>`,
    search: `<circle ${S} cx="10.5" cy="10.5" r="6.5"/><path ${S} d="m20 20-4.7-4.7"/><path ${S} d="M8 10.5h5" opacity=".6"/>`,
    hash: `<path ${S} d="M12 2.8 4.5 6v5.5c0 4.6 3.1 8.4 7.5 9.7 4.4-1.3 7.5-5.1 7.5-9.7V6z"/><path ${S} d="M10 8.5 9 15.5M14.5 8.5l-1 7M8 10.5h8M7.5 13.5h8"/>`,
    clock: `<circle ${S} cx="12" cy="12" r="8.5"/><path ${S} d="M12 7.5V12l3 2"/>`,
    retry: `<path ${S} d="M20 11a8 8 0 1 0-2.3 5.7"/><path ${S} d="M20 4.5V11h-6.5"/>`,
    alert: `<path ${S} d="M12 3.5 2.8 19.5h18.4z"/><path ${S} d="M12 10v4.2M12 17h.01"/>`,
    check: `<circle ${S} cx="12" cy="12" r="8.5"/><path ${S} d="m8.2 12.3 2.6 2.6 5-5.4"/>`,
    gauge: `<path ${S} d="M4 17a8 8 0 1 1 16 0"/><path ${S} d="m12 17 4-5.5"/><circle cx="12" cy="17" r="1.6" fill="currentColor"/>`,
    flask: `<path ${S} d="M9.5 3h5M10.5 3v5.5L5 18.2A1.9 1.9 0 0 0 6.7 21h10.6a1.9 1.9 0 0 0 1.7-2.8L13.5 8.5V3"/><path ${S} d="M7.5 14h9"/>`,
    db: `<ellipse ${S} cx="12" cy="5.5" rx="7.5" ry="2.8"/><path ${S} d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>`,
    cloud: `<path ${S} d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.8a4.4 4.4 0 0 1-.5 8.7z"/><path ${S} d="M12 15.5v-5m0 0-2 2m2-2 2 2"/>`,
    spark: `<path ${S} d="M12 2.5c.7 5 2.6 7.6 9.5 9.5-6.9 1.9-8.8 4.5-9.5 9.5-.7-5-2.6-7.6-9.5-9.5 6.9-1.9 8.8-4.5 9.5-9.5z"/>`,
    code: `<path ${S} d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>`,
    react: `<circle cx="12" cy="12" r="1.9" fill="currentColor"/><ellipse ${S} cx="12" cy="12" rx="9.5" ry="3.7"/><ellipse ${S} cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)"/><ellipse ${S} cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)"/>`,
    ts: `<rect ${S} x="3" y="3" width="18" height="18" rx="4"/><path ${S} d="M7 11h5M9.5 11v7M19 11.6c-.4-.5-1-.8-1.8-.8-1 0-1.8.6-1.8 1.5 0 2 3.6 1.2 3.6 3.4 0 1-.9 1.7-2 1.7-.9 0-1.6-.4-2-1"/>`,
    node: `<path ${S} d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2z"/><path ${S} d="M9 15.5V9l6 6.5V9"/>`,
    api: `<circle ${S} cx="12" cy="5" r="2.4"/><circle ${S} cx="5" cy="18" r="2.4"/><circle ${S} cx="19" cy="18" r="2.4"/><path ${S} d="M10.8 7.1 6.2 15.9M13.2 7.1l4.6 8.8M7.4 18h9.2"/>`,
    drop: `<path ${S} d="M8 3.5S4 8 4 11a4 4 0 0 0 8 0c0-3-4-7.5-4-7.5z"/><path ${S} d="M16.5 9.5S13 13.4 13 16a3.5 3.5 0 0 0 7 0c0-2.6-3.5-6.5-3.5-6.5z"/>`,
    wind: `<path ${S} d="M3 9.5c2.5-3.3 5-3.3 7.5 0s5 3.3 7.5 0c.9-1.1 1.9-1.8 3-2"/><path ${S} d="M3 16c2.5-3.3 5-3.3 7.5 0s5 3.3 7.5 0c.9-1.1 1.9-1.8 3-2"/>`,
    pdf: `<path ${S} d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path ${S} d="M14 3v5h5"/><path ${S} d="M8.5 16.5v-4h1.3a1.2 1.2 0 0 1 0 2.4H8.5M12.6 16.5v-4h.9a2 2 0 0 1 0 4zM16.5 12.5h-1.6v4M14.9 14.5h1.3"/>`,
    eye: `<path ${S} d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle ${S} cx="12" cy="12" r="3"/>`,
    grid: `<rect ${S} x="3.5" y="3.5" width="7" height="7" rx="2"/><rect ${S} x="13.5" y="3.5" width="7" height="7" rx="2"/><rect ${S} x="3.5" y="13.5" width="7" height="7" rx="2"/><rect ${S} x="13.5" y="13.5" width="7" height="7" rx="3.5"/>`,
    queue: `<rect ${S} x="3.5" y="4" width="17" height="4.5" rx="2.2"/><rect ${S} x="3.5" y="10" width="17" height="4.5" rx="2.2" opacity=".7"/><rect ${S} x="3.5" y="16" width="11" height="4.5" rx="2.2" opacity=".45"/>`,
    bolt: `<path ${S} d="M13 2.5 4.5 13.5H12L11 21.5l8.5-11H12z"/>`,
    cpu: `<rect ${S} x="6" y="6" width="12" height="12" rx="2.5"/><path ${S} d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="currentColor"/>`,
    timer: `<circle ${S} cx="12" cy="13.5" r="7.5"/><path ${S} d="M12 13.5V9.5M9.5 2.5h5M19 6.5l1.5-1.5"/>`,
    lock: `<rect ${S} x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path ${S} d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.5" fill="currentColor"/>`,
    layers: `<path ${S} d="m12 3 9 4.5-9 4.5-9-4.5z"/><path ${S} d="m3 12 9 4.5 9-4.5" opacity=".7"/><path ${S} d="m3 16.5 9 4.5 9-4.5" opacity=".45"/>`,
    id: `<rect ${S} x="2.8" y="5" width="18.4" height="14" rx="3"/><circle ${S} cx="8.5" cy="11" r="2.2"/><path ${S} d="M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h4.5M14 13.5h3"/>`,
    money: `<rect ${S} x="2.8" y="6" width="18.4" height="12" rx="3"/><circle ${S} cx="12" cy="12" r="2.8"/><path ${S} d="M6 9.5v5M18 9.5v5"/>`,
    filter: `<path ${S} d="M4 5h16l-6 7.5V19l-4 1.5v-8z"/>`,
    arrow: `<path ${S} d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5"/>`,
    play: `<circle ${S} cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>`,
    x: `<path ${S} d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>`,
    book: `<path ${S} d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path ${S} d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path ${S} d="M8.5 8h7M8.5 11.5h5"/>`,
    home: `<path ${S} d="M3.5 11 12 4l8.5 7"/><path ${S} d="M5.5 9.5V20h13V9.5"/><path ${S} d="M10 20v-5.5h4V20"/>`,
  };
  const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${Object.entries(icons)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`;
  document.body.insertAdjacentHTML('afterbegin', sprite);

  const logo = `
  <svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="lg-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fd3e2"/><stop offset="1" stop-color="#155d92"/></linearGradient>
      <linearGradient id="lg-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c46a"/><stop offset="1" stop-color="#d6623f"/></linearGradient>
      <linearGradient id="lg-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1fb2c6" stop-opacity="0"/><stop offset=".5" stop-color="#1fb2c6"/><stop offset="1" stop-color="#1fb2c6" stop-opacity="0"/></linearGradient>
      <clipPath id="lg-c"><rect x="20" y="10" width="30" height="40" rx="6"/></clipPath>
    </defs>
    <circle cx="32" cy="32" r="31" fill="#fffaf1" stroke="rgba(29,42,61,.08)"/>
    <g class="logo-page p1"><rect x="12" y="16" width="26" height="36" rx="6" fill="url(#lg-b)" transform="rotate(-10 25 34)" opacity=".9"/></g>
    <g class="logo-page p2"><rect x="16" y="13" width="28" height="38" rx="6" fill="#cfe7f2" transform="rotate(-4 30 32)"/></g>
    <g class="logo-page p3">
      <rect x="20" y="10" width="30" height="40" rx="6" fill="url(#lg-a)"/>
      <path d="M26 20h14M26 26h18M26 32h11" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
      <g clip-path="url(#lg-c)"><rect class="logo-scan" x="18" y="14" width="34" height="5" fill="url(#lg-s)"/></g>
    </g>
    <circle class="logo-dot" cx="46" cy="46" r="7.5" fill="#fff" stroke="#1fb2c6" stroke-width="3"/>
    <path d="m51 51 4.5 4.5" stroke="#1fb2c6" stroke-width="3.4" stroke-linecap="round"/>
  </svg>`;

  const page = document.body.dataset.page || '';
  const links = [
    ['index.html', 'Inicio', 'inicio'],
    ['panel.html', 'Panel', 'panel'],
    ['cargar.html', 'Cargar', 'cargar'],
    ['documento.html', 'Documento', 'documento'],
    ['buscar.html', 'Búsqueda', 'buscar'],
    ['tecnologia.html', 'Tecnología', 'tecnologia'],
  ];
  const header = `
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="archiva.hn, inicio">${logo}
        <span class="brand-word">archiva<b>.hn</b><small>Gestión documental</small></span></a>
      <nav class="nav" id="nav">
        ${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? 'is-active' : ''}">${t}</a>`).join('')}
        <a class="btn btn--sm nav-cta" href="cargar.html"><svg><use href="#i-upload"/></svg>Subir PDF</a>
      </nav>
      <button class="nav-toggle" aria-label="Abrir menú" aria-controls="nav"><span></span><span></span><span></span></button>
    </div>
  </header>`;
  document.body.insertAdjacentHTML('afterbegin', header);

  const wave = `<svg class="wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" style="--wave:var(--paper)"><path d="M0 0h1440v38c-180 34-360 52-540 40S540 22 360 26 120 70 0 58z"/></svg>`;
  const footer = `
  <footer class="site-footer">
    ${wave}
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html">${logo}<span class="brand-word">archiva<b>.hn</b><small>Gestión documental</small></span></a>
          <p class="lead" style="margin-top:22px;font-size:1.08rem">Un PDF, un documento. Cada página leída, indexada y lista para encontrarse, sin dividir el archivo.</p>
          <div class="footer-stack">
            ${['react', 'ts', 'node', 'api', 'drop', 'cloud', 'spark', 'flask'].map((i, n) => `<span class="ico ico--xs ico--${['azul', 'azul', 'verde', 'violeta', 'verde', 'ambar', 'turq', 'terra'][n]}"><svg><use href="#i-${i}"/></svg></span>`).join('')}
          </div>
        </div>
        <div><h4>Plataforma</h4><a href="panel.html">Panel de control</a><a href="cargar.html">Cargar documento</a><a href="documento.html">Mapa de páginas</a><a href="buscar.html">Búsqueda</a></div>
        <div><h4>Procesamiento</h4><a href="tecnologia.html#flujo">Flujo por página</a><a href="tecnologia.html#estados">Estados</a><a href="tecnologia.html#limites">Límites y control</a><a href="tecnologia.html#pruebas">Pruebas</a></div>
        <div><h4>Tecnología</h4><a href="tecnologia.html#stack">Stack</a><a href="tecnologia.html#datos">Modelo de datos</a><a href="tecnologia.html#costos">Costos de OCR</a></div>
      </div>
      <div class="footer-bottom"><span>© 2026 archiva.hn · Tegucigalpa, Honduras</span><span>React 19 · Node.js · tRPC · Drizzle · S3 · Gemini</span></div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', footer);

  // Encabezado al hacer scroll
  const h = document.querySelector('.site-header');
  const onScroll = () => h.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menú móvil
  const nav = document.getElementById('nav');
  document.querySelector('.nav-toggle').addEventListener('click', () => nav.classList.toggle('is-open'));

  // Aparición al hacer scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach((el) => io.observe(el));

  // Inclinación 3D
  if (matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const max = +el.dataset.tilt || 8;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(1000px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // Contadores animados
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, dur = 1600, t0 = performance.now();
    const fmt = (v) => v.toLocaleString('es-HN');
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cio.unobserve(el);
  }), { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

  window.archiva = { icon: (n) => `<svg><use href="#i-${n}"/></svg>` };
})();
