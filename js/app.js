import { PetSound } from './audio.js';

/* ------------------------------------------------------------------ data */
const HEART_PATH = 'M16 28.4C15.6 28.1 3 19.4 3 11.3 3 6.8 6.6 3.6 10.8 3.6c2.4 0 4.4 1.2 5.2 2.9.8-1.7 2.8-2.9 5.2-2.9C25.4 3.6 29 6.8 29 11.3c0 8.1-12.6 16.8-13 17.1Z';
const SPARK_PATH = 'M12 0c.55 6.1 1.75 9.6 4 11.1 2.25 1.5 5.1 2 7.9 2-2.8 0-5.65.5-7.9 2-2.25 1.5-3.45 5-4 11.1-.55-6.1-1.75-9.6-4-11.1-2.25-1.5-5.1-2-7.9-2 2.8 0 5.65-.5 7.9-2C10.25 9.6 11.45 6.1 12 0Z';

const HEART_COLORS = ['#f79ab0', '#f8b7c8', '#f6a3b6', '#ffc4d1', '#f28ea8', '#ffafc0'];
const SPARK_COLORS = ['#fff3cf', '#ffe6a8', '#ffffff', '#ffe1ec'];

const ORDER = ['knit', 'long_pink', 'cream', 'knit_bun', 'halfup', 'checker', 'tiered', 'polka', 'jeans'];

/* ---- reactions: kaomoji + little drawn icons (no words) ---- */
const KAOMOJI = [
  "(◍•ᴗ•◍)",
  "(๑•ᴗ•๑)",
  "(´▽｀)",
  "(・ω・)",
  "(｡･ω･｡)",
  "(＾▽＾)",
  "(￣▽￣)",
  "(*^▽^*)",
  "(〃'▽'〃)",
  "(>ω<)",
  "(灬ºωº灬)",
  "(*/ω＼*)",
  "(=^･ω･^=)",
  "(=｀ω´=)",
  "(≧▽≦)",
  "(˘ ³˘)♥",
  "♡( ◡‿◡ )",
  "(´,,•ω•,,)♡",
  "(*ﾉωﾉ)",
  "(◕ᴗ◕✿)",
  "(´-ω-`)",
  "U・ω・U"
];

const CAT_SVG = `<svg viewBox="0 0 48 44" class="emote-svg wide">
  <path d="M9.5 17.5 6.8 5.2 17.4 10.8Z" fill="#fbdbe4" stroke="#9d7a85" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M38.5 17.5 41.2 5.2 30.6 10.8Z" fill="#fbdbe4" stroke="#9d7a85" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <ellipse cx="24" cy="25.5" rx="16.4" ry="14.2" fill="#fde6ec" stroke="#9d7a85" stroke-width="2.2"/>
  <path d="M16.4 24c1.4-2.6 4.2-2.6 5.6 0" fill="none" stroke="#6f5a62" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M26 24c1.4-2.6 4.2-2.6 5.6 0" fill="none" stroke="#6f5a62" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M24 27.6 22.2 30h3.6Z" fill="#ef8aa4"/>
  <path d="M24 30c-1.1 2-3 2.6-4.7 1.9M24 30c1.1 2 3 2.6 4.7 1.9" fill="none" stroke="#9d7a85" stroke-width="1.7" stroke-linecap="round"/>
  <g stroke="#b8929c" stroke-width="1.5" stroke-linecap="round">
    <path d="M6.4 24.8 11 23.8M6.4 29 11 28.6M41.6 24.8 37 23.8M41.6 29 37 28.6"/>
  </g>
  <ellipse cx="14.2" cy="30" rx="3.3" ry="2.1" fill="#f7b6c6" opacity="0.85"/>
  <ellipse cx="33.8" cy="30" rx="3.3" ry="2.1" fill="#f7b6c6" opacity="0.85"/>
</svg>`;

const ICON_HEART = `<svg viewBox="0 0 32 32" class="emote-svg"><path d="${HEART_PATH}" fill="#f4829d"/><ellipse cx="11" cy="10.6" rx="2.5" ry="1.8" fill="#fff" opacity="0.8" transform="rotate(-25 11 10.6)"/></svg>`;
const ICON_STAR = `<svg viewBox="0 0 32 32" class="emote-svg"><path d="${SPARK_PATH}" fill="#f6c657"/><circle cx="25.5" cy="6.5" r="1.7" fill="#ffe9a8"/></svg>`;
const ICON_FLOWER = `<svg viewBox="0 0 32 32" class="emote-svg"><g fill="#f9b8c9"><circle cx="16" cy="7.4" r="4.7"/><circle cx="23.6" cy="13.6" r="4.7"/><circle cx="20.7" cy="22.7" r="4.7"/><circle cx="11.3" cy="22.7" r="4.7"/><circle cx="8.4" cy="13.6" r="4.7"/></g><circle cx="16" cy="16" r="3.5" fill="#ffe3a6"/></svg>`;
const ICON_SPARKLES = `<svg viewBox="0 0 32 32" class="emote-svg"><path d="${SPARK_PATH}" fill="#f7cf6b"/><path d="${SPARK_PATH}" fill="#f9a9bd" transform="translate(17,9) scale(0.46)"/><path d="${SPARK_PATH}" fill="#ffffff" transform="translate(9,17) scale(0.3)"/></svg>`;

