// Decembar 2026: objave 1 (3. 12. „Verili ste se“) i 3 (9. 12. „Kada se ne venčava 2027“); POST karusel 1080x1350
// Pokretanje: node alati/decembar-1.js  (slike idu u objave/<datum-naziv>/NN.jpg)
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const APP = '/home/claude/eproslava';
const { mark } = require(path.join(APP, 'src/lib/brand.js'));
const F = (n) => `file://${APP}/public/fonts/${n}.css`;
const REPO = path.resolve(__dirname, '..');

const T = {
  G: { bg: 'radial-gradient(120% 90% at 50% 0%, #2F6F5E 0%, #1B3F35 62%, #0F2A22 100%)', ink: '#F4EFE4', sub: 'rgba(244,239,228,.80)', acc: '#E6C887', line: 'rgba(230,200,135,.55)' },
  C: { bg: 'linear-gradient(180deg, #F7F3EA 0%, #F1EADC 100%)', ink: '#1B3F35', sub: '#55645E', acc: '#2F6F5E', line: 'rgba(47,111,94,.45)' },
  A: { bg: 'radial-gradient(120% 90% at 50% 0%, #E6C887 0%, #D3AE62 55%, #C29A50 100%)', ink: '#1B3F35', sub: 'rgba(27,63,53,.82)', acc: '#ffffff', line: 'rgba(27,63,53,.45)' },
};

function page(t, i, n, inner, last = false) {
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${F('fraunces')}"><link rel="stylesheet" href="${F('instrument-sans')}"><link rel="stylesheet" href="${F('instrument-serif')}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:${t.bg};color:${t.ink};font-family:'Instrument Sans',sans-serif;-webkit-font-smoothing:antialiased;position:relative}
.kick{position:absolute;left:96px;font-weight:600;font-size:27px;letter-spacing:.16em;text-transform:uppercase;color:${t.acc === '#ffffff' ? '#1B3F35' : t.acc}}
.ttl{font-family:'Fraunces',serif;font-weight:600;letter-spacing:-.022em;line-height:1.03}
.it{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;color:${t.acc};letter-spacing:0}
.sub{font-size:40px;line-height:1.42;color:${t.sub}}
.rule{width:180px;height:3px;background:${t.line};margin:40px 0}
.cnt{position:absolute;top:60px;right:84px;font-size:25px;font-weight:500;color:${t.sub};letter-spacing:.06em}
.foot{position:absolute;left:80px;right:80px;bottom:44px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px;font-family:'Fraunces',serif;font-weight:600;font-size:28px}
.brand svg{width:48px;height:48px;border-radius:12px}
.swipe{font-size:26px;font-weight:500;color:${t.sub}}
.body{position:absolute;left:96px;right:96px}
.big{font-family:'Fraunces',serif;font-weight:600;font-size:132px;line-height:1;color:${t.acc === '#ffffff' ? '#fff' : t.acc};letter-spacing:-.03em}
</style></head><body>${inner}${n > 1 ? `<div class="cnt">${i}/${n}</div>` : ''}
<div class="foot"><div class="brand">${mark({ bg: 'tile' })}<span>eProslava</span></div>${last ? '' : '<div class="swipe">Prevucite →</div>'}</div></body></html>`;
}

// ───── objava 1: „Verili ste se?“ (3. 12.) ─────
const steps1 = [
  ['1', 'Izaberite datum', 'Prvo proverite kada crkva ne venčava (posti, srede i petci), pa tek onda zovite salu.'],
  ['2', 'Gosti i budžet', 'Odredite okvirni broj gostiju i koliko možete da potrošite. Od toga zavisi sve ostalo: sala, meni, broj stolova.'],
  ['3', 'Sala, muzika, fotograf', 'Prvo rezervišite ono što se najbrže popuni, naročito za popularne subote.'],
  ['4', 'Lista gostiju', 'Napravite spisak po grupama: porodica, kumovi, prijatelji, posao. Lakše je i kasnije za raspored sedenja.'],
  ['5', 'Pozivnice', 'Pozivnice šaljite 6 do 8 nedelja ranije, a rok za potvrdu stavite 2 do 3 nedelje pre venčanja.'],
];
const A = [];
const N1 = 7;
A.push(page(T.G, 1, N1, `
<div class="kick" style="top:250px">Verili ste se? 💍</div>
<div class="body" style="top:320px"><div class="ttl" style="font-size:132px">Prvih 6 koraka<br><span class="it">do venčanja</span></div>
<div class="rule"></div><div class="sub" style="font-size:40px">Redom kojim ih je najlakše raditi.<br>Sačuvajte da vam bude pri ruci.</div></div>`));
steps1.forEach(([k, h, s], idx) => {
  A.push(page(T.C, idx + 2, N1, `
