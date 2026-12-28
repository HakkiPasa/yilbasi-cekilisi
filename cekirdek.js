// Çekiliş mantığı: eşleştirme ve sonucun link içinde taşınması.
// Linkteki kodlama sonucu göze kapatır ve bozuk linki yakalar; parola koruması değildir.
(function (kok) {
  'use strict';
  const AYRAC = '\u001f';

  function rastgele(n) {
    const sinir = Math.floor(2 ** 32 / n) * n, b = new Uint32Array(1);
    do crypto.getRandomValues(b); while (b[0] >= sinir);
    return b[0] % n;
  }

  // p[i] = i. kişinin hediye alacağı kişinin sırası. Kendine çıkan olursa baştan karılır.
  function eslestir(adlar, rnd = rastgele) {
    const temiz = adlar.map(a => a.trim());
    const tekil = new Set(temiz.map(a => a.toLocaleLowerCase('tr')));
    if (temiz.length < 2 || temiz.some(a => !a) || tekil.size !== temiz.length)
      throw new Error('Listede en az iki, birbirinden farklı isim olmalı.');
    let p;
    do {
      p = temiz.map((_, i) => i);
      for (let i = p.length - 1; i > 0; i--) { const j = rnd(i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    } while (p.some((v, i) => v === i));
    return p;
  }

  const yeniKod = () => 'KAR-' + (100 + rastgele(900));

  function ozet(baytlar) {
    let h = 0x811c9dc5;
    for (const b of baytlar) h = Math.imul(h ^ b, 0x01000193) >>> 0;
    return [h >>> 24, (h >>> 16) & 255, (h >>> 8) & 255, h & 255];
  }
  function karistir(baytlar, tuz) {
    let a = ((tuz[0] << 24) | (tuz[1] << 16) | (tuz[2] << 8) | tuz[3]) >>> 0;
    return baytlar.map(b => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return b ^ ((t ^ (t >>> 14)) & 255);
    });
  }

  function kodla({ kod, sira, veren, alan }) {
    const tuz = [...crypto.getRandomValues(new Uint8Array(4))];
    const govde = [...new TextEncoder().encode([kod, sira, veren, alan].join(AYRAC))];
    return [...tuz, ...karistir([...ozet(govde), ...govde], tuz)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function coz(metin) {
    const t = String(metin ?? '').replace(/^#/, '').toLowerCase();
    if (!/^([0-9a-f]{2}){12,200}$/.test(t)) return null;
    const b = t.match(/../g).map(x => parseInt(x, 16));
    const acik = karistir(b.slice(4), b.slice(0, 4)), govde = acik.slice(4);
    if (ozet(govde).some((x, i) => x !== acik[i])) return null;
    const [kod, sira, veren, alan, fazla] = new TextDecoder().decode(new Uint8Array(govde)).split(AYRAC);
    if (!veren || !alan || fazla !== undefined) return null;
    return { kod, sira: Number(sira), veren, alan };
  }

  const api = { eslestir, yeniKod, kodla, coz };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else kok.Cekilis = api;
})(globalThis);