/* ------------------------------------------------------------------ dom */
const $ = (id) => document.getElementById(id);
const stageEl = $('stage');
const petZoneEl = $('petZone');
const petEl = $('pet');
const spriteEl = $('sprite');
const blushEl = $('blush');
const fxEl = $('fx');
const emoteEl = $('emote');
const emoteInnerEl = $('emoteInner');
const hintEl = $('hint');
const itemsEl = $('items');
const counterEl = $('counter');
const meterRowEl = $('meterRow');
const soundBtn = $('soundBtn');
const petalLayer = $('petalLayer');
const handEl = $('hand');

/* ------------------------------------------------------------------ state */
const sound = new PetSound();
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let sprites = [];
let byId = new Map();
let currentId = null;
let headLimit = 0.58;
let affinity = 0;
let totalPets = 0;
let maxed = false;
let petting = false;
let touchDown = false;
let hintDone = false;
let lastMoveAt = 0;
let lastTickAt = 0;
let emoteTimer = 0;
let lastEmoteAt = 0;
let meterLevel = -1;

const spring = { squash: 0, tilt: 0, targetTilt: 0 };

/* ------------------------------------------------------------------ utils */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

/* ------------------------------------------------------------------ build */
function buildPetals() {
  if (reduced) return;
  const n = window.innerWidth < 720 ? 8 : 14;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.className = 'petal';
    const size = rand(7, 14);
    p.style.left = `${rand(-4, 100)}%`;
    p.style.width = p.style.height = `${size}px`;
    p.style.animationDuration = `${rand(15, 30)}s`;
    p.style.animationDelay = `${-rand(0, 26)}s`;
    p.style.opacity = '0';
    petalLayer.appendChild(p);
  }
}

function buildMeter() {
  for (let i = 0; i < 5; i++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 32 32');
    s.setAttribute('class', 'mh');
    s.innerHTML = `<path d="${HEART_PATH}"/>`;
    meterRowEl.appendChild(s);
  }
}

function buildItems() {
  itemsEl.innerHTML = '';
  for (const s of sprites) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'item';
    b.dataset.id = s.id;
    b.setAttribute('role', 'option');
    b.setAttribute('aria-label', `${s.name} ${s.desc || ''}`);
    b.title = s.desc || s.name;
    b.innerHTML = `<span class="thumb"><img src="assets/thumbs/${s.thumb}" alt="" draggable="false"></span><span class="label">${s.name}</span>`;
    b.addEventListener('click', () => {
      sound.ensure();
      select(s.id);
    });
    itemsEl.appendChild(b);
  }
}

/* ------------------------------------------------------------------ sprite */
function applyBlush(s) {
  const [cx, cy, r] = s.cheek;
  const cheeks = blushEl.querySelectorAll('.cheek');
  const w = 1.85 * r, h = 1.28 * r, spread = 1.26 * r;
  const set = (el, x) => {
    el.style.left = `${(x * 100).toFixed(2)}%`;
    el.style.top = `${(cy * 100).toFixed(2)}%`;
    el.style.width = `${(w * 100).toFixed(2)}%`;
    el.style.height = `${(h * 100).toFixed(2)}%`;
  };
  set(cheeks[0], cx - spread);
  set(cheeks[1], cx + spread);
  headLimit = Math.min(0.66, s.faceBox[3] + 0.12);
}

function select(id, { instant = false, silent = false } = {}) {
  if (id === currentId) return;
  const s = byId.get(id);
  if (!s) return;
  currentId = id;
  for (const b of itemsEl.children) b.classList.toggle('is-active', b.dataset.id === id);

  const apply = () => {
    spriteEl.onload = () => {
      petEl.classList.remove('switching', 'is-loading');
      applyBlush(s);
      requestAnimationFrame(placeEmote);
    };
    spriteEl.src = `assets/sprites/${s.file}`;
  };

  if (instant) {
    apply();
  } else {
    petEl.classList.add('switching');
    setTimeout(apply, 160);
    if (!silent) {
      sound.chime();
      sparkleBurst();
      showEmote(Math.random() < 0.5 ? 'star' : 'flower', 1500);
    }
  }
}

