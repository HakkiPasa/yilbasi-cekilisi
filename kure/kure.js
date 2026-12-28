// Kar küresi sahnesi: çekiliş ekranı ve link sayfası aynı çizimi kullanır.
// Sahne: x=0 orta, y=520 alt kenar. Kürenin içi kendi koordinatında, merkezi (0,0), yarıçapı 150.
(function () {
  'use strict';
  const HAREKETSIZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ALT = 520, R = 150;
  const sinirla = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const yumusak = t => (t = sinirla(t), t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const yayli = t => { t = sinirla(t); const c = 1.5; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  let tohum = 23;
  const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  const MUHUR = ['#b3202c', '#1f7a5c', '#2f6fa0', '#c98a1c', '#6a3f7d'];
  const zemin = x => 90 - 11 * Math.cos(x / 62) + x * .03;

  const zarf = i => `<rect x="-42" y="-28" width="84" height="56" rx="4" fill="#fff6e4"/><path d="M-41 26 L-8 -3 M41 26 L8 -3" stroke="#dcc9a4" stroke-width="2"/>
    <path d="M-42 -25 Q-42 -28 -39 -28 H39 Q42 -28 42 -25 L4 5 Q0 8 -4 5Z" fill="#fbe8c6" stroke="#dcc9a4" stroke-width="1.5"/><circle cy="4" r="11" fill="${MUHUR[i % 5]}"/><circle cy="4" r="7" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>`;

  const cam = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-12" width="8" height="16" fill="#4d3022"/><path d="M0 -92 L22 -58 H12 L30 -34 H18 L36 -8 H-36 L-18 -34 H-30 L-12 -58 H-22Z" fill="#1c5b48"/><path d="M0 -92 L12 -73 Q5 -66 0 -72 Q-5 -66 -12 -73Z M-19 -36 Q-8 -28 0 -35 Q8 -28 19 -36 L22 -31 Q8 -22 0 -29 Q-8 -22 -22 -31Z" fill="#fff"/></g>`;
  const kulube = `<g transform="translate(6 88)"><path d="M-34 6 V-32 L0 -60 L34 -32 V6Z" fill="#7a3a26"/><rect x="14" y="-64" width="9" height="22" fill="#5d2a1c"/><path d="M-42 -27 L0 -62 L42 -27" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><rect x="-24" y="-20" width="15" height="15" rx="1.5" fill="#ffd069"/><path d="M-16.500 -20 V-5 M-24 -12.500 H-9" stroke="#7a3a26" stroke-width="1.6"/><rect x="5" y="-22" width="17" height="30" rx="2" fill="#a3262c"/><circle cx="13.500" cy="-13" r="4.500" fill="none" stroke="#1c5b48" stroke-width="3"/></g>`;
  const top_ = (x, y, r, c) => `<g transform="translate(${x} ${y})"><ellipse cy="${r * .95}" rx="${r * 1.1}" ry="${r * .22}" fill="#2c060a" opacity=".45"/><circle r="${r}" fill="${c}"/><circle cx="${-r * .35}" cy="${-r * .38}" r="${r * .22}" fill="#fff" opacity=".6"/><rect x="${-r * .22}" y="${-r * 1.2}" width="${r * .44}" height="${r * .28}" rx="1" fill="#e0ab45"/></g>`;

  function kur(svg, { enazGenislik = 240, cy = 236, olcek = .68, sus = [] } = {}) {
    const masa = cy + 172 * olcek;
    let bokeh = '', tane = '', yer = '';
    for (let i = 0; i < 46; i++) bokeh += `<circle class="isilti" cx="${(rnd() * 1700 - 850).toFixed(0)}" cy="${(masa - 30 - rnd() * 620).toFixed(0)}" r="${(8 + rnd() * 26).toFixed(0)}" fill="${['#ffbf66', '#ff8a70', '#ffe0a3'][i % 3]}" data-a="${(.05 + rnd() * .13).toFixed(3)}"/>`;
    for (let i = 0; i < 150; i++) tane += `<circle class="t" r="${(1.3 + rnd() * 2).toFixed(1)}" fill="${i % 7 ? '#fff' : '#f0c25e'}"/>`;
    for (let x = -150; x <= 150; x += 10) yer += `L${x} ${zemin(x).toFixed(1)}`;
    svg.innerHTML = `<defs><clipPath id="kc"><circle r="${R - 1}"/></clipPath>
        <radialGradient id="hava" cx=".42" cy=".3" r=".85"><stop offset="0" stop-color="#cfe9f0"/><stop offset=".6" stop-color="#86bccb"/><stop offset="1" stop-color="#3f7f94"/></radialGradient>
        <radialGradient id="duvar" gradientUnits="userSpaceOnUse" cx="0" cy="${cy}" r="620"><stop offset="0" stop-color="#94262d"/><stop offset="1" stop-color="#5a1018"/></radialGradient>
        <linearGradient id="ahsap" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#351710"/><stop offset=".35" stop-color="#6b3522"/><stop offset="1" stop-color="#351710"/></linearGradient>
        <linearGradient id="pirinc" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#a87422"/><stop offset=".35" stop-color="#f3cf7c"/><stop offset="1" stop-color="#a87422"/></linearGradient></defs>
      <rect x="-3000" y="-3000" width="6000" height="3600" fill="url(#duvar)"/>${bokeh}
      <rect x="-3000" y="${masa}" width="6000" height="600" fill="#430b12"/><rect x="-3000" y="${masa}" width="6000" height="3" fill="#a8424a" opacity=".55"/>
      <ellipse cy="${cy + 207 * olcek}" rx="${168 * olcek}" ry="${15 * olcek}" fill="#20040a" opacity=".55"/>${sus.map(s => top_(...s)).join('')}
      <g transform="translate(0 ${cy}) scale(${olcek})">
      <g class="kure"><circle r="${R}" fill="url(#hava)"/><g clip-path="url(#kc)">
          <path d="M-150 64 Q-96 14 -40 58 T70 50 T160 54 V150 H-160Z" fill="#a9d0da"/>${cam(-92, 92, .82)}${cam(92, 92, 1)}${cam(-54, 86, .55)}${kulube}
          <path d="M-150 150 ${yer} L150 150Z" fill="#fff"/><g>${tane}</g><g class="ic"></g><circle class="beyaz" r="${R}" fill="#f6fbfc" opacity="0"/></g>
        <circle r="${R}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.500"/>
        <path d="M-118 -46 A127 127 0 0 1 -46 -118" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round"/><circle cx="-124" cy="-26" r="3.500" fill="#fff" opacity=".75"/>
        <path d="M-104 128 H104 L128 200 H-128Z" fill="url(#ahsap)"/><rect x="-112" y="118" width="224" height="15" rx="6" fill="url(#pirinc)"/><rect x="-136" y="194" width="272" height="14" rx="6" fill="url(#pirinc)"/>
        <text y="167" text-anchor="middle" font-family="Young Serif,Georgia,serif" font-size="29" fill="#f3cf7c">2027</text><rect x="-52" y="177" width="104" height="9" rx="4.500" fill="#160605"/><path d="M-50 187.500 H50" stroke="#f3cf7c" stroke-width="1.500" opacity=".7"/></g></g>
      <g class="on"></g>`;
    const q = s => svg.querySelector(s), hepsi = s => [...svg.querySelectorAll(s)];
    let G = 800, B = ALT;
    function olc() {
      const k = svg.getBoundingClientRect(), oran = (k.width || 800) / (k.height || 520);
      B = Math.max(ALT, enazGenislik / oran); G = B * oran;
      svg.setAttribute('viewBox', `${-G / 2} ${ALT - B} ${G} ${B}`);
    }
    olc(); new ResizeObserver(olc).observe(svg);

    const kureG = q('.kure'), beyazG = q('.beyaz'), isilti = hepsi('.isilti');
    const T = hepsi('.t').map((el, i) => { const x = (rnd() * 2 - 1) * 128; return { el, x, y: i < 44 ? rnd() * 200 - 120 : zemin(x) + rnd() * 5, vx: 0, vy: 0, f: rnd() * 6.3, h: 16 + rnd() * 22, surekli: i < 44 }; });
    T.forEach(p => { const m = Math.hypot(p.x, p.y); if (m > R - 6) { p.x *= (R - 6) / m; p.y *= (R - 6) / m; } });
    const isler = new Set();
    let t = 0, once = 0, enerji = 0, beyaz = 0;
    function kare(ms) {
      const dt = Math.min(.1, (ms - once) / 1000 || 0); once = ms; t += dt;
      for (const f of [...isler]) f(t, dt);
      const s = Math.min(dt, .04), c = Math.min(1, s * 5);
      for (const p of T) {
        const e = enerji, hx = e * (-p.y * 3.4 + Math.sin(t * 5 + p.f) * 170) + Math.sin(t * .9 + p.f) * 7, hy = e * (p.x * 3.4 + Math.cos(t * 6 + p.f * 2) * 190 - 60) + p.h;
        p.vx += (hx - p.vx) * c; p.vy += (hy - p.vy) * c;
        const yy = zemin(p.x);
        if (e < .12 && p.y >= yy) { if (p.surekli && !HAREKETSIZ) { p.x = (rnd() * 2 - 1) * 90; p.y = -Math.sqrt(140 * 140 - p.x * p.x); } p.vx = p.vy = 0; }
        else { p.x += p.vx * s; p.y = Math.min(p.y + p.vy * s, zemin(p.x) + (p.f % 1) * 5); }
        const m = Math.hypot(p.x, p.y); if (m > R - 5) { p.x *= (R - 5) / m; p.y *= (R - 5) / m; }
        p.el.setAttribute('cx', p.x.toFixed(1)); p.el.setAttribute('cy', p.y.toFixed(1));
      }
      const a = HAREKETSIZ ? 0 : enerji;
      kureG.setAttribute('transform', `translate(${Math.sin(t * 21) * 7 * a} ${-Math.abs(Math.sin(t * 21)) * 5 * a}) rotate(${Math.sin(t * 21) * 5 * a} 0 200)`);
      beyazG.setAttribute('opacity', beyaz);
      isilti.forEach((b, i) => b.setAttribute('opacity', b.dataset.a * (.75 + .25 * Math.sin(t * .8 + i))));
      if (!HAREKETSIZ) requestAnimationFrame(kare);
    }
    if (HAREKETSIZ) kare(0); else requestAnimationFrame(ms => { once = ms; kare(ms); });
    return { ic: q('.ic'), on: q('.on'), masa, yarik: cy + 184 * olcek, her: f => isler.add(f), salla(e, b) { enerji = e; beyaz = b; beyazG.setAttribute('opacity', b); } };
  }
  window.Kure = { kur, zarf, zemin, yumusak, yayli, sinirla, HAREKETSIZ };
})();
