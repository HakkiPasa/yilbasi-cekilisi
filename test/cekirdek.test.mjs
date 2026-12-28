import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { eslestir, kodla, coz, yeniKod } = createRequire(import.meta.url)('../cekirdek.js');
const ADLAR = ['Ada', 'Işıl', 'İnci', 'Çağrı', 'Öykü', 'Şule', 'Uğur', 'Can', 'Ece', 'Su'];

test('kimse kendine çıkmaz ve herkes bir kez çekilir', () => {
  for (let n = 0; n < 5000; n++) {
    const p = eslestir(ADLAR);
    assert.ok(p.every((v, i) => v !== i));
    assert.deepEqual([...p].sort((a, b) => a - b), ADLAR.map((_, i) => i));
  }
});
test('dağılım dengeli', () => {
  const say = Array(10).fill(0), tur = 18000;
  for (let n = 0; n < tur; n++) say[eslestir(ADLAR)[0]]++;
  assert.equal(say[0], 0);
  say.slice(1).forEach(s => assert.ok(Math.abs(s - tur / 9) < 250, String(s)));
});
test('hatalı liste reddedilir', () => {
  for (const l of [['Ada'], ['Ada', ''], ['Ada', 'ada '], ['İnci', 'inci']]) assert.throws(() => eslestir(l));
});
test('link Türkçe harflerle gidip gelir', () => {
  ADLAR.forEach((veren, sira) => {
    const v = { kod: 'KAR-482', sira, veren, alan: ADLAR[(sira + 1) % 10] };
    const t = kodla(v);
    assert.match(t, /^[0-9a-f]+$/);
    assert.deepEqual(coz(t), v);
    assert.deepEqual(coz('#' + t), v);
  });
});
test('bozuk ya da eksik link null döner', () => {
  const t = kodla({ kod: 'KAR-482', sira: 3, veren: 'Çağrı', alan: 'Öykü' });
  for (let i = 0; i < t.length; i++) {
    assert.equal(coz(t.slice(0, i)), null);
    assert.equal(coz(t.slice(0, i) + (t[i] === '0' ? '1' : '0') + t.slice(i + 1)), null);
  }
  for (const k of ['', '#', 'merhaba', t + 'ab', null, undefined]) assert.equal(coz(k), null);
});
test('kod biçimi', () => { for (let i = 0; i < 200; i++) assert.match(yeniKod(), /^KAR-[1-9]\d\d$/); });
