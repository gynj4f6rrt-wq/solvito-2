/* IRISH.2810, ενότητα "Live"
   Εγκατάσταση: ανέβασε τον φάκελο live/ δίπλα στο index.html και βάλε πριν το </body>:
   <script src="live/live.js" defer></script>
   Μπαίνει μόνη της πριν από το Booking. Τα κείμενα και οι φωτογραφίες αλλάζουν εδώ κάτω. */
{
const base = new URL('.', document.currentScript.src).href;

const PHOTOS = [ // κάθε σειρά γεμίζει όλο το πλάτος χωρίς να κόβεται καμία φωτογραφία
  [['smoke', 1179, 1358, 'Στη σκηνή, με καπνογόνα πίσω από το κοινό'],
   ['club', 1170, 1560, 'Πάνω από το κοινό, με τα κινητά αναμμένα'],
   ['mic', 900, 1600, 'Στο μικρόφωνο, σκυμμένος προς τον κόσμο']],
  [['trio', 1440, 960, 'Ασπρόμαυρη φωτογραφία με την παρέα'],
   ['sky', 828, 1472, 'Με το χέρι ψηλά κάτω από τον νυχτερινό ουρανό']],
  [['duo', 1200, 1600, 'Στα παρασκήνια, δύο μαζί'],
   ['four', 1200, 1600, 'Στα παρασκήνια, τέσσερις στον διάδρομο'],
   ['pool', 1200, 1600, 'Δίπλα στην πισίνα, στον ήλιο'],
   ['street', 717, 956, 'Στον δρόμο, με μοβ αμάνικο μπουφάν']],
];
const SCENES = [ // σημεία του βίντεο, σε δευτερόλεπτα
  ['arrival', 4, 'Αφίξεις'],
  ['sunset', 14, 'Ηλιοβασίλεμα'],
  ['crowd', 15, 'Μέσα στο club'],
];

const css = `
.lv{padding:0;background:#0b090a;color:#f4efea}
.lv button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit}
.lv button:focus-visible,.lv a:focus-visible,.lv-box :focus-visible{outline:2px solid #f4efea;outline-offset:4px}
.lv-stage{position:relative;height:clamp(640px,100vh,980px);height:clamp(640px,100svh,980px);overflow:hidden;background:#050405;isolation:isolate}
.lv-film{position:absolute;inset:0 0 0 50%;width:min(100%,1080px);transform:translateX(-50%);-webkit-mask:linear-gradient(90deg,#0000,#000 34%,#000 66%,#0000);mask:linear-gradient(90deg,#0000,#000 34%,#000 66%,#0000)}
.lv-film video{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 74%}
.lv-stage canvas{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:pan-y}
.lv-stage::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(0deg,#0b090a 2%,#0b090acc 20%,#0b090a00 46%),linear-gradient(180deg,#0b090a,#0b090a00 16%)}
.lv-stage .w{position:absolute;inset:auto 0 0;z-index:1;pointer-events:none;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:end;gap:24px clamp(32px,5vw,80px);padding-bottom:clamp(40px,5vw,64px)}
.lv-stage .w>div{justify-self:end;max-width:430px}
.lv-stage h2{font-size:clamp(110px,21vw,290px);line-height:.76;letter-spacing:-.06em;margin-left:-.04em}
.lv-stage p{font-size:19px;line-height:1.5;text-wrap:pretty}
.lv-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin-top:24px}
.lv-act>*{pointer-events:auto}
.lv button.bt{display:inline-flex;align-items:center;min-height:54px;padding:0 30px;background:#f4efea;color:#0b090a;font-weight:600}
.lv button.bt:hover{background:#d4261c;color:#fff}
.lv .ln{display:inline-block;padding:10px 0 4px;border-bottom:1px solid #d4261c;font-weight:600}
.lv-club{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:40px clamp(32px,6vw,96px);align-items:end;padding-top:clamp(72px,10vw,136px)!important}
.lv-club h2{font-size:clamp(34px,4vw,52px);text-wrap:balance}
.lv-club p{margin:18px 0 30px;color:#aaa19d;font-size:19px}
.lv-scenes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lv-scenes button{display:block}
.lv-scenes i{display:block;overflow:hidden;aspect-ratio:9/16;background:#151213}
.lv img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.lv-scenes button:hover img,.lv-row button:hover img{transform:scale(1.035)}
.lv-scenes b{display:flex;align-items:center;gap:10px;padding-top:12px;font-weight:600;font-size:16px;line-height:1.3}
.lv-scenes b svg{flex:none;width:11px;height:13px;fill:#d4261c}
.lv-photos{display:grid;gap:8px;padding:clamp(72px,10vw,136px) 8px 8px}
.lv-row{display:flex;gap:8px}
.lv-row button{flex:var(--r) 1 0;min-width:0;overflow:hidden;aspect-ratio:var(--r);background:#151213}
.lv-row button:focus-visible{outline-offset:-4px}
.lv-box{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#050405;color:#f4efea;font:400 17px/1.5 Commissioner,"Fira Sans",sans-serif}
.lv-box::backdrop{background:#050405}
.lv-view{position:absolute;inset:0;display:grid;place-items:center;padding:64px clamp(8px,7vw,96px)}
.lv-view>*{display:block;max-width:100%;max-height:calc(100vh - 128px);max-height:calc(100dvh - 128px);object-fit:contain}
.lv-view video{height:100vh;height:100dvh;background:#000}
.lv-box button{position:absolute;z-index:1;display:grid;place-items:center;width:52px;height:52px;padding:0;border:0;background:#0b090ab3;color:inherit;cursor:pointer}
.lv-box button:hover{background:#d4261c}
.lv-box button[hidden]{display:none}
.lv-box svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.lv-x{top:6px;right:6px}.lv-p{left:6px;bottom:6px}.lv-n{right:6px;bottom:6px}
.lv-count{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#aaa19d;font-size:15px;font-variant-numeric:tabular-nums;pointer-events:none}
@media(min-width:761px){.lv-p,.lv-n{bottom:auto;top:calc(50% - 26px)}}
@media(max-width:760px){
.hero nav{gap:0;margin-left:-8px}.hero nav a{padding:12px 8px;white-space:nowrap}
.lv-film{-webkit-mask:none;mask:none}.lv-film video{object-position:50% 60%}
.lv-stage::after{background:linear-gradient(0deg,#0b090a 8%,#0b090ad9 34%,#0b090a00 58%),linear-gradient(180deg,#0b090a,#0b090a00 14%)}
.lv-stage .w{grid-template-columns:minmax(0,1fr);padding-bottom:20px}.lv-stage .w>div{justify-self:start}
.lv-stage h2{font-size:36vw}.lv-stage p{font-size:17px}
.lv-club{grid-template-columns:minmax(0,1fr)}.lv-club p{margin:14px 0 24px}
.lv-scenes{gap:6px}.lv-scenes b{font-size:14px;gap:7px;align-items:flex-start}.lv-scenes b svg{margin-top:2px}
.lv-photos{display:flex;flex-wrap:wrap}.lv-row{display:contents}
.lv-row button{flex:0 0 calc((100% - 8px)*var(--r)/1.3125 - .1px)}
.lv-row button.wide{flex-basis:100%}.lv-row button.half{flex-basis:calc(50% - 4px)}
}
@media(prefers-reduced-motion:reduce){.lv img{transition:none}}
`;

const play = '<svg viewBox="0 0 11 13" aria-hidden="true"><path d="M0 0l11 6.5L0 13z"/></svg>';
const flat = PHOTOS.flat();
const wide = new Set(['smoke', 'trio', 'street']); // στο κινητό πιάνουν όλο το πλάτος
const half = new Set(['four', 'pool']); // στο κινητό μπαίνουν δύο δύο
const sec = document.createElement('section');
sec.className = 'lv';
sec.id = 'live';
sec.setAttribute('aria-label', 'Live');
sec.innerHTML = `
<div class="lv-stage">
  <div class="lv-film"><video muted loop playsinline preload="none" poster="${base}stage-poster.jpg" aria-label="Ο IRISH στη σκηνή, μπροστά σε κοινό με αναμμένα κινητά"></video></div>
  <canvas aria-hidden="true"></canvas>
  <div class="w"><h2>Live</h2><div>
    <p>Το κοινό με τα κινητά αναμμένα. Πάτα πάνω στην εικόνα και άναψε κι εσύ το δικό σου.</p>
    <div class="lv-act"><button class="bt" type="button" data-film="stage" data-at="0">Δες το με ήχο</button><a class="ln" href="#booking">Booking για live</a></div>
  </div></div>
</div>
<div class="w lv-club">
  <div><h2>Club show στο Ηράκλειο</h2><p>Με Toquel και Fly lo</p>
  <button class="bt" type="button" data-film="club" data-at="0">Δες το βίντεο</button></div>
  <div class="lv-scenes">${SCENES.map(([n, t, l]) => `<button type="button" data-film="club" data-at="${t}" aria-label="Δες το βίντεο από: ${l}"><i><img src="${base}club-${n}.jpg" alt="" loading="lazy" width="720" height="1280"></i><b>${play}${l}</b></button>`).join('')}</div>
</div>
<div class="lv-photos">${PHOTOS.map(r => `<div class="lv-row">${r.map(([n, w, h, alt]) => `<button type="button" data-photo="${n}" class="${wide.has(n) ? 'wide' : half.has(n) ? 'half' : ''}" style="--r:${(w / h).toFixed(4)}"><img src="${base}${n}.jpg" alt="${alt}" loading="lazy" width="${w}" height="${h}"></button>`).join('')}</div>`).join('')}</div>`;

const style = document.createElement('style');
style.textContent = css;
document.head.append(style);
const before = document.getElementById('booking') || document.querySelector('footer');
if (before) before.before(sec); else document.body.append(sec);
const navLink = document.querySelector('nav a[href="#booking"]');
if (navLink && !document.querySelector('nav a[href="#live"]')) navLink.insertAdjacentHTML('beforebegin', '<a href="#live">Live</a>');
if (location.hash === '#live') sec.scrollIntoView();

/* Προβολή σε πλήρη οθόνη. Σταματά το Nonstop όσο παίζει βίντεο και το συνεχίζει μετά. */
const box = document.createElement('dialog');
box.className = 'lv-box';
box.setAttribute('aria-label', 'Προβολή');
const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
box.innerHTML = `<div class="lv-view"></div><button type="button" class="lv-x" aria-label="Κλείσιμο">${ico('M5 5l14 14M19 5L5 19')}</button><button type="button" class="lv-p" aria-label="Προηγούμενη φωτογραφία">${ico('M15 4l-8 8 8 8')}</button><button type="button" class="lv-n" aria-label="Επόμενη φωτογραφία">${ico('M9 4l8 8-8 8')}</button><div class="lv-count" aria-live="polite"></div>`;
document.body.append(box);
const q = s => box.querySelector(s), view = q('.lv-view'), count = q('.lv-count');
const song = document.getElementById('irish-audio');
let at = -1, resume = false;

const open = photo => {
  q('.lv-p').hidden = q('.lv-n').hidden = !photo;
  if (!box.open) { box.showModal(); document.documentElement.style.overflow = 'hidden'; }
};
const showPhoto = i => {
  at = (i + flat.length) % flat.length;
  const [n, w, h, alt] = flat[at], img = new Image(w, h);
  img.src = `${base}${n}.jpg`; img.alt = alt; img.style.height = 'auto';
  view.replaceChildren(img);
  count.textContent = `${at + 1} από ${flat.length}`;
  open(true);
};
const showFilm = (name, t) => {
  at = -1; count.textContent = '';
  if (song && !song.paused) { resume = true; song.pause(); }
  const v = document.createElement('video');
  v.controls = true; v.playsInline = true; v.src = `${base}${name}.mp4`;
  if (t) v.addEventListener('loadedmetadata', async () => {
    const jump = () => { v.currentTime = t; };
    if (v.seekable.length && v.seekable.end(0) > t) return jump();
    try { // server χωρίς byte ranges: κατεβάζει πρώτα το αρχείο για να μπορεί να πάει στο σημείο
      const url = URL.createObjectURL(await (await fetch(v.src)).blob());
      if (!v.isConnected) return URL.revokeObjectURL(url);
      v.addEventListener('loadedmetadata', jump, { once: true });
      v.src = url; v.play().catch(() => {});
    } catch { /* παίζει από την αρχή */ }
  }, { once: true });
  view.replaceChildren(v);
  open(false);
  v.play().catch(() => {});
};
sec.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.photo) showPhoto(flat.findIndex(p => p[0] === b.dataset.photo));
  else if (b.dataset.film) showFilm(b.dataset.film, +b.dataset.at);
});
q('.lv-x').onclick = () => box.close();
q('.lv-p').onclick = () => showPhoto(at - 1);
q('.lv-n').onclick = () => showPhoto(at + 1);
view.onclick = e => { if (e.target === view) box.close(); };
box.addEventListener('keydown', e => {
  if (at < 0) return;
  if (e.key === 'ArrowLeft') showPhoto(at - 1);
  if (e.key === 'ArrowRight') showPhoto(at + 1);
});
let x0 = null;
view.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
view.addEventListener('touchend', e => {
  if (at < 0 || x0 === null) return;
  const d = e.changedTouches[0].clientX - x0;
  if (Math.abs(d) > 50) showPhoto(at + (d < 0 ? 1 : -1));
});
box.addEventListener('close', () => {
  view.replaceChildren();
  document.documentElement.style.overflow = '';
  if (resume) { resume = false; song.play().catch(() => {}); }
});