/* ------------------------------------------------------------------ fx */
function spawnFx(kind, x, y, scale = 1) {
  const el = document.createElement('div');
  el.className = kind === 'heart' ? 'fx-heart' : 'fx-spark';
  const size = kind === 'heart' ? rand(15, 28) * scale : rand(9, 17) * scale;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty('--dx', `${rand(-52, 52).toFixed(1)}px`);
  el.style.setProperty('--dy', `${rand(-115, -58).toFixed(1)}px`);
  el.style.setProperty('--rot', `${rand(-45, 45).toFixed(1)}deg`);
  el.style.setProperty('--dur', `${rand(1.15, 1.9).toFixed(2)}s`);
  const color = kind === 'heart' ? pick(HEART_COLORS) : pick(SPARK_COLORS);
  el.innerHTML = `<svg viewBox="0 0 32 32"><path d="${kind === 'heart' ? HEART_PATH : SPARK_PATH}" fill="${color}"/></svg>`;
  fxEl.appendChild(el);
  el.addEventListener('animationend', () => el.remove(), { once: true });
  while (fxEl.childElementCount > 46) fxEl.firstElementChild.remove();
}

function headAnchor() {
  const pr = petEl.getBoundingClientRect();
  const rot = 0;
  return {
    x: pr.width * 0.5,
    y: pr.height * 0.3,
    left: pr.left,
    top: pr.top,
    w: pr.width,
    h: pr.height,
  };
}

function sparkleBurst() {
  const a = headAnchor();
  for (let i = 0; i < 10; i++) {
    spawnFx('spark', rand(0.1, 0.9) * a.w, rand(0.08, 0.5) * a.h, rand(0.8, 1.4));
  }
  for (let i = 0; i < 5; i++) {
    spawnFx('heart', rand(0.2, 0.8) * a.w, rand(0.1, 0.42) * a.h, rand(0.7, 1.1));
  }
}

function bigBurst() {
  const a = headAnchor();
  for (let i = 0; i < 22; i++) {
    spawnFx('heart', a.w * 0.5 + rand(-a.w * 0.42, a.w * 0.42), a.h * 0.28 + rand(-a.h * 0.18, a.h * 0.18), rand(0.75, 1.5));
  }
  for (let i = 0; i < 8; i++) {
    spawnFx('spark', a.w * 0.5 + rand(-a.w * 0.38, a.w * 0.38), a.h * 0.25 + rand(-a.h * 0.15, a.h * 0.15), rand(1, 1.6));
  }
}

/* ------------------------------------------------------------------ bubble */
function placeEmote() {
  if (!emoteEl.classList.contains('show')) return;
  const pz = petZoneEl.getBoundingClientRect();
  const pr = petEl.getBoundingClientRect();
  const bw = emoteEl.offsetWidth;
  const bh = emoteEl.offsetHeight;
  let x = pr.left - pz.left + pr.width * 0.62;
  let y = pr.top - pz.top + pr.height * 0.055;
  x = clamp(x, bw / 2 + 10, pz.width - bw / 2 - 10);
  y = Math.max(bh + 8, y);
  emoteEl.style.left = `${x.toFixed(1)}px`;
  emoteEl.style.top = `${y.toFixed(1)}px`;
}

/** pick what pops up: kaomoji most of the time, plus hand-drawn icons */
function emoteMarkup(kind) {
  if (kind === 'cat') return CAT_SVG;
  if (kind === 'heart') return ICON_HEART;
  if (kind === 'star') return ICON_STAR;
  if (kind === 'flower') return ICON_FLOWER;
  if (Math.random() < 0.6) return `<span class="kao">${pick(KAOMOJI)}</span>`;
  return pick([ICON_HEART, ICON_STAR, ICON_FLOWER, CAT_SVG, ICON_SPARKLES]);
}

function showEmote(kind, ms = 1700) {
  emoteInnerEl.innerHTML = emoteMarkup(kind);
  emoteEl.classList.remove('show', 'pop');
  void emoteEl.offsetWidth;
  emoteEl.classList.add('show', 'pop');
  placeEmote();
  lastEmoteAt = performance.now();
  clearTimeout(emoteTimer);
  emoteTimer = setTimeout(() => emoteEl.classList.remove('show'), ms);
}

