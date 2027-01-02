import * as THREE from 'three';

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// 1. CANONICAL 4-SLIDE DATA (Order locked by user)
// Removed for later: Compliance, Venture Launchpad, Marketing, Shanga Labs.
// Their stills, depth maps and mattes are archived in archive/future-slides/.
// ============================================================================
const SLIDES = [
  {
    id: 'school',
    num: '01 / 04',
    shortName: 'DeFi School',
    eyebrow: 'ON-CHAIN LEARNING · COHORT 01 (DEFI SCHOOL — 2026)',
    lines: ['DEFI', 'SCHOOL'],
    accentWord: 'SCHOOL',
    copy: 'Hands-on learning in DeFi, from wallets and smart contracts to liquidity and on-chain governance. Learn by building with a cohort across Africa.',
    cta: 'Apply now for 2027 courses',
    accent: '#E6C3F1',
    accentBright: '#F8ECFC',
    accentDeep: '#8D5F9C',
    isVideo: false,
    poster: './assets/school.webp',
    depth: './assets/school-depth.webp',
    aspect: 864 / 1080,
    tempoStyle: 'default',
  },
  {
    id: 'upskilling',
    num: '02 / 04',
    shortName: 'Upskilling',
    eyebrow: 'CAPABILITY BUILDING',
    lines: ['Institutional', 'Upskilling'],
    accentWord: 'Upskilling',
    copy: 'Build the capabilities to work with emerging technology.',
    cta: 'Start upskilling',
    accent: '#FAD09E',
    accentBright: '#FFF1DB',
    accentDeep: '#9E7342',
    isVideo: true,
    mediaDesktop: './assets/upskilling-desktop.mp4',
    mediaMobile: './assets/upskilling-mobile.mp4',
    poster: './assets/upskilling-poster.webp',
    depth: './assets/upskilling-depth.webp',
    aspect: 1280 / 720,
    tempoStyle: 'stairs',
    hasRing: true,
  },
  {
    id: 'engineering',
    num: '03 / 04',
    shortName: 'Engineering Services',
    eyebrow: 'PRODUCT ENGINEERING',
    lines: ['Engineering', 'Services'],
    accentWord: 'Services',
    copy: 'Build and ship technology with people who have done it before.',
    cta: 'Explore engineering',
    accent: '#AD9EFA',
    accentBright: '#E4DEFF',
    accentDeep: '#5C4BB0',
    isVideo: false,
    poster: './assets/engineering.webp',
    depth: './assets/engineering-depth.webp',
    aspect: 819 / 720,
    tempoStyle: 'code',
  },
  {
    id: 'community',
    num: '04 / 04',
    shortName: 'Community',
    eyebrow: 'BUILDER NETWORK',
    lines: ['Community'],
    accentWord: 'Community',
    copy: '5,000+ developers, founders, researchers and builders.',
    cta: 'Join the community',
    accent: '#FA9EEB',
    accentBright: '#FFE0FA',
    accentDeep: '#9E4391',
    isVideo: false,
    poster: './assets/community.webp',
    depth: './assets/community-depth.webp',
    aspect: 704 / 720,
    tempoStyle: 'default',
  },
];

