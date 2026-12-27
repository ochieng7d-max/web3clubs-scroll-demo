import * as THREE from 'three';

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// 1. CANONICAL 8-SLIDE DATA (Order locked by user)
// ============================================================================
const SLIDES = [
  {
    id: 'upskilling',
    num: '01 / 08',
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
    num: '02 / 08',
    shortName: 'Engineering',
    eyebrow: 'PRODUCT ENGINEERING',
    lines: ['Engineering', 'as a', 'Service'],
    accentWord: 'Service',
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
    id: 'marketing',
    num: '03 / 08',
    shortName: 'Marketing',
    eyebrow: 'GO-TO-MARKET',
    lines: ['Marketing &', 'Growth'],
    accentWord: 'Growth',
    copy: 'Launch your product, find your market, and drive adoption.',
    cta: 'Explore marketing',
    accent: '#FAD89E',
    accentBright: '#FFF3DC',
    accentDeep: '#9E7D44',
    isVideo: false,
    poster: './assets/marketing.webp',
    depth: './assets/marketing-depth.webp',
    aspect: 692 / 720,
    tempoStyle: 'default',
  },
  {
    id: 'compliance',
    num: '04 / 08',
    shortName: 'Compliance',
    eyebrow: 'REGULATORY READINESS',
    lines: ['Compliance', 'Automation'],
    accentWord: 'Automation',
    copy: 'Get your company ready to operate in African markets.',
    cta: 'Explore compliance',
    accent: '#9EFABD',
    accentBright: '#DCFFEA',
    accentDeep: '#3E9B63',
    isVideo: false,
    poster: './assets/compliance.webp',
    depth: './assets/compliance-depth.webp',
    aspect: 794 / 720,
    tempoStyle: 'compliance',
  },
  {
    id: 'community',
    num: '05 / 08',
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
  {
    id: 'school',
    num: '06 / 08',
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
    aspect: 643 / 900,
    tempoStyle: 'default',
  },
  {
    id: 'shanga',
    num: '07 / 08',
    shortName: 'Shanga Labs',
    eyebrow: 'ROBOTICS',
    lines: ['Shanga Labs', 'Robotics'],
    accentWord: 'Robotics',
    copy: 'Hardware and IoT lab where builders prototype robots, sensors and connected devices.',
    cta: 'Start building',
    accent: '#8B5CF6',
    accentBright: '#D9C8FF',
    accentDeep: '#4C28A8',
    isVideo: false,
    poster: './assets/shanga.webp',
    depth: './assets/shanga-depth.webp',
    aspect: 947 / 720,
    tempoStyle: 'default',
  },
  {
    id: 'venture',
    num: '08 / 08',
    shortName: 'Venture Launchpad',
    eyebrow: 'VENTURES',
    lines: ['Venture', 'Launchpad'],
    accentWord: 'Launchpad',
    copy: 'From first prototype to launch: we back builders and ship ventures.',
    cta: 'Launch with us',
    accent: '#5AB4E5',
    accentBright: '#D0EEFF',
    accentDeep: '#266B94',
    isVideo: false,
    poster: './assets/venture.webp',
    depth: './assets/venture-depth.webp',
    aspect: 768 / 720,
    tempoStyle: 'venture',
    hasExhaust: true,
  },
];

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

const sectionEls = [];
const dotEls = [];

SLIDES.forEach((slide, idx) => {
  const sec = document.createElement('section');
  sec.className = `slide slide--${slide.tempoStyle}`;
  sec.id = `slide-${slide.id}`;
  sec.dataset.index = String(idx);
  sec.style.setProperty('--accent', slide.accent);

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
  dot.style.setProperty('--dot-accent', slide.accent);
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
  three: new THREE.Color(s.accent),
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

  rootStyle.setProperty('--logo-accent', rgbStr(base));
  rootStyle.setProperty('--logo-accent-bright', rgbStr(bright));
  rootStyle.setProperty('--logo-accent-deep', rgbStr(deep));
  rootStyle.setProperty('--logo-glow', rgbStr(base, 0.45));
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
  progress: 0,       // continuous [0 .. 7]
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
  initThreeStage();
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

  const maxDpr = 1.5;
  let currentDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(currentDpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x050507, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050507, 0.032);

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
      // Gentle organic breathing micro-lift
      float breath = sin(uTime * 1.15 + uPhase) * 0.018;
      pos.y += breath * (0.4 + uv.y * 0.6);
      pos.x *= 1.0 + breath * 0.35;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const charFragmentShader = `
    uniform sampler2D uMap;
    uniform sampler2D uDepth;
    uniform vec2 uMouse;
    uniform float uTime;
    uniform float uPhase;
    uniform float uOpacity;
    uniform float uParallax;
    uniform vec3 uAccent;
    varying vec2 vUv;

    void main() {
      float d = texture2D(uDepth, vUv).r;
      // Gentle breathing + mouse/tilt depth parallax
      vec2 breathDrift = vec2(
        sin(uTime * 0.75 + uPhase) * 0.0035,
        cos(uTime * 0.95 + uPhase) * 0.0045
      );
      vec2 offset = (uMouse * uParallax + breathDrift) * (d - 0.35);
      vec2 uv = clamp(vUv + offset, vec2(0.002), vec2(0.998));

      vec4 tex = texture2D(uMap, uv);

      // Soft elliptical edge vignette so plane melts cleanly into #050507
      vec2 centered = (vUv - vec2(0.5, 0.50)) * vec2(2.05, 2.05);
      float dist = length(centered);
      float vig = 1.0 - smoothstep(0.68, 1.02, dist);
      // Extra gentle fade along bottom & left edges
      float leftFade = smoothstep(0.0, 0.14, vUv.x);
      float rightFade = smoothstep(1.0, 0.88, vUv.x);
      float topFade = smoothstep(1.0, 0.88, vUv.y);
      float botFade = smoothstep(0.0, 0.10, vUv.y);
      float mask = vig * leftFade * rightFade * topFade * botFade;

      // Subtle rim shimmer in section accent
      float rim = smoothstep(0.55, 0.95, d) * 0.06 * (0.6 + 0.4 * sin(uTime * 1.4 + uPhase));
      vec3 col = tex.rgb + uAccent * rim;

      float alpha = mask * uOpacity;
      if (alpha < 0.004) discard;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  const loader = new THREE.TextureLoader();
  const stageGroups = [];
  let upskillingVideo = null;
  let upskillingVideoReady = false;
  let upskillingRing = null;
  let ventureExhaust = null;
  let exhaustPositions = null;
  let exhaustSeeds = null;

  function getCharOffsetX(idx = -1) {
    if (idx === 0) return isMobile() ? -0.35 : 1.35;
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
    posterTex.colorSpace = THREE.SRGBColorSpace;
    const depthTex = loader.load(slide.depth);

    let mainTex = posterTex;

    // Slide 0: Upskilling real VideoTexture (muted, loop, playsinline, poster fallback)
    if (slide.isVideo) {
      const video = document.createElement('video');
      video.src = isMobile() ? slide.mediaMobile : slide.mediaDesktop;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');
      video.preload = 'auto';
      video.crossOrigin = 'anonymous';
      upskillingVideo = video;

      const vTex = new THREE.VideoTexture(video);
      vTex.colorSpace = THREE.SRGBColorSpace;
      vTex.minFilter = THREE.LinearFilter;
      vTex.magFilter = THREE.LinearFilter;

      video.addEventListener('canplay', () => {
        upskillingVideoReady = true;
        mat.uniforms.uMap.value = vTex;
        video.play().catch(() => {});
      }, { once: true });
      video.play().catch(() => {});
    }

    const planeH = getCharHeight();
    const planeW = Math.min(planeH * slide.aspect, isMobile() ? 5.6 : 7.8);

    const mat = new THREE.ShaderMaterial({
      vertexShader: charVertexShader,
      fragmentShader: charFragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uMap: { value: mainTex },
        uDepth: { value: depthTex },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uTime: { value: 0 },
        uPhase: { value: idx * 1.37 },
        uOpacity: { value: idx === 0 ? 1 : 0 },
        uParallax: { value: slide.isVideo ? 0.014 : 0.028 },
        uAccent: { value: new THREE.Color(slide.accent) },
      },
    });

    const charMesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeH, 16, 16), mat);
    group.add(charMesh);

    // Soft accent glow plane behind the character
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      color: new THREE.Color(slide.accent),
      transparent: true,
      opacity: idx === 0 ? 0.34 : 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW * 1.55, planeH * 1.45), glowMat);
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
        color: new THREE.Color(slide.accent),
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      upskillingRing = new THREE.Points(rGeo, rMat);
      upskillingRing.rotation.x = 0.42;
      upskillingRing.rotation.z = -0.18;
      upskillingRing.position.set(0.15, -0.35, -0.15);
      group.add(upskillingRing);
    }

    // Venture Launchpad blue (#5AB4E5) exhaust particle plume
    if (slide.hasExhaust) {
      const exCount = isMobile() ? 140 : 280;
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
        color: new THREE.Color('#5AB4E5'),
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      ventureExhaust = new THREE.Points(exGeo, exMat);
      // Positioned near the rocket nozzle on right side of venture plane
      ventureExhaust.position.set(planeW * 0.17, -planeH * 0.34, 0.22);
      group.add(ventureExhaust);
    }

    scene.add(group);
    stageGroups.push({ group, charMesh, mat, glowMesh, glowMat, slide });
  });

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
    color: new THREE.Color(SLIDES[0].accent),
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ambientParticles = new THREE.Points(pGeo, pMat);
  scene.add(ambientParticles);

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
    currentDpr = Math.min(window.devicePixelRatio || 1, lowTier ? 1.0 : maxDpr);
    renderer.setPixelRatio(currentDpr);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const oy = getCharOffsetY();
    stageGroups.forEach((st, idx) => {
      st.group.position.x = getCharOffsetX(idx);
      st.group.position.y = oy;
      st.group.position.z = -idx * STEP_Z;
    });
  });

  // Pause rendering & video when tab hidden
  let isHidden = document.hidden;
  document.addEventListener('visibilitychange', () => {
    isHidden = document.hidden;
    if (upskillingVideo) {
      if (isHidden) upskillingVideo.pause();
      else if (scrollState.progress < 1.15) upskillingVideo.play().catch(() => {});
    }
  });

  // Adaptive quality step-down if FPS < 45
  let lowTier = false;
  let fpsFrames = 0;
  let fpsStart = performance.now();
  let lowFpsStreak = 0;

  let lastTime = performance.now();
  const tempColor = new THREE.Color();

  function animate(now) {
    requestAnimationFrame(animate);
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
          currentDpr = Math.min(currentDpr, 1.0);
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
      const visible = absD < 1.35;
      st.group.visible = visible;
      if (!visible) return;

      // Smooth fade curve
      const opacity = THREE.MathUtils.clamp(1.0 - Math.pow(absD / 0.92, 1.75), 0, 1);
      st.mat.uniforms.uOpacity.value = opacity;
      st.mat.uniforms.uTime.value = elapsed;
      st.mat.uniforms.uMouse.value.copy(smoothMouse);

      // 360° Y-axis spin-in as camera arrives (delta from -1 -> -0.15 lands at 0 rad),
      // and spins out gently as camera leaves (delta from +0.25 -> +1)
      let spinY = 0;
      if (delta < -0.12) {
        const tIn = THREE.MathUtils.clamp((delta + 0.95) / 0.83, 0, 1);
        const eased = 1 - Math.pow(1 - tIn, 3);
        spinY = -(1 - eased) * Math.PI * 2;
      } else if (delta > 0.22) {
        const tOut = THREE.MathUtils.clamp((delta - 0.22) / 0.78, 0, 1);
        spinY = Math.pow(tOut, 2) * Math.PI * 1.45;
      }

      // Add subtle pointer tilt when settled
      st.charMesh.rotation.y = spinY + smoothMouse.x * 0.14 * opacity;
      st.charMesh.rotation.x = -smoothMouse.y * 0.07 * opacity;

      const scale = 0.88 + 0.12 * opacity;
      st.charMesh.scale.setScalar(scale);

      st.glowMat.opacity = opacity * (0.28 + 0.07 * Math.sin(elapsed * 1.8 + idx));

      // Pause/resume Upskilling video based on visibility
      if (idx === 0 && upskillingVideo && upskillingVideoReady) {
        if (absD < 1.1 && upskillingVideo.paused) {
          upskillingVideo.play().catch(() => {});
        } else if (absD >= 1.1 && !upskillingVideo.paused) {
          upskillingVideo.pause();
        }
      }
    });

    // 7. Upskilling spinning particle ring
    if (upskillingRing && upskillingRing.visible) {
      upskillingRing.rotation.y = elapsed * 0.55;
      const upVis = THREE.MathUtils.clamp(1 - Math.abs(p) / 0.95, 0, 1);
      upskillingRing.material.opacity = upVis * 0.78;
    }

    // 8. Venture Launchpad blue (#5AB4E5) exhaust particle plume
    if (ventureExhaust && exhaustPositions && exhaustSeeds) {
      const vVis = THREE.MathUtils.clamp(1 - Math.abs(p - 7) / 0.95, 0, 1);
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
  }

  requestAnimationFrame(animate);
}