/* ------------------------------------------------------------------ meter */
const METER_AT = [0.08, 0.28, 0.48, 0.68, 0.88];
function updateMeter() {
  const lvl = METER_AT.reduce((n, t) => n + (affinity >= t ? 1 : 0), 0);
  if (lvl === meterLevel) return;
  meterLevel = lvl;
  const hs = meterRowEl.children;
  for (let i = 0; i < hs.length; i++) {
    const on = i < lvl;
    if (on && !hs[i].classList.contains('on')) hs[i].classList.add('on');
    if (!on && hs[i].classList.contains('on')) hs[i].classList.remove('on');
  }
}

function updateCounter() {
  counterEl.innerHTML = `被摸头 <b>${totalPets}</b> 次`;
}

/* ------------------------------------------------------------------ petting */
function inHead(e) {
  const r = petEl.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  return x > 0.0 && x < 1.0 && y > -0.04 && y < headLimit;
}

function petTick(e) {
  lastTickAt = performance.now();
  lastMoveAt = lastTickAt;
  totalPets++;
  affinity = Math.min(1, affinity + 0.022);
  updateCounter();
  updateMeter();
  sound.petNote(0.55 + affinity * 0.7);
  sound.padOn(0.03 + affinity * 0.03);
  blushEl.classList.add('on');

  const pr = petEl.getBoundingClientRect();
  const x = e.clientX - pr.left;
  const y = e.clientY - pr.top;
  handEl.style.left = `${x.toFixed(1)}px`;
  handEl.style.top = `${y.toFixed(1)}px`;
  handEl.classList.remove('pat');
  void handEl.offsetWidth;
  handEl.classList.add('pat');
  spawnFx('heart', x + rand(-6, 6), y + rand(-6, 6), 1);
  if (Math.random() < 0.4) spawnFx('spark', x + rand(-24, 24), y + rand(-18, 18), rand(0.7, 1.2));

  spring.squash = Math.min(1, spring.squash + 0.55);
  spring.targetTilt = clamp((x / pr.width - 0.5) * 7, -4.5, 4.5);

  if (!hintDone) {
    hintDone = true;
    hintEl.classList.add('hide');
  }

  if (affinity >= 1 && !maxed) {
    maxed = true;
    bigBurst();
    showEmote('heart', 2300);
    sound.chime();
  }
  if (performance.now() - lastEmoteAt > 1600 && Math.random() < 0.5) showEmote();
}

function startPetting() {
  if (!petting) {
    petting = true;
    petEl.classList.add('is-petting');
    document.body.classList.add('is-petting');
    handEl.classList.add('show');
    sound.ensure();
    if (!hintDone) {
      hintDone = true;
      hintEl.classList.add('hide');
    }
    if (performance.now() - lastEmoteAt > 650) showEmote();
  }
}

function endPetting() {
  if (!petting) return;
  petting = false;
  petEl.classList.remove('is-petting');
  document.body.classList.remove('is-petting');
  handEl.classList.remove('show');
  spring.targetTilt = 0;
  sound.padOff();
  sound.resetScale();
  setTimeout(() => {
    if (!petting) blushEl.classList.remove('on');
  }, 1000);
}

/* ------------------------------------------------------------------ events */
function bindEvents() {
  // unlock audio on the first real gesture
  const unlock = () => {
    sound.ensure();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
    window.removeEventListener('touchstart', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock);
  window.addEventListener('touchstart', unlock, { passive: true });

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' && !touchDown) return;
    if (!byId.size) return;
    if (inHead(e)) {
      startPetting();
      const now = performance.now();
      if (now - lastTickAt > 92) petTick(e);
      lastMoveAt = now;
    } else if (petting) {
      // give a little grace so quick wobbles do not stop it
      if (performance.now() - lastMoveAt > 60) endPetting();
    }
  }, { passive: true });

  petEl.addEventListener('pointerdown', (e) => {
    sound.ensure();
    if (e.pointerType === 'touch') touchDown = true;
    if (inHead(e)) {
      // a simple tap / click still gives feedback
      startPetting();
      petTick(e);
      lastMoveAt = performance.now();
    } else {
      const pr = petEl.getBoundingClientRect();
      spawnFx('heart', e.clientX - pr.left, e.clientY - pr.top, 1.1);
      showEmote('cat', 1500);
      sound.tap();
    }
  }, { passive: true });

  const release = () => {
    touchDown = false;
    endPetting();
  };
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('pointercancel', release, { passive: true });

  window.addEventListener('blur', () => {
    touchDown = false;
    endPetting();
  });

  document.addEventListener('pointerleave', () => {
    if (!touchDown) endPetting();
  });

  // sound toggle
  const readMute = () => { try { return localStorage.getItem('pib.sound') === 'off'; } catch { return false; } };
  const writeMute = (v) => { try { localStorage.setItem('pib.sound', v); } catch {} };
  const savedMute = readMute();
  sound.muted = savedMute;
  soundBtn.classList.toggle('is-muted', savedMute);
  soundBtn.addEventListener('click', () => {
    sound.ensure();
    const next = !sound.muted;
    sound.setMuted(next);
    soundBtn.classList.toggle('is-muted', next);
    writeMute(next ? 'off' : 'on');
    if (!next) sound.tap();
  });

  window.addEventListener('resize', () => {
    placeEmote();
    if (sprites.length && currentId) applyBlush(byId.get(currentId));
  });

  // keyboard: space gives a little pat
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && byId.size) {
      e.preventDefault();
      if (!currentId) return;
      const pr = petEl.getBoundingClientRect();
      const fake = { clientX: pr.left + pr.width * 0.5, clientY: pr.top + pr.height * 0.18 };
      startPetting();
      for (let i = 0; i < 3; i++) setTimeout(() => petTick(fake), i * 90);
      setTimeout(endPetting, 420);
    }
  });
}