/* Τα φώτα: συνεχίζουν το κοινό του βίντεο ως τις άκρες της οθόνης. */
const stage = sec.querySelector('.lv-stage'), cv = stage.querySelector('canvas'), cx = cv.getContext('2d');
const loop = stage.querySelector('video');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const glow = document.createElement('canvas');
glow.width = glow.height = 128;
{
  const g = glow.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, '#fff'); r.addColorStop(.07, '#fffdf6'); r.addColorStop(.15, 'rgba(255,238,222,.42)');
  r.addColorStop(.4, 'rgba(255,214,205,.1)'); r.addColorStop(1, 'rgba(255,205,200,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
}
let W = 0, H = 0, crowd = [], mine = [], raf = 0, px = -9999, py = -9999;
const layout = () => {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = stage.clientWidth; H = stage.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.globalCompositeOperation = 'lighter';
  let s = 28; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  crowd = [];
  if (W > 760) {
    const film = Math.min(W, 1080), n = Math.round(W / 3.4);
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, d = Math.pow(rnd(), 1.7);          // d: 0 μακριά, 1 κοντά
      const edge = Math.min(1, Math.max(0, (Math.abs(x - W / 2) / film - (x > W / 2 ? .33 : .17)) / .2));
      if (edge > .05) crowd.push({ x, y: H * (.485 + d * .27) + (rnd() - .5) * 14, r: 9 + d * 30, a: edge * (.45 + rnd() * .55), p: rnd() * 6.3, v: .5 + rnd() * 1.6 });
    }
  }
};
const dot = (x, y, r, a) => { cx.globalAlpha = Math.max(0, Math.min(1, a)); cx.drawImage(glow, x - r, y - r, r * 2, r * 2); };
const draw = ms => {
  raf = 0;
  const t = ms / 1000;
  cx.clearRect(0, 0, W, H);
  for (const l of crowd) {
    const near = Math.max(0, 1 - Math.hypot(l.x - px, l.y - py) / 190);
    const sway = still ? 0 : Math.sin(t * l.v + l.p);
    dot(l.x + sway * l.r * .16, l.y, l.r * (1 + near * .9), l.a * (.78 + sway * .22) + near * .5);
  }
  for (const l of mine) {
    const k = still ? 1 : Math.min(1, (ms - l.t) / 500), burst = still ? 0 : Math.max(0, 1 - (ms - l.t) / 900);
    dot(l.x + (still ? 0 : Math.sin(t * 1.3 + l.p) * 4), l.y, 46 * k + burst * 130, .55 + .45 * k);
  }
  if (seen && !still) raf = requestAnimationFrame(draw);
};
const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
let seen = false;
cv.addEventListener('click', e => {
  const b = cv.getBoundingClientRect();
  mine.push({ x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now(), p: Math.random() * 6 });
  if (mine.length > 150) mine.shift();
  kick();
});
cv.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const b = cv.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top;
  if (still) kick();
});
cv.addEventListener('pointerleave', () => { px = py = -9999; if (still) kick(); });
const sizeWatch = new ResizeObserver(() => {
  const ow = W, oh = H; layout();
  if (ow) for (const l of mine) { l.x *= W / ow; l.y *= H / oh; }
  kick();
});
sizeWatch.observe(stage);
const seeWatch = new IntersectionObserver(es => {
  seen = es[es.length - 1].isIntersecting;
  if (seen) {
    kick();
    if (!still) { if (!loop.src) loop.src = `${base}stage-loop.mp4`; loop.play().catch(() => {}); }
  } else loop.pause();
}, { rootMargin: '150px' });
seeWatch.observe(stage);
}
