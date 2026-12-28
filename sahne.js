// Karlı gece sahnesi: iki ekran da aynı çizimi kullanır.
// Koordinatlar: x=0 ekranın ortası, y=520 alt kenar. Ekran büyüdükçe gökyüzü ve kasaba açılır.
(function () {
  'use strict';
  const HAREKETSIZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ALT = 520;
  const sinirla = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const yumusak = t => (t = sinirla(t), t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const yayli = t => { t = sinirla(t); const c = 1.5; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  let tohum = 11;
  const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;

  const RENK = [['#c62f35', '#f6e3b4'], ['#1f7a5c', '#f2c14e'], ['#e2a72e', '#8e1f2b'], ['#5d3a6b', '#f3d9a0'], ['#2f7fb0', '#f6e3b4']];
  const renk = i => RENK[((i % 5) + (i > 4 ? 2 : 0)) % 5];

  // Taban orta noktası (0,0) olan paket.
  function paket(sira, { en = 58, boy = 46, kapak = true, fiyonk = true } = {}) {
    const [c, r] = renk(sira), k = boy * .24;
    return `<rect x="${-en / 2}" y="${-boy + k}" width="${en}" height="${boy - k}" rx="${en * .05}" fill="${c}"/>
      <rect x="${-en / 2}" y="${-boy + k}" width="${en}" height="${boy * .07}" fill="#000" opacity=".2"/>
      <rect x="${-en * .08}" y="${-boy + k}" width="${en * .16}" height="${boy - k}" fill="${r}"/>` +
      (kapak ? `<g class="kapak" transform="translate(0 ${-boy + k})">${kapakCiz(sira, en, boy, fiyonk)}</g>` : '');
  }
  function kapakCiz(sira, en, boy, fiyonk = true) {
    const [c, r] = renk(sira), k = boy * .24;
    return `<rect x="${-en * .55}" y="${-k}" width="${en * 1.1}" height="${k}" rx="${en * .045}" fill="${c}"/>
      <rect x="${-en * .08}" y="${-k}" width="${en * .16}" height="${k}" fill="${r}"/>` +
      (fiyonk ? `<path d="M0 ${-k} C${-en * .42} ${-k - en * .36} ${-en * .44} ${-k + 2} 0 ${-k} C${en * .42} ${-k - en * .36} ${en * .44} ${-k + 2} 0 ${-k}" fill="none" stroke="${r}" stroke-width="${en * .085}" stroke-linejoin="round"/>` : '');
  }

  const DRON = `
    <g stroke="#14232c" stroke-width="7" stroke-linecap="round"><path d="M-22 0 L-74 -10 M22 0 L74 -10"/></g>
    <path d="M-20 14 L-30 34 M20 14 L30 34 M-38 34 H-22 M22 34 H38" stroke="#14232c" stroke-width="4" stroke-linecap="round" fill="none"/>
    <rect x="-32" y="-17" width="64" height="33" rx="14" fill="#f1f5f6"/><path d="M-32 2 h64 a14 14 0 0 1 -14 14 h-36 a14 14 0 0 1 -14 -14z" fill="#c62f35"/>
    <circle cy="-1" r="8.5" fill="#14232c"/><circle cx="2.4" cy="-3.4" r="2.6" fill="#9bd8ee"/>
    <g fill="#14232c"><rect x="-80" y="-22" width="12" height="16" rx="3"/><rect x="68" y="-22" width="12" height="16" rx="3"/></g>
    <ellipse class="pervane" cx="-74" cy="-25" rx="36" ry="3.5" fill="#dcebf2" opacity=".75"/><ellipse class="pervane" cx="74" cy="-25" rx="36" ry="3.5" fill="#dcebf2" opacity=".75"/>
    <circle cx="-74" cy="-3" r="3.5" fill="#ff5a4f"/><circle cx="74" cy="-3" r="3.5" fill="#59e08b"/>`;

  function evler() {
    let x = -1500, s = '', isik = '';
    while (x < 1500) {
      const en = 48 + rnd() * 42, boy = 40 + rnd() * 58, cati = en * .44, y = 345 - boy;
      if (rnd() > .72) {
        s += `<g transform="translate(${x + 20} 345)"><path d="M0 -${70 + rnd() * 26} L24 0 H-24Z" fill="#123f3c"/><path d="M-9 -44 L0 -74 L9 -44 Q0 -38 -9 -44Z" fill="#dbe9ef"/></g>`;
        x += 46; continue;
      }
      if (rnd() > .5) s += `<rect x="${x + en * .68}" y="${y - cati * .85}" width="9" height="${cati}" fill="#0b2636"/>`;
      s += `<path d="M${x} 350 V${y} l${en / 2} ${-cati} l${en / 2} ${cati} V350z" fill="#0d2c3e"/>
        <path d="M${x - 5} ${y + 3} l${en / 2 + 5} ${-cati - 3} l${en / 2 + 5} ${cati + 3}" fill="none" stroke="#dbe9ef" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
      for (let i = 0; i < 2; i++) if (rnd() > .2) s += `<rect x="${x + en * (.2 + i * .37)}" y="${y + 14}" width="11" height="15" rx="1.5" fill="#ffc861"/>`;
      // çatı altına asılı yılbaşı ışıkları
      for (let i = 0; i <= 4; i++) isik += `<circle class="isik" cx="${x + 3 + (en - 6) * i / 4}" cy="${y + 8 + Math.sin(i / 4 * Math.PI) * 3}" r="1.9" fill="${['#ff6b5e', '#ffd26b', '#7fe0a8', '#8fd0ff'][i % 4]}"/>`;
      x += en + 7;
    }
    return s + isik;
  }

  function kur(svg, { enazGenislik = 240, enazBoy = ALT } = {}) {
    let yildiz = '', tane = '';
    for (let i = 0; i < 150; i++) yildiz += `<circle cx="${(rnd() * 2600 - 1300).toFixed(0)}" cy="${(rnd() * 900 - 660).toFixed(0)}" r="${(.5 + rnd()).toFixed(1)}" fill="#fff" opacity="${(.25 + rnd() * .5).toFixed(2)}"/>`;
    for (let i = 0; i < 110; i++) tane += `<circle class="kar" r="${(.9 + rnd() * 2.1).toFixed(1)}" fill="#fff" opacity="${(.5 + rnd() * .45).toFixed(2)}"/>`;
    svg.innerHTML = `
      <defs><linearGradient id="gok" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="0" y2="350"><stop offset="0" stop-color="#081c2b"/><stop offset="1" stop-color="#2f6d86"/></linearGradient>
      <radialGradient id="hale"><stop offset="0" stop-color="#f3efd9" stop-opacity=".34"/><stop offset="1" stop-color="#f3efd9" stop-opacity="0"/></radialGradient></defs>
      <rect x="-3000" y="-3000" width="6000" height="3600" fill="url(#gok)"/>${yildiz}
      <g class="ay"><circle r="86" fill="url(#hale)"/><circle r="33" fill="#f3efd9"/><circle cx="-9" cy="-7" r="6" fill="#e2dcc0"/><circle cx="11" cy="9" r="4" fill="#e2dcc0"/></g>
      <path d="M-1600 300 Q-1200 214 -800 286 T0 268 T800 284 T1600 262 V360 H-1600Z" fill="#1f5068"/>
      ${evler()}<g>${tane}</g>
      <path d="M-1600 336 Q-1200 312 -800 332 T0 326 T800 334 T1600 322 V520 H-1600Z" fill="#edf4f7"/>
      <path d="M-1600 428 Q-1100 404 -600 422 T300 420 T1600 412 V524 H-1600Z" fill="#d8e5eb"/>
      <g class="esya"></g><g class="dron"></g><g class="on"></g>`;
    const q = s => svg.querySelector(s), hepsi = s => [...svg.querySelectorAll(s)];
    const esya = q('.esya'), on = q('.on'), dronG = q('.dron'), ay = q('.ay');
    dronG.innerHTML = DRON; dronG.setAttribute('transform', 'translate(-9999 0)');

    let G = 800, B = ALT;
    function olc() {
      const k = svg.getBoundingClientRect(), oran = (k.width || 800) / (k.height || 520);
      B = Math.max(enazBoy, enazGenislik / oran); G = B * oran;
      svg.setAttribute('viewBox', `${-G / 2} ${ALT - B} ${G} ${B}`);
      const dar = G < 420; // telefonda ay başlığın altına iner
      ay.setAttribute('transform', `translate(${G / 2 - (dar ? 36 : 110)} ${ALT - B + (dar ? 128 : Math.min(96, B * .18))}) scale(${dar ? .56 : 1})`);
    }
    olc(); new ResizeObserver(olc).observe(svg);

    const kar = hepsi('.kar').map((el, i) => ({ el, x: rnd(), y: rnd(), h: 14 + +el.getAttribute('r') * 11, f: i }));
    const pervane = hepsi('.pervane'), isik = hepsi('.isik');
    const isler = new Set(), parcaciklar = [];
    let t = 0, once = 0;

    function kare(ms) {
      const dt = Math.min(.1, (ms - once) / 1000 || 0); once = ms; t += dt;
      for (const k of kar) {
        const y = (k.y * 520 + t * k.h) % (B > 520 ? B : 520);
        k.el.setAttribute('cx', (k.x - .5) * G + Math.sin(t * .7 + k.f) * 9);
        k.el.setAttribute('cy', ALT - B + y);
      }
      for (const p of pervane) p.setAttribute('rx', 25 + 11 * Math.abs(Math.sin(t * 31)));
      isik.forEach((l, i) => l.setAttribute('opacity', (Math.floor(t * 1.4) + i) % 3 ? 1 : .35));
      for (let i = parcaciklar.length - 1; i >= 0; i--) {
        const p = parcaciklar[i]; p.o += dt;
        if (p.o >= p.sure) { p.el.remove(); parcaciklar.splice(i, 1); continue; }
        p.vy += p.g * dt; p.vx *= 1 - p.surt * dt; p.vy *= 1 - p.surt * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
        p.el.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.cevir ? Math.cos(p.a * .09) : 1 + p.o * 2} ${p.cevir ? 1 : 1 + p.o * 2})`);
        p.el.setAttribute('opacity', p.alfa * sinirla((p.sure - p.o) / (p.sure * .4)));
      }
      for (const f of [...isler]) f(t, dt);
      if (!HAREKETSIZ) requestAnimationFrame(kare);
    }
    function parcacik(svgKod, o) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'g'); el.innerHTML = svgKod; on.append(el);
      parcaciklar.push({ el, o: 0, a: 0, va: 0, g: 0, surt: 0, alfa: 1, ...o });
    }
    if (HAREKETSIZ) kare(0); else requestAnimationFrame(ms => { once = ms; kare(ms); });

    return {
      esya, on,
      kenar: () => ({ sol: -G / 2, sag: G / 2, ust: ALT - B }),
      her(f) { isler.add(f); return () => isler.delete(f); },
      dron(x, y, aci = 0) { dronG.setAttribute('transform', `translate(${x} ${y}) rotate(${aci})`); },
      puf(x, y) {
        if (HAREKETSIZ) return;
        for (let i = 0; i < 9; i++) { const yon = i / 8 * 2 - 1; parcacik('<circle r="5" fill="#fff"/>', { x: x + yon * 26, y: y - 2, vx: yon * 60, vy: -14 - rnd() * 22, g: 30, sure: .55, alfa: .85 }); }
      },
      konfeti(x, y) {
        if (HAREKETSIZ) return;
        const c = ['#c62f35', '#e2a72e', '#f3f6f4', '#1f9a70', '#4aa3d8'];
        for (let i = 0; i < 80; i++) {
          const a = -Math.PI / 2 + (rnd() - .5) * 1.9, v = 180 + rnd() * 330;
          parcacik(i % 3 ? `<rect x="-3" y="-4.5" width="6" height="9" rx="1" fill="${c[i % 5]}"/>` : `<circle r="3.2" fill="${c[i % 5]}"/>`,
            { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 330, surt: 1.1, sure: 2.2 + rnd() * 1.4, a: rnd() * 360, va: (rnd() - .5) * 500, cevir: true });
        }
      },
    };
  }

  window.Sahne = { kur, paket, kapakCiz, renk, yumusak, yayli, sinirla, HAREKETSIZ };
})();