// ============================================================================
// THEME + ASSET BASE
// Dark lives at the site root; the white theme lives at /white/ (or ?theme=white).
// Both share this script, styles.css and assets. BASE points back to the root
// from the /white/ subfolder.
// ============================================================================
const THEME = document.documentElement.dataset.theme === 'white' ? 'white' : 'dark';
const IS_WHITE = THEME === 'white';
// A/B diagnostics (DeFi School only): ?play=native plays the clip as a normal video instead of
// the default seek-driven playback; ?noclip=1 shows the DeFi poster still only; ?lite=1 hides
// particles, accent lights and rings and forces DPR 1; ?fps=1 shows a small stats overlay.
const QS = new URLSearchParams(window.location.search);
const PLAY_NATIVE = QS.get('play') === 'native';
const NO_CLIP = QS.get('noclip') === '1';
const LITE = QS.get('lite') === '1';
const SHOW_FPS = QS.get('fps') === '1';
// ?flat=1 (white theme): DeFi School, Upskilling (skill tree), Engineering and Community are pre-rendered (baked) flat videos played by plain
// HTML <video> above the canvas instead of the packed clip + WebGL composite. Other slides unchanged.
const FLAT = QS.get('flat') === '1';
const BASE = document.documentElement.dataset.base || './';
const assetUrl = (p) => BASE + String(p).replace(/^\.\//, '');

// Deeper accent variants used for TEXT on the white theme (fills keep the original accent).
const WHITE_INK = {
  school: '#7A4F8C',
  upskilling: '#8A6230',
  compliance: '#1E7F4B',
  engineering: '#5B47B8',
  venture: '#1F6F9E',
  marketing: '#86652A',
  shanga: '#6A3FD1',
  community: '#A83A98',
};
// Particle / light colour on white: deepened accent so it reads on #F7F7F5.
const WHITE_LIGHT = {
  school: '#9A63B0',
  upskilling: '#C4841C',
  compliance: '#1F9A57',
  engineering: '#6A52D6',
  venture: '#1F7FB8',
  marketing: '#B8862A',
  shanga: '#7040DC',
  community: '#C842B2',
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => window.innerWidth <= 860;

// ============================================================================
// 2. BUILD DOM SECTIONS + NAV DOTS
// ============================================================================
const container = document.getElementById('scroll-container');
const navDotsEl = document.getElementById('nav-dots');
const navLabelEl = document.getElementById('nav-active-label');
const scrollCueEl = document.getElementById('scroll-cue');

function buildTitleHTML(slide) {
  return slide.lines.map((line, lineIdx) => {
    const words = line.split(' ');
    const wordsHtml = words.map((word, wIdx) => {
      const isAccent = word.toLowerCase().replace(/[^a-z]/g, '') === slide.accentWord.toLowerCase();
      const charsHtml = [...word].map((ch) =>
        `<span class="title-char">${ch === ' ' ? '&nbsp;' : ch}</span>`
      ).join('');
      const trailingSpace = wIdx < words.length - 1 ? '<span class="title-char">&nbsp;</span>' : '';
      return `<span class="title-word${isAccent ? ' is-accent-word' : ''}">${charsHtml}${trailingSpace}</span>`;
    }).join('');

    const caret = (slide.tempoStyle === 'code' && lineIdx === slide.lines.length - 1)
      ? '<span class="code-caret" aria-hidden="true"></span>'
      : '';
    return `<span class="title-line" data-line="${lineIdx}">${wordsHtml}${caret}</span>`;
  }).join('');
}

// Theme-aware media: white theme uses white-background character stills in assets/white/.
SLIDES.forEach((slide) => {
  slide.depth = assetUrl(slide.depth);
  slide.darkPoster = assetUrl(slide.poster);
  slide.poster = IS_WHITE ? BASE + 'assets/white/' + slide.id + '.webp' : slide.darkPoster;
  if (slide.mediaDesktop) slide.mediaDesktop = assetUrl(slide.mediaDesktop);
  if (slide.mediaMobile) slide.mediaMobile = assetUrl(slide.mediaMobile);
});

// Clip slots: media/clips/<theme>_<section>.mp4 (+ optional <theme>_<section>-mobile.mp4).
// media/clips/manifest.json lists the clip files that exist, so missing clips never
// trigger 404 requests; sections without a clip use their living still (or, for
// Upskilling, its built-in idle loop).
let CLIP_MANIFEST = [];
let CLIP_PACKED = [];
async function loadClipManifest() {
  try {
    const res = await fetch(BASE + 'media/clips/manifest.json?v=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    CLIP_MANIFEST = Array.isArray(data) ? data : (Array.isArray(data.clips) ? data.clips : []);
    CLIP_PACKED = (!Array.isArray(data) && Array.isArray(data.packedAlpha)) ? data.packedAlpha : [];
  } catch {
    CLIP_MANIFEST = [];
  }
}
function clipFor(slide) {
  const desk = THEME + '_' + slide.id + '.mp4';
  const mob = THEME + '_' + slide.id + '-mobile.mp4';
  // DeFi School clips were re-encoded smaller; the tag busts cached copies of the old files.
  const tag = slide.id === 'school' ? '?v=defiopt1' : '';
  if (IS_WHITE && FLAT && (slide.id === 'engineering' || slide.id === 'community')) return null;
  // Flat mode: Upskilling is the baked skill-tree video, so its old staircase clip is not loaded.
  if (IS_WHITE && FLAT && slide.id === 'upskilling') return null;
  if (IS_WHITE && slide.id === 'school') {
    // Isolation test: no clip at all, so the poster still is shown.
    if (NO_CLIP || FLAT) return null;
    // Native playback uses normal-GOP encodes (the seek-mode files are all-intra).
    if (PLAY_NATIVE) {
      return BASE + 'media/clips/' + (isMobile() ? 'white_school-native-mobile.mp4' : 'white_school-native.mp4') + '?v=ab1';
    }
  }
  if (isMobile() && CLIP_MANIFEST.includes(mob)) return BASE + 'media/clips/' + mob + tag;
  if (CLIP_MANIFEST.includes(desk)) return BASE + 'media/clips/' + desk + tag;
  return null;
}

const sectionEls = [];
const dotEls = [];

SLIDES.forEach((slide, idx) => {
  const sec = document.createElement('section');
  sec.className = `slide slide--${slide.tempoStyle}`;
  sec.id = `slide-${slide.id}`;
  sec.dataset.index = String(idx);
  sec.style.setProperty('--accent', slide.accent);
  sec.style.setProperty('--accent-ink', IS_WHITE ? (WHITE_INK[slide.id] || slide.accentDeep) : slide.accent);
  sec.dataset.slideId = slide.id;

  const extraBadge =
    slide.tempoStyle === 'compliance'
      ? '<span class="compliance-tick" aria-hidden="true">✓</span>'
      : slide.tempoStyle === 'venture'
        ? '<span class="venture-countdown" aria-hidden="true"><span class="countdown-digit">3</span><span class="countdown-digit">2</span><span class="countdown-digit">1</span></span>'
        : '';

  sec.innerHTML = `
    <div class="slide-inner">
      <div class="slide-content">
        <div class="slide-number-row">
          <span class="slide-number">${slide.num}</span>
          ${extraBadge}
        </div>
        <div class="slide-eyebrow">${slide.eyebrow}</div>
        <h2 class="slide-title">${buildTitleHTML(slide)}</h2>
        <p class="slide-copy">${slide.copy}</p>
        <div class="slide-cta-wrap">
          <a href="#slide-${slide.id}" class="slide-cta" data-slide="${slide.id}">
            <span>${slide.cta}</span>
            <span class="slide-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div class="fallback-visual">
        <img src="${slide.poster}" alt="${slide.shortName} character artwork" loading="${idx === 0 ? 'eager' : 'lazy'}" />
      </div>
    </div>
  `;
  container.appendChild(sec);
  sectionEls.push(sec);

  const dot = document.createElement('button');
  dot.className = 'nav-dot' + (idx === 0 ? ' is-active' : '');
  dot.type = 'button';
  dot.title = `${slide.num} — ${slide.shortName}`;
  dot.setAttribute('aria-label', `Jump to ${slide.shortName}`);
  dot.style.setProperty('--dot-accent', IS_WHITE ? (WHITE_LIGHT[slide.id] || slide.accent) : slide.accent);
  dot.addEventListener('click', () => {
    sec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
  });
  navDotsEl.appendChild(dot);
  dotEls.push(dot);
});

// ============================================================================
// 3. COLOR INTERPOLATION + 3D Y-AXIS GENTLE METALLIC LOGO SPIN
// ============================================================================
function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lerpRgb(a, b, t) {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return [r, g, bl];
}
function rgbStr(rgb, alpha = 1) {
  return alpha < 1 ? `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})` : `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

const SLIDE_RGB = SLIDES.map((s) => ({
  base: hexToRgb(s.accent),
  bright: hexToRgb(s.accentBright),
  deep: hexToRgb(s.accentDeep),
  three: new THREE.Color(IS_WHITE ? (WHITE_LIGHT[s.id] || s.accentDeep) : s.accent),
}));

const rootStyle = document.documentElement.style;
const logoCoinEl = document.getElementById('logo-coin');

function updateLogoTint(progress) {
  const clamped = Math.max(0, Math.min(SLIDES.length - 1, progress));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(SLIDES.length - 1, i0 + 1);
  const frac = clamped - i0;

  const base = lerpRgb(SLIDE_RGB[i0].base, SLIDE_RGB[i1].base, frac);
  const bright = lerpRgb(SLIDE_RGB[i0].bright, SLIDE_RGB[i1].bright, frac);
  const deep = lerpRgb(SLIDE_RGB[i0].deep, SLIDE_RGB[i1].deep, frac);

  if (IS_WHITE) {
    // Darker metallic coin with accent tint so it stays readable on white.
    const ink = lerpRgb(SLIDE_RGB[i0].deep, SLIDE_RGB[i1].deep, frac);
    const mid = lerpRgb(ink, base, 0.45);
    rootStyle.setProperty('--logo-accent', rgbStr(mid));
    rootStyle.setProperty('--logo-accent-bright', rgbStr(lerpRgb(base, [255, 255, 255], 0.35)));
    rootStyle.setProperty('--logo-accent-deep', rgbStr(lerpRgb(ink, [20, 20, 24], 0.35)));
    rootStyle.setProperty('--logo-glow', rgbStr(base, 0.35));
  } else {
    rootStyle.setProperty('--logo-accent', rgbStr(base));
    rootStyle.setProperty('--logo-accent-bright', rgbStr(bright));
    rootStyle.setProperty('--logo-accent-deep', rgbStr(deep));
    rootStyle.setProperty('--logo-glow', rgbStr(base, 0.45));
  }
}

// Continuous accumulated Y-axis rotation (no snap at 360°)
// Idle: 1 revolution every 14 seconds (25.714 deg/sec)
// Handoff & Load: 1 full 360° turn over 2.5s with sine.inOut easing
const logoState = {
  idleAngle: 0,
  spinOffset: 0,
  spinTarget: 0,
};

let activeSpinTween = null;
function triggerGentleLogoSpin(duration = 2.5) {
  if (prefersReducedMotion) return;
  logoState.spinTarget += 360;
  if (activeSpinTween) activeSpinTween.kill();
  activeSpinTween = gsap.to(logoState, {
    spinOffset: logoState.spinTarget,
    duration,
    ease: 'sine.inOut',
    overwrite: true,
  });
}

// Gentle full 360° Y-axis spin on load
if (!prefersReducedMotion) {
  setTimeout(() => triggerGentleLogoSpin(2.6), 180);
}

// ============================================================================
// 4. TEMPO-SYNCED GSAP TEXT ANIMATIONS (SCRUBBED TO SCROLL, REVERSES ON UP)
// ============================================================================
function setupTextAnimations() {
  if (prefersReducedMotion) {
    // Simple clean fade-in only
    sectionEls.forEach((sec) => {
      const content = sec.querySelector('.slide-content');
      gsap.fromTo(
        content,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          scrollTrigger: {
            trigger: sec,
            start: 'top 78%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );
    });
    return;
  }

  sectionEls.forEach((sec, idx) => {
    const slide = SLIDES[idx];
    const numEl = sec.querySelector('.slide-number');
    const eyebrowEl = sec.querySelector('.slide-eyebrow');
    const lines = sec.querySelectorAll('.title-line');
    const chars = sec.querySelectorAll('.title-char');
    const copyEl = sec.querySelector('.slide-copy');
    const ctaWrap = sec.querySelector('.slide-cta-wrap');

    // Slide 0 (Upskilling) plays immediately on load so above-the-fold is crisp & alive,
    // while slides 1..7 scrub smoothly in sync with scroll (reversing on scroll up)
    // starting right as the character's 360° spin-in lands.
    const tl = idx === 0
      ? gsap.timeline({ delay: 0.15 })
      : gsap.timeline({
          scrollTrigger: {
            trigger: sec,
            start: 'top 74%',
            end: 'center 52%',
            scrub: 0.55,
          },
        });

    // Beat 1: Number
    tl.fromTo(
      numEl,
      { opacity: 0, y: 14, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.18, ease: 'power2.out' },
      0
    );

    // Scene-specific beat before/with eyebrow
    if (slide.tempoStyle === 'compliance') {
      const tick = sec.querySelector('.compliance-tick');
      tl.fromTo(
        tick,
        { opacity: 0, scale: 0.35, rotate: -35 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.22, ease: 'back.out(2.2)' },
        0.08
      );
    }

    if (slide.tempoStyle === 'venture') {
      const digits = sec.querySelectorAll('.countdown-digit');
      digits.forEach((d, di) => {
        tl.fromTo(
          d,
          { opacity: 0, y: 10, scale: 0.7 },
          { opacity: 1, y: 0, scale: 1.12, duration: 0.11, ease: 'power2.out' },
          0.06 + di * 0.1
        );
      });
    }

    // Beat 2: Eyebrow
    const eyebrowAt = slide.tempoStyle === 'venture' ? 0.32 : 0.12;
    tl.fromTo(
      eyebrowEl,
      { opacity: 0, y: 14, letterSpacing: '0.24em' },
      { opacity: 1, y: 0, letterSpacing: '0.16em', duration: 0.2, ease: 'power2.out' },
      eyebrowAt
    );

    // Beat 3: Title — scene-specific signature tempo
    const titleAt = slide.tempoStyle === 'venture' ? 0.40 : 0.22;

    if (slide.tempoStyle === 'stairs') {
      // Upskilling: lines rise one step at a time like stairs + char typewriter crispness
      lines.forEach((lineEl, li) => {
        const lineChars = lineEl.querySelectorAll('.title-char');
        tl.fromTo(
          lineEl,
          { opacity: 0, y: 34 + li * 16, x: -14 - li * 8 },
          { opacity: 1, y: 0, x: 0, duration: 0.34, ease: 'power3.out' },
          titleAt + li * 0.18
        );
        tl.fromTo(
          lineChars,
          { opacity: 0, filter: 'blur(5px)' },
          { opacity: 1, filter: 'blur(0px)', duration: 0.22, stagger: 0.018, ease: 'power2.out' },
          titleAt + li * 0.18
        );
      });
    } else if (slide.tempoStyle === 'code') {
      // Engineering: types in character-by-character like code with blinking caret
      const caret = sec.querySelector('.code-caret');
      tl.fromTo(
        chars,
        { opacity: 0, y: 6, filter: 'blur(2px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.06, stagger: 0.022, ease: 'none' },
        titleAt
      );
      if (caret) {
        tl.fromTo(caret, { opacity: 0 }, { opacity: 1, duration: 0.1 }, titleAt);
      }
    } else if (slide.tempoStyle === 'venture') {
      // Venture: launches upward after "3 2 1" with exhaust thrust
      tl.fromTo(
        lines,
        { opacity: 0, y: 54, skewY: 4, filter: 'blur(8px)' },
        { opacity: 1, y: 0, skewY: 0, filter: 'blur(0px)', duration: 0.36, stagger: 0.1, ease: 'power3.out' },
        titleAt
      );
      tl.fromTo(
        chars,
        { opacity: 0 },
        { opacity: 1, duration: 0.16, stagger: 0.015, ease: 'power2.out' },
        titleAt
      );
    } else {
      // Default editorial beat: blur/skew-to-sharp staggered typewriter feel
      tl.fromTo(
        chars,
        { opacity: 0, y: 20, skewY: 6, filter: 'blur(6px)' },
        { opacity: 1, y: 0, skewY: 0, filter: 'blur(0px)', duration: 0.24, stagger: 0.017, ease: 'power2.out' },
        titleAt
      );
    }

    // Beat 4: Copy line
    const copyAt = slide.tempoStyle === 'venture' ? 0.68 : 0.56;
    tl.fromTo(
      copyEl,
      { opacity: 0, y: 18, filter: 'blur(3px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.26, ease: 'power2.out' },
      copyAt
    );

    // Beat 5: CTA pill popping in last
    const ctaAt = copyAt + 0.16;
    tl.fromTo(
      ctaWrap,
      { opacity: 0, y: 16, scale: 0.88 },
      { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'back.out(1.7)' },
      ctaAt
    );
  });
}

// ============================================================================
// 5. THREE.JS CONTINUOUS SCROLL STAGE
// ============================================================================
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

const scrollState = {
  progress: 0,       // continuous [0 .. SLIDES.length - 1]
  activeIndex: 0,
};

// Track overall scroll progress cleanly via ScrollTrigger
ScrollTrigger.create({
  trigger: container,
  start: 'top top',
  end: 'bottom bottom',
  scrub: true,
  onUpdate: (self) => {
    const p = self.progress * (SLIDES.length - 1);
    scrollState.progress = p;
    updateLogoTint(p);

    const nearest = Math.round(p);
    if (nearest !== scrollState.activeIndex) {
      scrollState.activeIndex = nearest;
      navLabelEl.textContent = `${SLIDES[nearest].num} · ${SLIDES[nearest].shortName}`;
      dotEls.forEach((d, di) => d.classList.toggle('is-active', di === nearest));
      // Trigger gentle 360° Y-axis logo spin on section handoff
      triggerGentleLogoSpin(2.5);
    }

    if (scrollCueEl) {
      scrollCueEl.classList.toggle('is-hidden', p > 0.18);
    }
  },
});

// Initialize tint at slide 0
updateLogoTint(0);
setupTextAnimations();

// If reduced motion or no WebGL, activate clean still crossfade mode + still run gentle logo if allowed
if (prefersReducedMotion || !hasWebGL()) {
  document.body.classList.add(prefersReducedMotion ? 'reduced-motion' : 'no-webgl');
} else {
  loadClipManifest().then(() => initThreeStage());
}

function initThreeStage() {
  const canvas = document.getElementById('webgl-canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile(),
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    document.body.classList.add('no-webgl');
    return;
  }

  // Phones render at DPR 1.0 (was capped at 1.5); desktop stays capped at 1.5.
  const maxDpr = isMobile() ? 1.0 : 1.5;
  let currentDpr = LITE ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(currentDpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(IS_WHITE ? 0xf7f7f5 : 0x050507, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(IS_WHITE ? 0xf7f7f5 : 0x050507, IS_WHITE ? 0.026 : 0.032);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 160);

  // Camera rail: 8 character sets along -Z
  const STEP_Z = 15;

  // Soft radial glow texture (no expensive bloom pass needed!)
  function makeRadialTexture(innerAlpha = 0.85) {
    const size = 128;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, `rgba(255,255,255,${innerAlpha})`);
    g.addColorStop(0.35, 'rgba(255,255,255,0.34)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.06)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  const glowTex = makeRadialTexture(0.9);
  const dotTex = makeRadialTexture(1.0);

  // Living-still + VideoTexture custom ShaderMaterial
  // Features: depth-map parallax from mouse/tilt, gentle breathing motion, soft edge vignette
  const charVertexShader = `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uPhase;
    void main() {
      vUv = uv;
      vec3 pos = position;
      // Characters stay rigid: no breathing deformation.
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const charFragmentShader = `
    uniform sampler2D uMap;
    uniform sampler2D uDepth;
    uniform sampler2D uMask;
    uniform float uUseMask;
    uniform float uPackedAlpha;
    uniform vec2 uTexel;
    uniform vec2 uMouse;
    uniform float uTime;
    uniform float uPhase;
    uniform float uOpacity;
    uniform float uParallax;
    uniform vec3 uAccent;
    uniform float uWhite;
    varying vec2 vUv;

    float linearToSrgb(float c) {
      return c <= 0.0031308 ? c * 12.92 : 1.055 * pow(max(c, 0.0), 1.0 / 2.4) - 0.055;
    }

    // Packed clips store colour on the left half and a per-frame matte on the right half.
    vec2 colorUv(vec2 uv) {
      if (uPackedAlpha > 0.5) return vec2(uv.x * 0.5, uv.y);
      return uv;
    }

    float alphaAt(vec2 uv) {
      if (uPackedAlpha > 0.5) {
        float a = texture2D(uMap, vec2(0.5 + uv.x * 0.5, uv.y)).r;
        return linearToSrgb(a);
      }
      if (uUseMask > 0.5) return texture2D(uMask, uv).r;
      return texture2D(uMap, uv).a;
    }

    void main() {
      // Flat, very subtle pointer parallax only (no depth-dependent warp, no drift).
      vec2 offset = uMouse * uParallax * 0.25;
      vec2 uv = clamp(vUv + offset, vec2(0.002), vec2(0.998));

      vec4 tex = texture2D(uMap, colorUv(uv));
      // Cut-out alpha from the still's own alpha channel, or from the matching
      // still's alpha matte when a video clip is playing on this plane.
      float a = alphaAt(uv);

      // Faint accent rim just outside the silhouette
      vec2 r = uTexel * 5.0;
      float around = 0.0;
      around += alphaAt(uv + vec2(r.x, 0.0));
      around += alphaAt(uv - vec2(r.x, 0.0));
      around += alphaAt(uv + vec2(0.0, r.y));
      around += alphaAt(uv - vec2(0.0, r.y));
      around += alphaAt(uv + r * 0.7071);
      around += alphaAt(uv - r * 0.7071);
      around += alphaAt(uv + vec2(r.x, -r.y) * 0.7071);
      around += alphaAt(uv + vec2(-r.x, r.y) * 0.7071);
      around /= 8.0;
      float rimOuter = max(around - a, 0.0);
      // soft safety fade only at the extreme plane border (assets have margin there)
      float border = smoothstep(0.0, 0.012, vUv.x) * smoothstep(1.0, 0.988, vUv.x)
                   * smoothstep(0.0, 0.012, vUv.y) * smoothstep(1.0, 0.988, vUv.y);

      float rimIn = a * (1.0 - around) * 0.10;
      vec3 col = tex.rgb + uAccent * rimIn;
      float rimA = rimOuter * (uWhite > 0.5 ? 0.30 : 0.42);
      float alpha = max(a, rimA);
      col = mix(uAccent, col, a / max(alpha, 0.0001));
      alpha *= uOpacity * border;
      if (alpha < 0.004) discard;
      gl_FragColor = vec4(col, alpha);
      #include <colorspace_fragment>
    }
  `;

  const loader = new THREE.TextureLoader();
  const stageGroups = [];
  const sectionVideos = []; // { idx, video, ready }
  const LIGHT_BLEND = IS_WHITE ? THREE.NormalBlending : THREE.AdditiveBlending;
  const lightColor = (slide) => new THREE.Color(IS_WHITE ? (WHITE_LIGHT[slide.id] || slide.accentDeep) : slide.accent);
  let upskillingRing = null;
  let upskillingInnerRing = null;
  let ventureExhaust = null;
  let exhaustPositions = null;
  let exhaustSeeds = null;

  function getCharOffsetX(idx = -1) {
    if (SLIDES[idx] && SLIDES[idx].id === 'upskilling') return isMobile() ? -0.35 : 1.35;
    // DeFi School on mobile: nudge left so the whole tablet and both hands stay in frame.
    if (SLIDES[idx] && SLIDES[idx].id === 'school' && isMobile()) return -0.22;
    return isMobile() ? 0.0 : 2.25;
  }
  function getCharOffsetY() {
    return isMobile() ? -1.45 : -0.08;
  }
  function getCharHeight() {
    return isMobile() ? 4.35 : 5.7;
  }

  SLIDES.forEach((slide, idx) => {
    const group = new THREE.Group();
    group.position.set(getCharOffsetX(idx), getCharOffsetY(), -idx * STEP_Z);

    const posterTex = loader.load(slide.poster);
    // Video textures are uploaded from <video> without an sRGB decode, so the shader's
    // output conversion lightens them. Show the white stills the same way, otherwise the
    // still looks darker than the clip and the swap flashes.
    posterTex.colorSpace = IS_WHITE ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace;
    const depthTex = loader.load(slide.depth);
    const maskTex = loader.load(BASE + 'assets/alpha/' + slide.id + '.png');
    maskTex.minFilter = THREE.LinearFilter;

    let mainTex = posterTex;

    // Clip slot: media/clips/<theme>_<section>.mp4 plays as a VideoTexture when listed in
    // the manifest; otherwise Upskilling keeps its built-in idle loop (white-background
    // version on the white theme) and every other section uses its living still.
    const clipSrc = clipFor(slide);
    let videoSrc = clipSrc;
    if (!videoSrc && slide.isVideo) {
      videoSrc = IS_WHITE
        ? BASE + (isMobile() ? 'assets/white/upskilling-mobile.mp4' : 'assets/white/upskilling-desktop.mp4')
        : (isMobile() ? slide.mediaMobile : slide.mediaDesktop);
    }
    const videoEntry = { idx, video: null, ready: false };
    sectionVideos.push(videoEntry);
    if (videoSrc) {
      const video = document.createElement('video');
      // Lazy loading: no src yet. Only the current slide's clip and the next slide's clip
      // get a src (see updateClipLoading); the poster still shows until the clip decodes.
      video.muted = true;
      video.loop = false;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');
      video.preload = 'none';
      video.crossOrigin = 'anonymous';
      videoEntry.video = video;
      videoEntry.src = videoSrc;
      if (SHOW_FPS && slide.id === 'school' && 'requestVideoFrameCallback' in HTMLVideoElement.prototype) {
        const countFrame = () => { presentedFrames++; video.requestVideoFrameCallback(countFrame); };
        video.requestVideoFrameCallback(countFrame);
      }
      videoEntry.loaded = false;

      const vTex = new THREE.VideoTexture(video);
      vTex.colorSpace = THREE.SRGBColorSpace;
      vTex.minFilter = THREE.LinearFilter;
      vTex.magFilter = THREE.LinearFilter;

      videoEntry.poster = posterTex;
      videoEntry.packed = false;
      const swapWhenDecoded = () => {
        if (videoEntry.ready || videoEntry.failed) return;
        // Keep the still until the first video frame is actually decoded.
        if (video.readyState < 2 || video.videoWidth === 0) return;
        // Video frames carry no alpha: reuse this section's still alpha matte as the mask.
        // Packed clips carry a per-frame matte on the right half, so the cut-out follows motion.
        const named = CLIP_PACKED.some((name) => videoSrc.endsWith('/' + name) || videoSrc.endsWith(name));
        // A packed frame is about twice as wide as the still. If the manifest flag is missing
        // (stale manifest) still treat a double-wide frame as packed, and never show it raw.
        const aspect = video.videoWidth / Math.max(1, video.videoHeight);
        const doubled = aspect > slide.aspect * 1.6 && aspect < slide.aspect * 2.4;
        const packed = named || doubled;
        if (named && !doubled && video.videoWidth > 0) {
          // Flag says packed but the frame is not double-wide: keep the still.
          videoEntry.ready = false;
          videoEntry.failed = true;
          return;
        }
        videoEntry.packed = packed;
        mat.uniforms.uPackedAlpha.value = packed ? 1 : 0;
        mat.uniforms.uUseMask.value = packed ? 0 : 1;
        mat.uniforms.uMap.value = vTex;
        videoEntry.ready = true;
        video.pause();
        try { if (video.currentTime !== 0) video.currentTime = 0; } catch (e) {}
        videoEntry.smooth = null;
      };
      // Do not swap on loadeddata alone: under a slow network that event can fire
      // before a frame is actually decoded, which would replace the still with a blank frame.
      const presentAndSwap = () => {
        if (videoEntry.ready || videoEntry.failed) return;
        video.pause();
        swapWhenDecoded();
      };
      if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
        const onFrame = () => {
          presentAndSwap();
          if (!videoEntry.ready && !videoEntry.failed) video.requestVideoFrameCallback(onFrame);
        };
        video.requestVideoFrameCallback(onFrame);
      } else {
        video.addEventListener('loadeddata', () => {
          video.play().then(() => requestAnimationFrame(() => presentAndSwap())).catch(() => {});
        }, { once: true });
      }
      // The clip is driven by seeks and stays paused, so it may never play and
      // requestVideoFrameCallback may never fire. Once the first frame is decoded
      // (readyState >= HAVE_CURRENT_DATA and a non-zero videoWidth) the swap is safe.
      const decodedSwap = () => {
        if (videoEntry.ready || videoEntry.failed) return;
        if (video.readyState >= 2 && video.videoWidth > 0) presentAndSwap();
      };
      video.addEventListener('loadeddata', decodedSwap);
      video.addEventListener('canplay', decodedSwap);
      video.addEventListener('seeked', decodedSwap);
      const pollDecoded = setInterval(() => {
        decodedSwap();
        if (videoEntry.ready || videoEntry.failed) clearInterval(pollDecoded);
      }, 200);
      video.addEventListener('ended', () => { videoEntry.atEnd = true; });
      video.pause();
    }

    const planeH = getCharHeight();
    let planeW = Math.min(planeH * slide.aspect, isMobile() ? 5.6 : 7.8);
    let thisPlaneH = planeH;
    if (slide.id === 'school' && isMobile()) {
      // Slightly smaller so the tablet's right edge is not cropped by the viewport.
      planeW *= 0.9;
      thisPlaneH *= 0.9;
    }

    const mat = new THREE.ShaderMaterial({
      vertexShader: charVertexShader,
      fragmentShader: charFragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uMap: { value: mainTex },
        uDepth: { value: depthTex },
        uMask: { value: maskTex },
        uUseMask: { value: 0 },
        uPackedAlpha: { value: 0 },
        uTexel: { value: new THREE.Vector2(1 / 1024, 1 / 720) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uTime: { value: 0 },
        uPhase: { value: idx * 1.37 },
        uOpacity: { value: idx === 0 ? 1 : 0 },
        uParallax: { value: slide.isVideo ? 0.014 : 0.028 },
        uAccent: { value: new THREE.Color(slide.accent) },
        uWhite: { value: IS_WHITE ? 1 : 0 },
      },
    });

    const charMesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW, thisPlaneH, 16, 16), mat);
    group.add(charMesh);

    // Very soft contact / ground shadow under the figure so the cut-out sits in the scene.
    const shadowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      color: IS_WHITE ? 0x3a3a42 : 0x000000,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW * 0.62, thisPlaneH * 0.10), shadowMat);
    shadowMesh.position.set(0, -thisPlaneH * 0.49, -0.05);
    group.add(shadowMesh);

    // Soft accent glow plane behind the character
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      color: lightColor(slide),
      transparent: true,
      opacity: idx === 0 ? (IS_WHITE ? 0.22 : 0.34) : 0,
      blending: LIGHT_BLEND,
      depthWrite: false,
    });
    const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW * 1.55, thisPlaneH * 1.45), glowMat);
    glowMesh.position.set(0.15, 0.05, -0.8);
    group.add(glowMesh);

    // Upskilling spinning particle ring (60–120 mobile, 160 desktop)
    if (slide.hasRing) {
      const ringCount = isMobile() ? 90 : 160;
      const rPos = new Float32Array(ringCount * 3);
      for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const rad = 2.65 + (Math.random() - 0.5) * 0.32;
        rPos[i * 3] = Math.cos(a) * rad;
        rPos[i * 3 + 1] = (Math.random() - 0.5) * 0.28;
        rPos[i * 3 + 2] = Math.sin(a) * rad * 0.62;
      }
      const rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
      const rMat = new THREE.PointsMaterial({
        size: isMobile() ? 0.11 : 0.13,
        map: dotTex,
        color: lightColor(slide),
        transparent: true,
        opacity: 0.78,
        blending: LIGHT_BLEND,
        depthWrite: false,
      });
      upskillingRing = new THREE.Points(rGeo, rMat);
      upskillingRing.rotation.x = 0.42;
      upskillingRing.rotation.z = -0.18;
      upskillingRing.position.set(0.15, -0.35, -0.15);
      group.add(upskillingRing);
      // Inner concentric dashed ring, turning the opposite way (clockwise)
      upskillingInnerRing = makeDashedRing(1.95, slide, 0.55, 0.22, 0.16, 0.62);
      upskillingInnerRing.rotation.x = 0.42;
      upskillingInnerRing.rotation.z = -0.18;
      upskillingInnerRing.position.copy(upskillingRing.position);
      group.add(upskillingInnerRing);
    }

    // Venture Launchpad blue (#5AB4E5) exhaust particle plume
    if (slide.hasExhaust) {
      const exCount = isMobile() ? 110 : 280;
      exhaustPositions = new Float32Array(exCount * 3);
      exhaustSeeds = new Float32Array(exCount * 3);
      for (let i = 0; i < exCount; i++) {
        exhaustSeeds[i * 3] = Math.random();                  // lifecycle phase [0..1]
        exhaustSeeds[i * 3 + 1] = (Math.random() - 0.5) * 1.4; // spread X
        exhaustSeeds[i * 3 + 2] = 0.7 + Math.random() * 0.9;   // speed
      }
      const exGeo = new THREE.BufferGeometry();
      exGeo.setAttribute('position', new THREE.BufferAttribute(exhaustPositions, 3));
      const exMat = new THREE.PointsMaterial({
        size: isMobile() ? 0.16 : 0.21,
        map: dotTex,
        color: new THREE.Color(IS_WHITE ? '#2E86BC' : '#5AB4E5'),
        transparent: true,
        opacity: 0.0,
        blending: LIGHT_BLEND,
        depthWrite: false,
      });
      ventureExhaust = new THREE.Points(exGeo, exMat);
      // Positioned near the rocket nozzle on right side of venture plane
      ventureExhaust.position.set(planeW * 0.17, -planeH * 0.34, 0.22);
      group.add(ventureExhaust);
    }

    scene.add(group);
    stageGroups.push({ group, charMesh, mat, glowMesh, glowMat, shadowMat, slide });
  });



  // ==========================================================================
  // Per-section animated accent lights (lightweight, accent-coloured)
  // School — drifting dots + tablet glow pulse; Compliance — scan-line sweep +
  // seal pulse; Engineering — scrolling code-line glints; Venture — exhaust
  // (above) + launch light flicker; Marketing — gold ribbon arcs + bursts;
  // Shanga — violet robot-light pulses/sparks; Upskilling — ring (above) +
  // staircase light twinkles; Community — pink connecting lines between nodes.
  // ==========================================================================
  const sectionLights = [];
  const LIGHT_N = (mobile, desktop) => (isMobile() ? mobile : desktop);

  function makePoints(positions, slide, size, opacity) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const m = new THREE.PointsMaterial({
      size, map: dotTex, color: lightColor(slide), transparent: true, opacity,
      blending: LIGHT_BLEND, depthWrite: false,
    });
    return new THREE.Points(g, m);
  }
  function makeGlow(slide, w, h, opacity) {
    const m = new THREE.MeshBasicMaterial({
      map: glowTex, color: lightColor(slide), transparent: true, opacity,
      blending: LIGHT_BLEND, depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    return mesh;
  }
  function makeLine(pts, slide, opacity) {
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const m = new THREE.LineBasicMaterial({
      color: lightColor(slide), transparent: true, opacity, blending: LIGHT_BLEND, depthWrite: false,
    });
    return new THREE.Line(g, m);
  }

  // Dashed ring used for counter-rotating concentric rings. Dashes make the slow
  // rotation readable; a plain circle would look static.
  function makeDashedRing(radius, slide, opacity, dash, gap, squashY = 1) {
    const seg = isMobile() ? 56 : 96;
    const pts = [];
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius * squashY, 0));
    }
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const m = new THREE.LineDashedMaterial({
      color: lightColor(slide), transparent: true, opacity, blending: LIGHT_BLEND, depthWrite: false,
      dashSize: dash, gapSize: gap,
    });
    const line = new THREE.Line(g, m);
    line.computeLineDistances();
    return line;
  }

  function createSectionLights(slide, group, planeW, planeH) {
    const L = { id: slide.id, items: [], update: null };
    const add = (o) => { group.add(o); L.items.push(o); return o; };
    const W = planeW, H = planeH;

    if (slide.id === 'school') {
      const n = LIGHT_N(60, 110);
      const pos = new Float32Array(n * 3);
      const seed = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = (Math.random() - 0.5) * W * 1.25;
        pos[i * 3 + 1] = (Math.random() - 0.5) * H * 1.05;
        pos[i * 3 + 2] = -0.3 + Math.random() * 0.6;
        seed[i * 2] = 0.12 + Math.random() * 0.25;
        seed[i * 2 + 1] = Math.random() * Math.PI * 2;
      }
      const pts = add(makePoints(pos, slide, isMobile() ? 0.09 : 0.1, 0.85));
      const tablet = add(makeGlow(slide, W * 0.62, H * 0.34, 0.3));
      tablet.position.set(-W * 0.02, -H * 0.2, 0.15);
      L.update = (t, dt) => {
        const arr = pts.geometry.attributes.position.array;
        for (let i = 0; i < n; i++) {
          arr[i * 3 + 1] += seed[i * 2] * dt;
          arr[i * 3] += Math.sin(t * 0.6 + seed[i * 2 + 1]) * dt * 0.08;
          if (arr[i * 3 + 1] > H * 0.55) arr[i * 3 + 1] = -H * 0.55;
        }
        pts.geometry.attributes.position.needsUpdate = true;
        tablet.material.opacity = 0.22 + 0.2 * (0.5 + 0.5 * Math.sin(t * 1.6));
      };
    } else if (slide.id === 'compliance') {
      const scan = add(makeGlow(slide, W * 0.95, H * 0.07, 0.55));
      scan.position.z = 0.2;
      const seal = add(makeGlow(slide, W * 0.34, W * 0.34, 0.35));
      seal.position.set(W * 0.2, H * 0.2, 0.18);
      // Verification seal: outer ring slowly anti-clockwise, inner ring clockwise
      const sealOuter = add(makeDashedRing(W * 0.2, slide, 0.6, W * 0.05, W * 0.03));
      const sealInner = add(makeDashedRing(W * 0.145, slide, 0.5, W * 0.025, W * 0.035));
      [sealOuter, sealInner].forEach((rg) => rg.position.copy(seal.position));
      const n = LIGHT_N(40, 80);
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = (Math.random() - 0.5) * W * 0.9;
        pos[i * 3 + 1] = (Math.random() - 0.5) * H;
        pos[i * 3 + 2] = 0.22;
      }
      const pts = add(makePoints(pos, slide, 0.07, 0.0));
      L.update = (t) => {
        const cyc = (t * 0.22) % 1;
        scan.position.y = H * 0.5 - cyc * H;
        scan.material.opacity = 0.55 * Math.sin(cyc * Math.PI);
        seal.material.opacity = 0.18 + 0.32 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.2), 2);
        const s = 1 + 0.08 * Math.sin(t * 2.2);
        seal.scale.setScalar(s);
        sealOuter.rotation.z = t * 0.12;
        sealInner.rotation.z = -t * 0.2;
        sealOuter.material.opacity = 0.4 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.1));
        // faint scan sparkles following the line
        const arr = pts.geometry.attributes.position.array;
        for (let i = 0; i < n; i++) arr[i * 3 + 1] = scan.position.y + (Math.random() - 0.5) * 0.05;
        pts.geometry.attributes.position.needsUpdate = true;
        pts.material.opacity = 0.7 * Math.sin(cyc * Math.PI);
      };
    } else if (slide.id === 'engineering') {
      const rows = isMobile() ? 7 : 10;
      const lines = [];
      for (let r = 0; r < rows; r++) {
        const len = W * (0.12 + Math.random() * 0.22);
        const ln = add(makeGlow(slide, len, H * 0.012 + 0.02, 0.6));
        ln.position.set(0, 0, 0.2);
        lines.push({ ln, len, y: H * 0.42 - r * (H * 0.84 / rows), speed: 0.12 + Math.random() * 0.18, off: Math.random(), x0: -W * 0.55 + Math.random() * W * 0.2 });
      }
      const caret = add(makeGlow(slide, 0.12, 0.26, 0.8));
      caret.position.z = 0.22;
      L.update = (t) => {
        lines.forEach((o, r) => {
          const u = (t * o.speed + o.off) % 1;
          o.ln.position.x = o.x0 + u * (W * 1.1);
          o.ln.position.y = o.y;
          o.ln.material.opacity = 0.65 * Math.sin(u * Math.PI);
          if (r === 3) {
            caret.position.set(o.ln.position.x + o.len / 2 + 0.08, o.y, 0.22);
            caret.material.opacity = (Math.floor(t * 2.2) % 2 === 0) ? 0.85 : 0.1;
          }
        });
      };
    } else if (slide.id === 'venture') {
      const flick = [];
      const spots = [[0.17, -0.36], [0.1, -0.3], [0.24, -0.3], [0.17, -0.12]];
      spots.forEach(([fx, fy], i) => {
        const g = add(makeGlow(slide, W * (i === 3 ? 0.16 : 0.26), W * (i === 3 ? 0.16 : 0.26), 0.5));
        g.position.set(W * fx, H * fy, 0.25);
        flick.push({ g, ph: i * 1.7 });
      });
      const n = LIGHT_N(50, 90);
      const pos = new Float32Array(n * 3);
      const sd = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = W * 0.17 + (Math.random() - 0.5) * W * 0.3;
        pos[i * 3 + 1] = -H * 0.36 - Math.random() * H * 0.25;
        pos[i * 3 + 2] = 0.24;
        sd[i] = Math.random() * 10;
      }
      const sparks = add(makePoints(pos, slide, isMobile() ? 0.08 : 0.09, 0.8));
      L.update = (t, dt) => {
        flick.forEach((f) => {
          const v = 0.55 + 0.45 * Math.sin(t * 11 + f.ph) * Math.sin(t * 6.3 + f.ph * 2.1);
          f.g.material.opacity = 0.15 + 0.6 * Math.max(0, v);
        });
        const arr = sparks.geometry.attributes.position.array;
        for (let i = 0; i < n; i++) {
          arr[i * 3 + 1] -= dt * (0.5 + (sd[i] % 1) * 0.8);
          if (arr[i * 3 + 1] < -H * 0.62) arr[i * 3 + 1] = -H * 0.36;
        }
        sparks.geometry.attributes.position.needsUpdate = true;
      };
    } else if (slide.id === 'marketing') {
      const arcs = [];
      for (let k = 0; k < 3; k++) {
        const pts = [];
        const R = W * (0.36 + k * 0.09);
        for (let i = 0; i <= 48; i++) {
          const a = -0.9 + (i / 48) * 2.2;
          pts.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R * 0.8, 0));
        }
        const arc = add(makeLine(pts, slide, 0.55));
        arc.position.set(W * 0.2, H * 0.02, 0.18);
        arcs.push(arc);
      }
      const n = LIGHT_N(60, 110);
      const pos = new Float32Array(n * 3);
      const vel = new Float32Array(n * 3);
      const life = new Float32Array(n);
      const reset = (i, initial) => {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.5 + Math.random() * 1.1;
        pos[i * 3] = W * 0.22; pos[i * 3 + 1] = H * 0.02; pos[i * 3 + 2] = 0.2;
        vel[i * 3] = Math.cos(a) * sp; vel[i * 3 + 1] = Math.sin(a) * sp; vel[i * 3 + 2] = 0;
        life[i] = initial ? Math.random() * 2.2 : 0;
      };
      for (let i = 0; i < n; i++) reset(i, true);
      const burst = add(makePoints(pos, slide, isMobile() ? 0.08 : 0.095, 0.85));
      L.update = (t, dt) => {
        arcs.forEach((arc, k) => {
          arc.rotation.z = t * (0.25 + k * 0.08) * (k % 2 ? -1 : 1);
          arc.material.opacity = 0.3 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.4 + k));
        });
        const arr = burst.geometry.attributes.position.array;
        for (let i = 0; i < n; i++) {
          life[i] += dt;
          if (life[i] > 2.2) reset(i, false);
          arr[i * 3] += vel[i * 3] * dt;
          arr[i * 3 + 1] += vel[i * 3 + 1] * dt;
          vel[i * 3] *= 0.985; vel[i * 3 + 1] *= 0.985;
        }
        burst.geometry.attributes.position.needsUpdate = true;
        const cyc = (t % 2.2) / 2.2;
        burst.material.opacity = 0.9 * (1 - cyc * 0.8);
      };
    } else if (slide.id === 'shanga') {
      const pulses = [];
      [[-0.02, -0.2, 0.34], [-0.1, -0.02, 0.12], [0.05, -0.02, 0.12]].forEach(([fx, fy, sz], i) => {
        const g = add(makeGlow(slide, W * sz, W * sz, 0.4));
        g.position.set(W * fx, H * fy, 0.2);
        pulses.push({ g, ph: i * 2.1 });
      });
      const n = LIGHT_N(60, 110);
      const pos = new Float32Array(n * 3);
      const sd = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = W * -0.02 + (Math.random() - 0.5) * W * 0.36;
        pos[i * 3 + 1] = -H * 0.2 + Math.random() * H * 0.1;
        pos[i * 3 + 2] = 0.22;
        sd[i * 2] = 0.3 + Math.random() * 0.7;
        sd[i * 2 + 1] = (Math.random() - 0.5) * 0.5;
      }
      const sparks = add(makePoints(pos, slide, isMobile() ? 0.07 : 0.08, 0.85));
      L.update = (t, dt) => {
        pulses.forEach((p) => {
          p.g.material.opacity = 0.15 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.6 + p.ph), 3);
        });
        const arr = sparks.geometry.attributes.position.array;
        for (let i = 0; i < n; i++) {
          arr[i * 3 + 1] += sd[i * 2] * dt;
          arr[i * 3] += sd[i * 2 + 1] * dt;
          if (arr[i * 3 + 1] > H * 0.12) {
            arr[i * 3 + 1] = -H * 0.22;
            arr[i * 3] = W * -0.02 + (Math.random() - 0.5) * W * 0.36;
          }
        }
        sparks.geometry.attributes.position.needsUpdate = true;
      };
    } else if (slide.id === 'upskilling') {
      // Staircase light twinkles (the spinning ring is built above)
      const n = LIGHT_N(36, 64);
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const u = i / n;
        pos[i * 3] = W * (0.02 + u * 0.36) + (Math.random() - 0.5) * 0.12;
        pos[i * 3 + 1] = -H * 0.46 + u * H * 0.62 + (Math.random() - 0.5) * 0.1;
        pos[i * 3 + 2] = 0.2;
      }
      const tw = add(makePoints(pos, slide, isMobile() ? 0.1 : 0.12, 0.8));
      L.update = (t) => {
        tw.material.opacity = 0.45 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2.4));
        tw.material.size = (isMobile() ? 0.1 : 0.12) * (1 + 0.25 * Math.sin(t * 3.1));
      };
    } else if (slide.id === 'community') {
      const nodes = isMobile() ? 9 : 13;
      const np = [];
      for (let i = 0; i < nodes; i++) {
        np.push(new THREE.Vector3((Math.random() - 0.5) * W * 1.05, (Math.random() - 0.5) * H * 0.95, 0.18));
      }
      const nodePts = add(makePoints(new Float32Array(np.flatMap((v) => [v.x, v.y, v.z])), slide, isMobile() ? 0.14 : 0.17, 0.9));
      const segs = [];
      for (let i = 0; i < nodes; i++) {
        const d = np.map((q, j) => [q.distanceTo(np[i]), j]).filter((x) => x[1] !== i).sort((a, b) => a[0] - b[0]);
        for (let k = 0; k < 2; k++) {
          const j = d[k][1];
          const key = Math.min(i, j) + '-' + Math.max(i, j);
          if (!segs.some((x) => x.key === key)) segs.push({ key, a: np[i], b: np[j] });
        }
      }
      const lp = [];
      segs.forEach((sg) => lp.push(sg.a, sg.b));
      const lg = new THREE.BufferGeometry().setFromPoints(lp);
      const lm = new THREE.LineBasicMaterial({ color: lightColor(slide), transparent: true, opacity: 0.5, blending: LIGHT_BLEND, depthWrite: false });
      add(new THREE.LineSegments(lg, lm));
      // travelling light pulses along the links
      const pn = segs.length;
      const ppos = new Float32Array(pn * 3);
      const pulses = add(makePoints(ppos, slide, isMobile() ? 0.12 : 0.14, 0.95));
      L.update = (t) => {
        lm.opacity = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.3));
        nodePts.material.size = (isMobile() ? 0.14 : 0.17) * (1 + 0.18 * Math.sin(t * 2.0));
        segs.forEach((sg, i) => {
          const u = (t * 0.35 + i * 0.17) % 1;
          ppos[i * 3] = sg.a.x + (sg.b.x - sg.a.x) * u;
          ppos[i * 3 + 1] = sg.a.y + (sg.b.y - sg.a.y) * u;
          ppos[i * 3 + 2] = 0.2;
        });
        pulses.geometry.attributes.position.needsUpdate = true;
      };
    }
    L.setVisible = (v) => L.items.forEach((o) => { o.visible = v; });
    sectionLights[SLIDES.indexOf(slide)] = L;
    return L;
  }

  stageGroups.forEach((st) => createSectionLights(st.slide, st.group, st.charMesh.geometry.parameters.width, st.charMesh.geometry.parameters.height));

  // Global sparse ambient particles along the 3D rail
  // Mobile: 450, Desktop: 1450 (within spec: 300–600 mobile, ~1500 desktop)
  const maxParticles = isMobile() ? 450 : 1450;
  const pPos = new Float32Array(maxParticles * 3);
  for (let i = 0; i < maxParticles; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 22;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 13;
    pPos[i * 3 + 2] = 4 - Math.random() * (SLIDES.length * STEP_Z + 12);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setDrawRange(0, maxParticles);

  const pMat = new THREE.PointsMaterial({
    size: isMobile() ? 0.10 : 0.115,
    map: dotTex,
    color: lightColor(SLIDES[0]),
    transparent: true,
    opacity: IS_WHITE ? 0.62 : 0.52,
    blending: LIGHT_BLEND,
    depthWrite: false,
  });
  const ambientParticles = new THREE.Points(pGeo, pMat);
  scene.add(ambientParticles);
  if (LITE) ambientParticles.visible = false;

  // Pointer & Device Tilt parallax
  const targetMouse = new THREE.Vector2(0, 0);
  const smoothMouse = new THREE.Vector2(0, 0);

  window.addEventListener('pointermove', (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma == null || e.beta == null) return;
    targetMouse.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
    targetMouse.y = THREE.MathUtils.clamp((e.beta - 45) / 30, -1, 1);
  }, { passive: true });

  // Resize handling
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    currentDpr = (LITE || lowTier) ? 1.0 : Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(currentDpr);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const oy = getCharOffsetY();
    stageGroups.forEach((st, idx) => {
      st.group.position.x = getCharOffsetX(idx);
      st.group.position.y = oy;
      st.group.position.z = -idx * STEP_Z;
    });
  });


  // Play-once model. The video stays paused for its whole life and is driven by setting
  // currentTime from the render loop at 1x speed (dt-based), so it never reaches 'ended'.
  //   slide enters view: play the FULL clip once from 0 to duration - 0.05, then freeze there
  //   (the final frame matches the start pose). Scrolling out adds no animation.
  //   slide leaves view and comes back: play the full clip once again from the start.
  const ENTER_AT = 0.6;  // |delta| below this counts as entered
  const LEAVE_AT = 0.9;  // |delta| above this counts as left
  const SCHOOL_IDX = SLIDES.findIndex((x) => x.id === 'school');
  const FLAT_ON = FLAT && IS_WHITE;
  const ENGINEERING_IDX = SLIDES.findIndex((x) => x.id === 'engineering');
  // One plain <video> per baked slide (DeFi School, Engineering).
  const flats = [];
  function makeFlat(idx, name, lazy) {
    const mob = isMobile();
    const v = document.createElement('video');
    v.id = 'flat-' + name;
    v.muted = true; v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    v.setAttribute('muted', '');
    v.loop = false;
    v.preload = lazy ? 'none' : 'auto';
    v.disablePictureInPicture = true;
    v.poster = BASE + 'media/clips/' + (mob ? 'white_' + name + '-flat-mobile-poster.webp' : 'white_' + name + '-flat-poster.webp') + (name === 'upskilling' ? '?v=flat-up3' : '');
    const src = BASE + 'media/clips/' + (mob ? 'white_' + name + '-flat-mobile.mp4' : 'white_' + name + '-flat.mp4') + (name === 'school' ? '?v=flat1' : (name === 'upskilling' ? '?v=flat-up3' : (name === 'community' ? '?v=flat-comm2' : '?v=flateng3')));
    // Above the canvas (z 1), below the slide content (scroll container z 10) and header (z 30).
    // Earlier slides stack above later ones, so a leaving slide stays solid over the next one
    // (which has an opaque baked background) until it has faded, as in the live scene.
    v.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;object-fit:fill;z-index:' + (6 - idx) + ';' +
      'pointer-events:none;opacity:0;transform-origin:50% 50%;will-change:transform,opacity;background:transparent;';
    canvas.insertAdjacentElement('afterend', v);
    const f = { idx, video: v, src, loaded: false, entered: null, playing: false, gen: 0 };
    if (!lazy) { f.loaded = true; v.src = src; v.load(); }
    if (SHOW_FPS && 'requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      const countFrame = () => { presentedFrames++; v.requestVideoFrameCallback(countFrame); };
      v.requestVideoFrameCallback(countFrame);
    }
    flats.push(f);
    return f;
  }
  if (FLAT_ON) {
    makeFlat(SCHOOL_IDX, 'school', false);
    makeFlat(ENGINEERING_IDX, 'engineering', true);
    makeFlat(SLIDES.findIndex((x) => x.id === 'upskilling'), 'upskilling', true);
    makeFlat(SLIDES.findIndex((x) => x.id === 'community'), 'community', true);
  }
  const flat = flats.length ? flats[0] : null;
  function flatStop(f) {
    f.playing = false;
    f.video.pause();
  }
  function flatWatch(f, gen) {
    const v = f.video;
    const check = (mediaTime) => {
      if (gen !== f.gen || !f.playing) return false;
      if (mediaTime >= Math.max(0, v.duration - 0.05)) { flatStop(f); return false; }
      return true;
    };
    if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      const cb = (now, meta) => { if (check(meta.mediaTime)) v.requestVideoFrameCallback(cb); };
      v.requestVideoFrameCallback(cb);
    } else {
      const onTime = () => { if (!check(v.currentTime)) v.removeEventListener('timeupdate', onTime); };
      v.addEventListener('timeupdate', onTime);
    }
  }
  // Same play-once model as the WebGL clip: enter (|delta| < 0.6) plays from 0, pause at
  // duration - 0.05 and hold the last frame, leaving (|delta| > 0.9) arms a replay on re-entry.
  function updateFlat(f, p) {
    const v = f.video;
    // Lazy: fetch the Engineering bake once the visitor is past the middle of DeFi School.
    if (!f.loaded && p >= f.idx - 1.5) { f.loaded = true; v.preload = 'auto'; v.src = f.src; v.load(); }
    const delta = p - f.idx;
    const ad = Math.abs(delta);
    const dur = v.duration;
    if (f.entered == null) { f.entered = false; }
    if (f.loaded && dur && isFinite(dur)) {
      if (!f.entered && ad < ENTER_AT) {
        f.entered = true;
        f.playing = true;
        f.gen++;
        try { v.currentTime = 0; } catch (e) {}
        const pr = v.play();
        if (pr && pr.catch) pr.catch(() => {});
        flatWatch(f, f.gen);
      } else if (f.entered && ad > LEAVE_AT) {
        f.entered = false;
      }
      if (f.playing && (v.ended || v.currentTime >= Math.max(0, dur - 0.05))) flatStop(f);
    }
    // Fade like the live DeFi character: solid while leaving until delta 0.5, gone by 0.62.
    const opacity = THREE.MathUtils.clamp(1.0 - Math.pow(ad / 0.92, 1.75), 0, 1);
    const charOpacity = delta < 0
      ? opacity
      : (delta > 0.5 ? THREE.MathUtils.clamp(1.0 - (delta - 0.5) / 0.12, 0, 1) : 1);
    // Camera glide: the live slide grows as the camera moves toward its plane (distance
    // 8.4 - delta * STEP_Z). Scale the baked frame about the viewport centre to match.
    const dist = 8.4 - delta * STEP_Z;
    const scale = dist > 0.6 ? Math.min(14, 8.4 / dist) : 14;
    v.style.opacity = charOpacity.toFixed(3);
    v.style.visibility = charOpacity <= 0.001 ? 'hidden' : 'visible';
    v.style.transform = Math.abs(scale - 1) < 0.001 ? 'none' : `scale(${scale.toFixed(4)})`;
  }
  const useNative = (vid) => PLAY_NATIVE && IS_WHITE && vid.idx === SCHOOL_IDX;
  // Native playback for DeFi: the video plays by itself at 1x and is paused just before the
  // end (mediaTime >= duration - 0.05) so it never reaches 'ended' and holds the final frame.
  // Same enter/leave thresholds as seek mode; re-entry replays from 0.
  let presentedFrames = 0; // frames presented by the DeFi clip (for the ?fps=1 overlay)
  function nativeStop(vid) {
    const v = vid.video;
    vid.nPlaying = false;
    v.pause();
  }
  function nativeWatch(vid, gen) {
    const v = vid.video;
    const check = (mediaTime) => {
      if (gen !== vid.nGen || !vid.nPlaying) return false;
      if (mediaTime >= Math.max(0, v.duration - 0.05)) { nativeStop(vid); return false; }
      return true;
    };
    if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      const cb = (now, meta) => { if (check(meta.mediaTime)) v.requestVideoFrameCallback(cb); };
      v.requestVideoFrameCallback(cb);
    } else {
      const onTime = () => {
        if (!check(v.currentTime)) v.removeEventListener('timeupdate', onTime);
      };
      v.addEventListener('timeupdate', onTime);
    }
  }
  function updateClipNative(vid, delta) {
    const v = vid.video;
    const dur = v.duration;
    if (!dur || !isFinite(dur)) return;
    if (vid.nEntered == null) { vid.nEntered = false; vid.nPlaying = false; vid.nGen = 0; }
    const ad = Math.abs(delta);
    if (!vid.nEntered && ad < ENTER_AT) {
      vid.nEntered = true;
      vid.nPlaying = true;
      vid.nGen++;
      try { v.currentTime = 0; } catch (e) {}
      v.playbackRate = 1;
      const pr = v.play();
      if (pr && pr.catch) pr.catch(() => {});
      nativeWatch(vid, vid.nGen);
    } else if (vid.nEntered && ad > LEAVE_AT) {
      vid.nEntered = false;
    }
    // Safety net in case a frame callback is missed: never let it run into 'ended'.
    if (vid.nPlaying && (v.ended || v.currentTime >= Math.max(0, dur - 0.05))) nativeStop(vid);
  }
  function updateClip(vid, delta, dt) {
    if (useNative(vid)) updateClipNative(vid, delta);
    else updateClipOnce(vid, delta, dt);
  }

  function updateClipOnce(vid, delta, dt) {
    const v = vid.video;
    const dur = v.duration;
    if (!dur || !isFinite(dur)) return;
    if (!v.paused) v.pause();
    const endT = Math.max(0, dur - 0.05);
    const ad = Math.abs(delta);
    if (vid.clock == null) { vid.clock = 0; vid.entered = false; vid.playing = false; }

    if (!vid.entered && ad < ENTER_AT) {
      vid.entered = true;
      vid.playing = true;
      vid.clock = 0;
    } else if (vid.entered && ad > LEAVE_AT) {
      vid.entered = false;
    }

    if (vid.playing) {
      vid.clock = Math.min(endT, vid.clock + Math.max(0, dt));
      if (vid.clock >= endT) vid.playing = false;
    }

    // Never overlap seeks: if one is still pending, skip this frame; the next free frame
    // seeks straight to the latest clock value.
    if (v.seeking) return;
    if (Math.abs(v.currentTime - vid.clock) > 0.004) {
      try { v.currentTime = vid.clock; } catch (e) {}
    }
  }

  // Lazy clip loading: fetch only the current slide and the next slide. Once a clip has a
  // src it keeps it, so scrolling back never re-downloads.
  function updateClipLoading(p) {
    const cur = Math.round(Math.max(0, Math.min(SLIDES.length - 1, p)));
    sectionVideos.forEach((ve, i) => {
      if (!ve.video || !ve.src || ve.loaded) return;
      if (i === cur || i === cur + 1) {
        ve.loaded = true;
        ve.video.preload = 'auto';
        ve.video.src = ve.src;
        ve.video.load();
      }
    });
  }
  updateClipLoading(scrollState.progress || 0);

  // Pause rendering & video when tab hidden
  let isHidden = document.hidden;
  document.addEventListener('visibilitychange', () => {
    isHidden = document.hidden;
    flats.forEach((f) => { if (isHidden) f.video.pause(); else if (f.playing) { const pr = f.video.play(); if (pr && pr.catch) pr.catch(() => {}); } });
    sectionVideos.forEach((v) => {
      if (!v.video) return;
      if (isHidden) v.video.pause();
      else if (v.nPlaying) { const pr = v.video.play(); if (pr && pr.catch) pr.catch(() => {}); }
      else v.video.pause();
    });
  });

  // Adaptive quality step-down if FPS < 45
  let lowTier = false;
  let fpsFrames = 0;
  let fpsStart = performance.now();
  let lowFpsStreak = 0;

  let lastTime = performance.now();
  const tempColor = new THREE.Color();

  // ?fps=1 overlay: render FPS, DeFi video frames presented per second, worst frame time in
  // the last second (ms) and the current DPR.
  let fpsEl = null;
  if (SHOW_FPS) {
    fpsEl = document.createElement('div');
    fpsEl.id = 'fps-overlay';
    fpsEl.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;padding:6px 8px;' +
      'font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;white-space:pre;color:#fff;' +
      'background:rgba(0,0,0,0.72);border-radius:6px;pointer-events:none;';
    document.body.appendChild(fpsEl);
  }
  const fpsMode = (FLAT_ON ? 'flat' : (NO_CLIP && IS_WHITE ? 'noclip' : (PLAY_NATIVE && IS_WHITE ? 'native' : 'seek'))) + (LITE ? '+lite' : '');
  let ovStart = performance.now();
  let ovFrames = 0;
  let ovWorst = 0;
  let ovPrev = performance.now();
  let ovPresented = 0;
  if (SHOW_FPS) fpsEl.textContent = fpsMode + '\nmeasuring...';

  let lastRendered = 0;
  function updateOverlay(now) {
    ovWorst = Math.max(ovWorst, now - ovPrev);
    ovPrev = now;
    if (now - ovStart >= 1000) {
      const secs = (now - ovStart) / 1000;
      const rfps = (renderedFrames - lastRendered) / secs;
      const vfps = (presentedFrames - ovPresented) / secs;
      const idle = rfps === 0;
      fpsEl.textContent = fpsMode +
        '\nrender ' + rfps.toFixed(0) + ' fps' +
        '\nvideo ' + vfps.toFixed(0) + ' fps' +
        '\nworst ' + (idle ? '-' : ovWorst.toFixed(1) + ' ms') +
        '\ndpr ' + renderer.getPixelRatio().toFixed(2) +
        (idle ? '\nidle (paused)' : '');
      ovStart = now; ovWorst = 0; ovPresented = presentedFrames;
      lastRendered = renderedFrames;
    }
  }

  function animate(now) {
    requestAnimationFrame(animate);
    if (SHOW_FPS) updateOverlay(now);
    if (isHidden) {
      lastTime = now;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const elapsed = now * 0.001;

    // 1. Update smooth continuous 3D Y-axis metallic logo rotation (accumulated, never resets)
    if (!prefersReducedMotion && logoCoinEl) {
      // 1 full revolution every 14 seconds = 25.714 deg/sec
      logoState.idleAngle += dt * (360 / 14);
      const totalAngle = logoState.idleAngle + logoState.spinOffset;
      logoCoinEl.style.transform = `translate3d(0, 0, 0) rotateY(${totalAngle.toFixed(3)}deg)`;
    }

    if (isIdle(now)) {
      lastTime = now;
      if (SHOW_FPS) updateOverlay(now);
      return;
    }

    // 2. Adaptive FPS check
    fpsFrames++;
    if (now - fpsStart >= 1000) {
      const fps = (fpsFrames * 1000) / (now - fpsStart);
      fpsFrames = 0;
      fpsStart = now;
      if (fps < 45 && !lowTier) {
        lowFpsStreak++;
        if (lowFpsStreak >= 2) {
          lowTier = true;
          pGeo.setDrawRange(0, Math.floor(maxParticles * 0.55));
          if (upskillingRing) upskillingRing.visible = false;
          if (upskillingInnerRing) upskillingInnerRing.visible = false;
          currentDpr = 1.0;
          renderer.setPixelRatio(currentDpr);
        }
      } else {
        lowFpsStreak = 0;
      }
    }

    // 3. Smooth pointer parallax
    smoothMouse.x += (targetMouse.x - smoothMouse.x) * Math.min(1, dt * 6);
    smoothMouse.y += (targetMouse.y - smoothMouse.y) * Math.min(1, dt * 6);

    const p = scrollState.progress;
    updateClipLoading(p);
    flats.forEach((f) => updateFlat(f, p));

    // 4. Camera glides along the 8-section rail
    const camZ = 8.4 - p * STEP_Z;
    camera.position.x = smoothMouse.x * 0.35;
    camera.position.y = smoothMouse.y * 0.22;
    camera.position.z = camZ;
    camera.lookAt(smoothMouse.x * 0.12, smoothMouse.y * 0.08, camZ - 10);

    // 5. Crossfade global ambient particle colour
    const i0 = Math.floor(Math.max(0, Math.min(SLIDES.length - 1, p)));
    const i1 = Math.min(SLIDES.length - 1, i0 + 1);
    tempColor.copy(SLIDE_RGB[i0].three).lerp(SLIDE_RGB[i1].three, p - i0);
    pMat.color.copy(tempColor);
    ambientParticles.rotation.z = elapsed * 0.014;

    // 6. Update each character set: 360° spin-in / spin-out + opacity + glow
    stageGroups.forEach((st, idx) => {
      const delta = p - idx; // 0 when centered on this section; -1 approaching; +1 leaving
      const absD = Math.abs(delta);
      // Skip hidden slides entirely. Every visible part of a slide has faded to 0 well before
      // |delta| = 1.05 (character/glow by 0.92, leaving character by 0.62), except accent lights,
      // which stay on until 1.2 but sit behind the camera once a slide has passed it, so the
      // fades look the same as with the old 1.35 cut-off.
      const visible = absD <= 1.05;
      st.group.visible = visible && !flats.some((f) => f.idx === idx);
      if (!visible) {
        // Keep the segment clock running while off screen so a clip that left mid-segment
        // finishes its OUT (or reverse) and is at the right pose when it comes back.
        const hv = sectionVideos[idx];
        if (hv && hv.video && hv.ready && !prefersReducedMotion) updateClip(hv, delta, dt);
        return;
      }

      // Smooth fade curve for glows. The character itself stays fully opaque while it is
      // in front of the camera, so a neighbouring slide cannot show through the figure
      // during a scroll transition. It only fades once it has passed behind the camera.
      const opacity = THREE.MathUtils.clamp(1.0 - Math.pow(absD / 0.92, 1.75), 0, 1);
      // Approaching slides (delta < 0) still fade in with distance, so a far slide
      // does not sit fully opaque behind the current figure. The leaving slide stays
      // solid until it passes behind the camera.
      const charOpacity = delta < 0
        ? opacity
        : (delta > 0.5 ? THREE.MathUtils.clamp(1.0 - (delta - 0.5) / 0.12, 0, 1) : 1);
      st.mat.uniforms.uOpacity.value = charOpacity;
      // Draw the nearer character after the farther one so the front figure covers the back.
      const camDist = 8.4 + (idx - p) * STEP_Z;
      st.charMesh.renderOrder = -camDist;
      st.mat.uniforms.uTime.value = elapsed;
      st.mat.uniforms.uMouse.value.copy(smoothMouse);

      // No spin-in / spin-out and no pointer tilt: rotating the plane in perspective
      // made characters look bent or deformed during section transitions.
      st.charMesh.rotation.y = 0;
      st.charMesh.rotation.x = 0;

      st.charMesh.scale.setScalar(1);

      st.glowMat.opacity = opacity * (IS_WHITE ? 0.16 : 0.28 + 0.07 * Math.sin(elapsed * 1.8 + idx));
      st.shadowMat.opacity = opacity * (IS_WHITE ? 0.16 : 0.45);

      // Half-and-half playback, triggered by scroll but played at normal speed (not scrubbed).
      // Clip is split at its midpoint (peak pose).
      //   hold zone (|delta| < 0.5): move toward the midpoint at 1x, then hold there.
      //   past 50% toward the next slide (delta >= 0.5): play the second half forward to the end.
      //   past 50% back toward the previous slide (delta <= -0.5): play the first half backward to the start.
      const vid = sectionVideos[idx];
      if (vid && vid.video && vid.ready) {
        if (prefersReducedMotion) {
          if (vid.poster && st.mat.uniforms.uMap.value !== vid.poster) {
            st.mat.uniforms.uMap.value = vid.poster;
            st.mat.uniforms.uPackedAlpha.value = 0;
            st.mat.uniforms.uUseMask.value = 0;
          }
        } else {
          updateClip(vid, delta, dt);
        }
      }
    });

    // 7. Upskilling spinning particle ring
    if (LITE && upskillingRing) upskillingRing.visible = false;
    if (upskillingRing && upskillingRing.visible) {
      // Outer particle ring drifts slowly anti-clockwise
      upskillingRing.rotation.y = elapsed * 0.16;
      if (upskillingInnerRing) {
        upskillingInnerRing.visible = upskillingRing.visible;
        // Inner ring turns clockwise, gently
        upskillingInnerRing.rotation.y = -elapsed * 0.24;
        upskillingInnerRing.material.opacity = upskillingRing.material.opacity * 0.7;
      }
      const upVis = THREE.MathUtils.clamp(1 - Math.abs(p - SLIDES.findIndex((x) => x.id === 'upskilling')) / 0.95, 0, 1);
      upskillingRing.material.opacity = upVis * (IS_WHITE ? 0.9 : 0.78);
      
    }

    // 7b. Per-section accent lights (only while their section is on screen; skipped on low tier)
    sectionLights.forEach((L, idx) => {
      if (!L) return;
      const vis = !LITE && !lowTier && Math.abs(p - idx) < 1.2;
      L.setVisible(vis);
      if (vis && L.update && !prefersReducedMotion) L.update(elapsed, dt);
    });

    // 8. Venture Launchpad blue (#5AB4E5) exhaust particle plume
    if (ventureExhaust && exhaustPositions && exhaustSeeds) {
      const vVis = THREE.MathUtils.clamp(1 - Math.abs(p - SLIDES.findIndex((x) => x.id === 'venture')) / 0.95, 0, 1);
      ventureExhaust.material.opacity = vVis * 0.85;
      if (vVis > 0.01) {
        const count = exhaustSeeds.length / 3;
        for (let i = 0; i < count; i++) {
          const phase = (exhaustSeeds[i * 3] + elapsed * 0.55 * exhaustSeeds[i * 3 + 2]) % 1.0;
          const spread = exhaustSeeds[i * 3 + 1];
          // Billows downward & outward from rocket nozzle, with rising sparks
          exhaustPositions[i * 3] = spread * (0.18 + phase * 1.15);
          exhaustPositions[i * 3 + 1] = -phase * 2.1 + Math.sin(elapsed * 4 + i) * 0.08;
          exhaustPositions[i * 3 + 2] = (Math.cos(i * 1.7) * 0.35) * phase;
        }
        ventureExhaust.geometry.attributes.position.needsUpdate = true;
      }
    }

    renderer.render(scene, camera);
    renderedFrames++;
  }

  // Pause rendering when idle: if scroll, pointer/orientation and resize have been still for
  // ~1.5 s and no clip is playing or still loading, skip the scene updates and renderer.render.
  // The rAF loop keeps running cheaply (and keeps the logo spin going, which is driven here),
  // and rendering resumes on the next frame after any scroll, pointer, resize or visibility change.
  const IDLE_MS = 1500;
  let renderedFrames = 0;
  let lastActive = performance.now();
  let lastProgress = scrollState.progress;
  const wake = () => { lastActive = performance.now(); };
  ['scroll', 'wheel', 'touchstart', 'touchmove', 'pointerdown', 'pointermove', 'keydown', 'resize', 'orientationchange']
    .forEach((ev) => window.addEventListener(ev, wake, { passive: true }));
  let lastGamma = null, lastBeta = null;
  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma == null || e.beta == null) return;
    if (lastGamma == null || Math.abs(e.gamma - lastGamma) > 0.4 || Math.abs(e.beta - lastBeta) > 0.4) {
      lastGamma = e.gamma; lastBeta = e.beta; wake();
    }
  }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  function clipsBusy() {
    return sectionVideos.some((ve) => ve && ve.video && ve.loaded && !ve.failed &&
      (!ve.ready || ve.playing || ve.nPlaying));
  }
  function isIdle(now) {
    if (scrollState.progress !== lastProgress) { lastProgress = scrollState.progress; lastActive = now; }
    // Parallax still easing toward the pointer counts as motion.
    if (Math.abs(smoothMouse.x - targetMouse.x) > 0.001 || Math.abs(smoothMouse.y - targetMouse.y) > 0.001) lastActive = now;
    if (activeSpinTween && activeSpinTween.isActive()) lastActive = now;
    return now - lastActive > IDLE_MS && !clipsBusy();
  }

  requestAnimationFrame(animate);
}

// Frosted top menu bar: transparent at the very top, frosted once scrolled past ~24px.
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const FROST_AT = 24;
  let ticking = false;
  const update = () => {
    ticking = false;
    header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset || 0) > FROST_AT);
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('pageshow', update);
  update();
})();