<div class="body" style="top:340px"><div class="big">${k}</div>
<div class="ttl" style="font-size:88px;margin-top:20px">${h}</div><div class="rule"></div><div class="sub">${s}</div></div>`));
});
A.push(page(T.A, 7, N1, `
<div class="kick" style="top:250px">6 · Rokovi</div>
<div class="body" style="top:320px"><div class="ttl" style="font-size:96px">Upišite datum i dobijte <span class="it">tačne rokove</span></div>
<div class="rule"></div><div class="sub" style="font-size:38px">Besplatna ček-lista sa rokovima za restoran, muziku, pozivnice i potvrde dolaska.<br><br><b>eproslava.rs → Alati</b></div></div>`, true));

// ───── objava 3: „Kada se ne venčava 2027“ (9. 12.) ─────
const N2 = 6;
const B = [];
B.push(page(T.G, 1, N2, `
<div class="kick" style="top:250px">Crkveni kalendar</div>
<div class="body" style="top:320px"><div class="ttl" style="font-size:128px">Kada se ne<br>venčava <span class="it">u 2027?</span></div>
<div class="rule"></div><div class="sub" style="font-size:40px">Posti i dani kada crkva ne venčava.<br>Sačuvajte pre nego što zakažete datum.</div></div>`));
const rows = [
  ['Svake nedelje', 'Srede i petci', 'Posni dani tokom cele godine: crkva ne venčava ni sredom ni petkom.'],
  ['Proleće', '15. mart – 1. maj', 'Veliki (Vaskršnji) post. Vaskrs je 2. maja 2027, a ni Svetla nedelja posle njega nije za venčanja.'],
  ['Leto i jesen', 'Tri kraća posta', 'Petrovski post: 28. jun – 11. jul.<br>Gospojinski post: 14. – 27. avgust.<br>Strogi post su i 11. i 27. septembar.'],
  ['Zima', '28. novembar – 6. januar', 'Božićni post. Ne venčava se ni od Božića do Bogojavljenja (7. – 19. januar).'],
];
rows.forEach(([k, h, s], idx) => {
  B.push(page(T.C, idx + 2, N2, `
<div class="kick" style="top:340px;color:#2F6F5E">${k}</div>
<div class="body" style="top:410px"><div class="ttl" style="font-size:92px">${h}</div><div class="rule"></div><div class="sub" style="font-size:42px">${s}</div></div>`));
});
B.push(page(T.A, 6, N2, `
<div class="kick" style="top:250px">Dobra vest</div>
<div class="body" style="top:320px"><div class="big" style="font-size:230px">32</div>
<div class="ttl" style="font-size:70px;margin-top:10px">subote bez posta i većih praznika u 2027.</div>
<div class="rule"></div><div class="sub" style="font-size:34px">Proverite svoj datum u besplatnom alatu „Kada se ne venčava“ (eproslava.rs → Alati). Tačan datum crkvenog venčanja potvrdite sa svojim sveštenikom.</div></div>`, true));

async function render(folder, slides) {
  const dir = path.join(REPO, 'objave', folder); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (let i = 0; i < slides.length; i++) {
    const tmp = path.join(dir, `_${i + 1}.html`); fs.writeFileSync(tmp, slides[i]);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, '0')}.png`) });
    fs.unlinkSync(tmp);
  }
  await b.close();
}
(async () => {
  await render('2026-12-03-verili-ste-se', A);
  await render('2026-12-09-kada-se-ne-vencava', B);
})();