/* ------------------------------------------------------------------ loop */
let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  if (petting && now - lastMoveAt > 300) endPetting();

  spring.squash *= Math.pow(0.045, dt);
  spring.tilt += (spring.targetTilt - spring.tilt) * Math.min(1, dt * 7);
  if (!petting) affinity = Math.max(0, affinity - dt * 0.012);
  if (maxed && affinity < 0.72) maxed = false;
  updateMeter();

  const t = now / 1000;
  const breath = reduced ? 0 : Math.sin(t * 1.15) * 0.008 + Math.sin(t * 2.7) * 0.0018;
  const sway = reduced ? 0 : Math.sin(t * 0.55) * 0.85 + Math.sin(t * 1.31) * 0.22;
  const sq = spring.squash;
  const sx = 1 + sq * 0.032;
  const sy = 1 - sq * 0.042 + breath;
  const ty = -sq * 4.5 + (reduced ? 0 : Math.sin(t * 1.15) * 1.6);
  petEl.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) rotate(${(sway + spring.tilt).toFixed(3)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

  requestAnimationFrame(frame);
}

/* ------------------------------------------------------------------ boot */
async function boot() {
  buildPetals();
  buildMeter();
  updateCounter();

  let data = [];
  try {
    const res = await fetch('assets/sprites/sprites.json', { cache: 'no-cache' });
    data = await res.json();
  } catch (err) {
    console.error('failed to load sprites.json', err);
  }

  const ordered = ORDER.map((id) => data.find((s) => s.id === id)).filter(Boolean);
  sprites = ordered.length ? ordered : data;
  byId = new Map(sprites.map((s) => [s.id, s]));

  if (!sprites.length) {
    document.body.insertAdjacentHTML('beforeend', '<p style="position:fixed;inset:auto 0 45% 0;text-align:center;color:#8b7d84">sprites.json 加载失败</p>');
    return;
  }

  buildItems();

  // intro
  petEl.classList.add('is-loading');
  petEl.style.opacity = '0';
  const first = sprites[0];
  currentId = first.id;
  for (const b of itemsEl.children) b.classList.toggle('is-active', b.dataset.id === first.id);
  spriteEl.onload = () => {
    petEl.classList.remove('is-loading');
    applyBlush(first);
    requestAnimationFrame(() => {
      petEl.style.transition = 'opacity .8s ease';
      petEl.style.opacity = '1';
      setTimeout(() => { petEl.style.transition = ''; }, 900);
    });
    setTimeout(() => { window.__READY__ = true; }, 120);
  };
  spriteEl.src = `assets/sprites/${first.file}`;

  bindEvents();
  requestAnimationFrame(frame);

  // lazily warm the rest
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 600));
  idle(() => {
    for (const s of sprites) {
      const im = new Image();
      im.src = `assets/sprites/${s.file}`;
    }
  });
}

window.__testEmote = (kind, ms = 60000) => showEmote(kind, ms);
window.__testKaomoji = (text, ms = 60000) => {
  emoteInnerEl.innerHTML = `<span class="kao">${text}</span>`;
  emoteEl.classList.remove('show', 'pop');
  void emoteEl.offsetWidth;
  emoteEl.classList.add('show', 'pop');
  placeEmote();
  clearTimeout(emoteTimer);
  emoteTimer = setTimeout(() => emoteEl.classList.remove('show'), ms);
};
window.__KAOMOJI = KAOMOJI;

boot();
