const elements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

elements.forEach(el => observer.observe(el));

window.addEventListener("load", () => {
  const logo = document.getElementById("logo");
  const splash = document.getElementById("splash");

  // Step 1: expand animation
  setTimeout(() => {
    logo.classList.add("expand");
  }, 800);

  // Step 2: change text to full name
  setTimeout(() => {
    logo.textContent = "Hit The Apex";
    logo.dataset.text = "Hit The Apex";
  }, 1400);

  // Step 3: fade out splash (wait for user click)
  // setTimeout(() => {
  //   splash.classList.add("fade-out");
  // }, 2600);

  // Step 4: remove it completely (wait for user click)
  // setTimeout(() => {
  //   splash.style.display = "none";
  // }, 3400);
});

window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  const logo = document.getElementById("logo");

  const fonts = [
    "'Orbitron', sans-serif",
    "'Playfair Display', serif",
    "'Noto Sans JP', sans-serif",
    "'Noto Sans SC', sans-serif",
    "'Courier New', monospace"
  ];

  let i = 0;

  // 🔁 Font cycling phase
  const fontInterval = setInterval(() => {
    logo.style.fontFamily = fonts[i];
    i = (i + 1) % fonts.length;
  }, 120); // speed of glitch (lower = more chaotic)

  // Stop cycling after short burst
  setTimeout(() => {
    clearInterval(fontInterval);

    // lock final font (your Y2K style)
    logo.style.fontFamily = "'Orbitron', sans-serif";

    // Step 1: expand ABC
    logo.classList.add("expand");

  }, 1200);

  // Step 2: morph text
  setTimeout(() => {
    logo.textContent = "Hit The Apex";
    logo.dataset.text = "Hit The Apex";
  }, 1800);

  // Step 3: fade out splash (wait for user click)
  // setTimeout(() => {
  //   splash.style.opacity = 0;
  //   setTimeout(() => splash.style.display = "none", 1000);
  // }, 2800);
});

// Safely apply small random rotation when element exists
const _logoEl = document.getElementById("logo");
if (_logoEl) {
  _logoEl.style.transform = `rotate(${Math.random() * 2 - 1}deg)`;
}

// If an audio element and audio context exist, attach play resume handler
const _audioEl = document.getElementById("player");
if (_audioEl && window.ctx) {
  _audioEl.addEventListener('play', () => {
    if (window.ctx.state === 'suspended') window.ctx.resume();
  });
}

window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  const logo = document.getElementById("logo");
  const particlesContainer = document.getElementById("particles");

  const fonts = [
    "'Orbitron', sans-serif",
    "'Playfair Display', serif",
    "'Noto Sans JP', sans-serif",
    "'Noto Sans SC', sans-serif",
    "'Courier New', monospace"
  ];

  let i = 0;

  // 🔁 Font cycling phase
const fontInterval = setInterval(() => {
  logo.style.fontFamily = fonts[i];
  logo.style.opacity = Math.random() * 0.5 + 0.5; // flicker opacity
  logo.style.transform = `scale(${Math.random() * 0.15 + 0.9})`; // tiny random scale
  i = (i + 1) % fonts.length;
}, 120);

setTimeout(() => {
  clearInterval(fontInterval);
  logo.style.fontFamily = "'Orbitron', sans-serif";
  logo.style.opacity = 1;
  logo.style.transform = "scale(1)";
  logo.classList.add("expand");
}, 1200);

  // Step 2: Morph to full name
  setTimeout(() => {
    logo.textContent = "Hit The Apex";

    // 🔥 Spawn particles
    for (let j = 0; j < 30; j++) {
      const p = document.createElement("div");
      p.classList.add("particle");
      // random x/y displacement
      const x = (Math.random() - 0.5) * 300 + "px"; 
      const y = (Math.random() - 0.5) * 300 + "px"; 
      p.style.setProperty("--x", x);
      p.style.setProperty("--y", y);
      particlesContainer.appendChild(p);

      // remove particle after animation ends
      setTimeout(() => p.remove(), 1500); // slightly longer than splash
    }
  }, 1800);

  // Step 3: fade out splash (wait for user click)
  // setTimeout(() => {
  //   // tryPlaySplashSfx();
  //   splash.style.opacity = 0;
  //   setTimeout(() => splash.style.display = "none", 1000);
  // }, 2800);
});

const openSplashBtn = document.getElementById("open-btn");
const splashSfx = document.getElementById("splash-sfx");
const splash = document.getElementById("splash");
let splashLocked = true;

const splashGuard = setInterval(() => {
  if (!splashLocked || !splash) return;
  if (splash.style.display === "none") splash.style.display = "flex";
  if (splash.classList.contains("fade-out")) splash.classList.remove("fade-out");
  splash.style.opacity = "1";
}, 100);

if (openSplashBtn) {
  setTimeout(() => openSplashBtn.classList.add("visible"), 2200);
  openSplashBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    createLogoDatamosh();

    if (splashSfx) {
      splashSfx.currentTime = 0;
      splashSfx.play().catch(() => {});
    }

    splashLocked = false;
    clearInterval(splashGuard);
    openSplashBtn.disabled = true;
    openSplashBtn.classList.add("played");
    openSplashBtn.classList.remove("visible");

    finishSplashAfterAudio();
  });
}

function finishSplashAfterAudio() {
  const hideSplash = () => {
    if (!splash) {
      attachPageClickUnlock();
      return;
    }

  //    if (window.startMatrixRain) {
  //   window.startMatrixRain();
  // }

    splash.classList.add("fade-out");
    setTimeout(() => {
      splash.style.opacity = 0;
      //splash.style.display = "none";
      attachPageClickUnlock();
    }, 1000);
  };

  if (!splashSfx) {
    hideSplash();
    return;
  }

  if (splashSfx.readyState >= 2 && splashSfx.duration && !isNaN(splashSfx.duration)) {
    if (splashSfx.ended) {
      hideSplash();
      return;
    }

    splashSfx.addEventListener("ended", hideSplash, { once: true });
    setTimeout(hideSplash, (splashSfx.duration + 0.3) * 1000);
  } else {
    // fallback if audio metadata hasn't loaded yet
    setTimeout(hideSplash, 1600);
  }
}

function drawLine(color, width, blur) {
  c.lineWidth = width;
  c.strokeStyle = color;
  c.shadowBlur = blur;
  c.shadowColor = color;

  c.beginPath();
  let sliceWidth = canvas.width / bufferLength;
  let x = 0;

  for (let i = 0; i < bufferLength; i++) {
    let v = dataArray[i] / 128.0;
    let y = v * canvas.height / 2;

    if (i === 0) c.moveTo(x, y);
    else c.lineTo(x, y);

    x += sliceWidth;
  }

  c.stroke();
}

const deadzone = document.querySelector(".center-deadzone");
if (deadzone) {
  deadzone.addEventListener("mouseenter", () => {
    deadzone.classList.add("hovered");
    if (typeof typeTextGlitchStable === 'function') typeTextGlitchStable("NEOOOOOWWWWWWWWW");
  });

  deadzone.addEventListener("mouseleave", () => {
    deadzone.classList.remove("hovered");
  });
}



/* -----------------------------
   AUDIO, HOVER TEXT, OSCILLOSCOPE
------------------------------ */

const audio = document.getElementById("player");
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
if (!window.ctx && AudioContextClass) {
  window.ctx = new AudioContextClass();
}
const ctx = window.ctx;

const analyser = ctx ? ctx.createAnalyser() : null;
if (analyser) analyser.fftSize = 2048;

const audioToggle = document.getElementById("audio-toggle");
function updateAudioToggle() {
  if (!audioToggle || !audio) return;

  const isPlaying = audio && !audio.paused && !audio.ended;
  audioToggle.classList.toggle("playing", isPlaying);
  audioToggle.querySelector(".icon").textContent = isPlaying ? "▌▌" : "▶";
  audioToggle.querySelector(".label").textContent = isPlaying ? "PAUSE" : "PLAY";
}

audioToggle?.addEventListener("click", () => {
  if (!audio) return;
  if (!audio.src) return;

  if (audio.paused || audio.ended) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
  updateAudioToggle();
});

audio?.addEventListener("play", updateAudioToggle);
audio?.addEventListener("pause", updateAudioToggle);
audio?.addEventListener("ended", updateAudioToggle);

const bufferLength = analyser ? analyser.fftSize : 1024;
const dataArray = new Uint8Array(bufferLength);

let source = null;
if (audio && ctx) {
  try {
    source = ctx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(ctx.destination);
  } catch (e) {
    // creating MediaElementSource twice throws; ignore if already connected
  }
}

const zones = document.querySelectorAll(".music-zone");
const heroText = document.getElementById("hero-text");
let currentZone = null;
let currentSong = "";
let pageReady = false;
let typingTimeouts = [];

const glitchChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{};:'\",.<>/?\\|";

function clearHeroText() {
  typingTimeouts.forEach(t => clearTimeout(t));
  typingTimeouts = [];
  if (heroText) heroText.innerHTML = "";
}

function typeTextGlitchStable(text) {
  if (!heroText) return;
  clearHeroText();

  const spans = text.split("").map(char => {
    const span = document.createElement("span");
    span.textContent = "M";
    heroText.appendChild(span);
    return span;
  });

  spans.forEach((span, idx) => {
    const finalChar = text[idx];
    const flickers = Math.floor(Math.random() * 3) + 2;

    function flicker(j) {
      if (j < flickers) {
        span.textContent = glitchChars[Math.floor(Math.random() * glitchChars.length)];
        typingTimeouts.push(setTimeout(() => flicker(j + 1), 50));
      } else {
        span.textContent = finalChar;
      }
    }

    typingTimeouts.push(setTimeout(() => flicker(0), idx * 80));
  });
}

/* function prepareSplashSfx() {
  const splashSfx = document.getElementById("splash-sfx");
  if (!splashSfx) return;

  const source = splashSfx.dataset.src;
  if (source && splashSfx.src !== source) {
    splashSfx.src = source;
  }

  splashSfx.muted = true;
  splashSfx.volume = 0;
  splashSfx.play().catch(() => {});
}

function tryPlaySplashSfx() {
  const splashSfx = document.getElementById("splash-sfx");
  if (!splashSfx) return;

  const source = splashSfx.dataset.src;
  if (source && splashSfx.src !== source) {
    splashSfx.src = source;
  }

  splashSfx.currentTime = 0;
  splashSfx.muted = false;
  splashSfx.volume = 0.75;
  splashSfx.play().catch(() => {
    const replayOnGesture = () => {
      splashSfx.play().catch(() => {});
      document.body.removeEventListener("click", replayOnGesture);
      document.body.removeEventListener("keydown", replayOnGesture);
    };

    document.body.addEventListener("click", replayOnGesture, { once: true });
    document.body.addEventListener("keydown", replayOnGesture, { once: true });
  });
}

window.addEventListener("load", prepareSplashSfx);
*/

function createLogoDatamosh() {
  const logo = document.getElementById("logo");
  if (!logo) return;

  const text = logo.dataset.text || logo.textContent.trim() || "Hit The Apex";
  logo.dataset.text = text;
  logo.classList.add("datamosh");
  logo.innerHTML = "";

  const sizingText = document.createElement("span");
  sizingText.className = "slice-size";
  sizingText.textContent = text;
  logo.appendChild(sizingText);

  const slices = 48;
  const staticCount = Math.min(0,Math.max(6, Math.round(slices * 0.18)));
  const staticIndices = new Set();
  while (staticIndices.size < staticCount) {
    staticIndices.add(Math.floor(Math.random() * slices));
  }

  for (let i = 0; i < slices; i++) {
    const slice = document.createElement("span");
    slice.className = "slice";
    slice.style.setProperty("--slice-index", i);
    slice.style.setProperty("--slice-count", slices);

    const isStatic = staticIndices.has(i);
    if (isStatic) {
      slice.classList.add("slice-static");
      slice.style.setProperty("--delay", "0s");
      slice.style.setProperty("--duration", "0s");
      slice.style.setProperty("--fall-length", "0px");
      slice.style.setProperty("--x-offset", "0px");
      slice.style.setProperty("--skew", "0deg");
    } else {
      slice.style.setProperty("--delay", `${(Math.random() * 1.8).toFixed(3)}s`);
      slice.style.setProperty("--duration", `${(2.4 + Math.random() * 0.9).toFixed(3)}s`);
      slice.style.setProperty("--fall-length", `${Math.round(40 + Math.random() * 55)}px`);
      slice.style.setProperty("--x-offset", `${(Math.random() * 14 - 7).toFixed(2)}px`);
      slice.style.setProperty("--skew", `${(Math.random() * 18 - 9).toFixed(2)}deg`);
    }

    const layers = isStatic ? [
      { className: "main-line", text: text }
    ] : [
      { className: "main-line", text: text },
      {
        className: "glitch-copy",
        text: text,
        style: {
          transform: `translate(${randomRange(-4, 4)}px, ${randomRange(-2, 2)}px)`,
          opacity: "0.56"
        }
      },
      {
        className: "ghost-copy",
        text: text,
        style: {
          transform: `translate(${randomRange(-8, 8)}px, ${randomRange(-4, 4)}px)`,
          opacity: "0.30"
        }
      },
      {
        className: "ghost-copy",
        text: text,
        style: {
          transform: `translate(${randomRange(-14, 14)}px, ${randomRange(-6, 6)}px) scale(0.98)`,
          opacity: "0.18"
        }
      }
    ];

    layers.forEach(layer => {
      const line = document.createElement("span");
      if (layer.className) line.className = layer.className;
      line.textContent = layer.text;
      if (layer.style) {
        Object.entries(layer.style).forEach(([key, value]) => {
          line.style[key] = value;
        });
      }
      slice.appendChild(line);
    });

    logo.appendChild(slice);
  }

  function randomRange(min, max) {
    return Math.round((Math.random() * (max - min) + min) * 10) / 10;
  }
}

function unlockAudio() {
  if (ctx && ctx.state === "suspended") {
    ctx.resume();
  }
}

function enablePageReady() {
  if (pageReady) return;
  pageReady = true;
  unlockAudio();
}

let pageClickListener = null;
function attachPageClickUnlock() {
  if (pageReady || pageClickListener) return;
  pageClickListener = () => {
    enablePageReady();
    pageClickListener = null;
  };
  document.body.addEventListener("click", pageClickListener, { once: true });
}


const videoBackground = document.querySelector('.video-background');
const backgroundToggle = document.getElementById('background-toggle');
let videoEnabled = true;

if (backgroundToggle) {
  backgroundToggle.addEventListener('click', () => {
    videoEnabled = !videoEnabled;
    if (videoBackground) {
      videoBackground.classList.toggle('hide', !videoEnabled);
    }
    document.body.style.background = videoEnabled ? 'linear-gradient(120deg, #0a0a0a, #111111)' : '#000';
    backgroundToggle.textContent = videoEnabled ? 'Hide video' : 'Show video';
  });
}

const finalSignalEffect =
    document.querySelector(".final-signal-effect");

// finalSignalEffect.classList.add("active");

zones.forEach(zone => {
  zone.addEventListener("mouseenter", () => {

    const song = zone.dataset.song;
    const start = parseFloat(zone.dataset.start || 0);
    const message = zone.dataset.message || "NEOOOOOWWWWWWWWW";

    zones.forEach(z => z.classList.remove("active"));
    zone.classList.add("active");

    const effect = zone.dataset.effect;
    console.log(effect);

  switch(effect) {

    case "pump":
      console.log("activating pump effect");
        document
            .querySelector(".pump-it-up-effect")
            ?.classList.add("active");

           document
        .querySelector(".pump-it-up-scroll")
        ?.classList.add("active");  
        break;

    case "movin":
        document
            .querySelector(".keep-it-movin-effect")
            ?.classList.add("active");
        break;

    case "signal":
        finalSignalEffect?.classList.add("active");
        break;

    case "matrix":
      document
            .querySelector(".acid-bath-wrapper")
            ?.classList.add("active");
        startMatrixRain();
        break;
}
    
    // if (zone.dataset.effect === "matrix") {
    //   window.startMatrixRain?.();
    // }

    typeTextGlitchStable(message);
    if (!pageReady) return;

    unlockAudio();

    if (audio && song) {
      const sameZone = currentZone === zone;
      const sameSong = currentSong === song || audio.src.endsWith(song);

      if (sameZone && !audio.paused && !audio.ended) {
        currentZone = zone;
        return;
      }

      if (!sameSong) {
        audio.src = song;
        currentSong = song;
      }

      if (!sameZone || audio.paused || audio.ended) {
        audio.currentTime = start;
      }

      audio.play().catch(() => {});
      currentZone = zone;
    }
  });

 zone.addEventListener("mouseleave", () => {

    const effect = zone.dataset.effect;

switch(effect) {

    case "pump":
        document
            .querySelector(".pump-it-up-effect")
            ?.classList.remove("active");

            document
        .querySelector(".pump-it-up-scroll")
        ?.classList.remove("active");
        break;

    case "movin":
        document
            .querySelector(".keep-it-movin-effect")
            ?.classList.remove("active");
        break;

    case "signal":
        finalSignalEffect?.classList.remove("active");
        break;

    case "matrix":
      document
            .querySelector(".acid-bath-wrapper")
            ?.classList.remove("active");
        stopMatrixRain();
        break;
}

    zone.classList.remove("active");
    typeTextGlitchStable("NEOOOOOWWWWWWWWW");
  });
});



/* Oscilloscope & glow */
const canvas = document.getElementById("oscilloscope");
const c = canvas ? canvas.getContext("2d") : null;
const wrapper = document.querySelector(".scope-wrapper");

function resize() {
  if (!canvas || !wrapper) return;
  canvas.width = wrapper.clientWidth;
  canvas.height = wrapper.clientHeight;
}

function isAudioPlaying() {
  return audio && !audio.paused && !audio.ended && audio.readyState > 2;
}

resize();
window.addEventListener("resize", resize);

function draw() {
  requestAnimationFrame(draw);
  if (!analyser || !c || !canvas) return;

  if (isAudioPlaying()) {
    analyser.getByteTimeDomainData(dataArray);
  } else {
    dataArray.fill(128);
  }

  c.globalCompositeOperation = "source-over";
  c.clearRect(0, 0, canvas.width, canvas.height);

  c.beginPath();
  let sliceWidth = canvas.width / bufferLength;
  let x = 0;

  for (let i = 0; i < bufferLength; i++) {
    let v = dataArray[i] / 128.0;
    let y = v * canvas.height / 2;

    if (i === 0) c.moveTo(x, y);
    else c.lineTo(x, y);

    x += sliceWidth;
  }

  c.lineWidth = 2;
  c.strokeStyle = "rgba(0,255,200,0.9)";
  c.shadowBlur = 10;
  c.shadowColor = "rgba(0,255,200,0.6)";
  c.stroke();
}

draw();

const eqCanvas = document.getElementById("eq-visualizer");
const eqCtx = eqCanvas ? eqCanvas.getContext("2d") : null;
const eqBins = 28;
const eqFreqData = new Uint8Array(analyser ? analyser.frequencyBinCount : 2048);

function resizeEQ() {
  if (!eqCanvas) return;
  eqCanvas.width = eqCanvas.offsetWidth;
  eqCanvas.height = eqCanvas.offsetHeight;
}

resizeEQ();
window.addEventListener("resize", resizeEQ);

function drawEQ() {
  requestAnimationFrame(drawEQ);
  if (!analyser || !eqCtx || !eqCanvas) return;

  if (isAudioPlaying()) {
    analyser.getByteFrequencyData(eqFreqData);
  } else {
    eqFreqData.fill(0);
  }

  eqCtx.clearRect(0, 0, eqCanvas.width, eqCanvas.height);
  eqCtx.globalCompositeOperation = "source-over";
  eqCtx.lineJoin = "round";

  const centerX = eqCanvas.width / 2;
  const centerY = eqCanvas.height / 2;
  const baseRadius = Math.min(eqCanvas.width, eqCanvas.height) / 2 - 95;
  const barMaxLength = 90;
  const innerBand = 12;
  const totalAngle = Math.PI * 2;
  const angleStep = totalAngle / eqBins;
  const segmentWidth = angleStep * 1.25;
  const freqBinSize = Math.floor(eqFreqData.length / eqBins);

  const masterAvg = eqFreqData.reduce((sum, value) => sum + value, 0) / (eqFreqData.length * 255);
  const centerPulse = 1 + masterAvg * 10;

  for (let i = 0; i < eqBins; i++) {
    let sum = 0;
    for (let j = 0; j < freqBinSize; j++) {
      sum += eqFreqData[i * freqBinSize + j];
    }
    const avg = sum / freqBinSize / 255;
    const barLength = avg * barMaxLength;

    const segmentCenter = -Math.PI / 2 + angleStep * i;
    const startAngle = segmentCenter - segmentWidth / 2;
    const endAngle = segmentCenter + segmentWidth / 2;
    const innerRadius = baseRadius + innerBand;

     //const hue = 185 + i * 6;
     const alpha = 0.82 - (i / eqBins) * 0.18;
    // eqCtx.fillStyle = `hsla(${hue}, 94%, 70%)`;
   //  eqCtx.shadowBlur = 14;
   //  eqCtx.shadowColor = `hsla(${hue + 20}, 45%, 75%, 0.28)`;
    //const hue = 210 + Math.sin(i * 0.25) * 35;
    //const sat = 38 + Math.sin(i * 0.18) * 12;
    //const light = 72 + Math.sin(i * 0.22) * 8;
    //const alpha = 0.82 - (i / eqBins) * 0.16;
    //eqCtx.fillStyle = `hsla(${hue}, ${sat}%, ${light}%, ${alpha})`;
    //eqCtx.shadowBlur = 18;
    //eqCtx.shadowColor = `hsla(${hue + 25}, 45%, 78%, 0.22)`;
    eqCtx.globalCompositeOperation = "soft-light";
    eqCtx.strokeStyle = "rgba(255,255,255,0.35)";
    eqCtx.lineWidth = 0;
const t = i / eqBins;

const hue = 215 + t * 35;
const sat = 24;
const light = 68 + t * 10;

eqCtx.fillStyle = `hsla(${hue}, ${sat}%, ${light}%, 0.96)`;

eqCtx.shadowBlur = 6;
eqCtx.shadowColor = `hsla(${hue}, 30%, 70%, 0.10)`;

eqCtx.shadowBlur = 6;
eqCtx.shadowColor = "rgba(140,160,200,0.12)";

    eqCtx.beginPath();
    const steps = 16;
    for (let step = 0; step <= steps; step++) {
      const t = step / steps;
      const angle = startAngle + (endAngle - startAngle) * t;
      const profile = Math.pow(Math.sin(Math.PI * t), 0.86);
      const radius = innerRadius + barLength * profile;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      if (step === 0) eqCtx.moveTo(x, y);
      else eqCtx.lineTo(x, y);
    }

    for (let step = steps; step >= 0; step--) {
      const t = step / steps;
      const angle = startAngle + (endAngle - startAngle) * t;
      const radius = innerRadius;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      eqCtx.lineTo(x, y);
    }

    eqCtx.closePath();
    eqCtx.fill();
  }

  // subtle center pulse behind the arcs
  if (masterAvg > 0) {
    const glowRadius = 22 + centerPulse * 8;
    const gradient = eqCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowRadius);
    gradient.addColorStop(0, `rgba(0,255,200,${0.28 + masterAvg * 0.22})`);
    gradient.addColorStop(0.8, 'rgba(0,255,200,0)');
    eqCtx.fillStyle = gradient;
    eqCtx.beginPath();
    eqCtx.arc(centerX, centerY, glowRadius, 0, Math.PI * 2);
    eqCtx.fill();
  }

  // subtle base ring behind the arcs
  eqCtx.shadowBlur = 0;
  eqCtx.strokeStyle = "rgba(0,255,200,0.16)";
  eqCtx.lineWidth = 2;
  eqCtx.beginPath();
  eqCtx.arc(centerX, centerY, baseRadius + innerBand + 4, 0, Math.PI * 2);
  eqCtx.stroke();
}

drawEQ();

let bassSmoothed = 0;
let previousBass = 0;
let kickEnvelope = 0;
let deadzoneGlow = 0;
function getBassEnergy() {
  if (!analyser || !isAudioPlaying()) return 0;
  analyser.getByteFrequencyData(dataArray);
  let sum = 0;
  const bassLimit = Math.min(30, dataArray.length);
  for (let i = 0; i < bassLimit; i++) sum += dataArray[i];
  return sum / bassLimit / 255;
}

const header = document.querySelector(".mid-header");
function updateGlow() {
  requestAnimationFrame(updateGlow);
  const bass = getBassEnergy();
  const attack = 0.6;
  const decay = 0.12;

  if (bass > bassSmoothed) bassSmoothed += (bass - bassSmoothed) * attack;
  else bassSmoothed += (bass - bassSmoothed) * decay;

  const intensity = 12 + bassSmoothed * 420;
  const opacity = 0.18 + bassSmoothed * 0.8;
  if (header) {
    header.style.textShadow =
      `0 0 ${intensity}px rgba(0,255,200,${opacity}), ` +
      `0 0 ${Math.round(intensity * 1.4)}px rgba(0,255,255,${Math.min(0.35, opacity * 0.7)}), ` +
      `0 0 ${Math.round(intensity * 2)}px rgba(0,255,255,0.18)`;

    const now = performance.now();
    const kickDelta = Math.max(0, bass - previousBass);
    previousBass = bass;

    // sharper transient on kick, quicker tail decay
    kickEnvelope = Math.max(kickEnvelope, kickDelta * 6);
    kickEnvelope *= 0.6;
    kickEnvelope = Math.max(0, Math.min(1, kickEnvelope));

    const beatStrength = kickEnvelope * 18;
    const beatX = Math.sin(now / 170) * beatStrength;
    const beatY = Math.cos(now / 220) * beatStrength * 0.65;
    const scale = 1 + kickEnvelope * 0.22;

    header.style.setProperty('--beat-x', `${beatX}px`);
    header.style.setProperty('--beat-y', `${beatY}px`);
    header.style.setProperty('--beat-scale', `${scale}`);

    deadzoneGlow = Math.max(deadzoneGlow, kickEnvelope * 1.05);
    deadzoneGlow *= 0.7;
    deadzoneGlow = Math.max(0, deadzoneGlow);
    if (deadzone) {
      deadzone.style.setProperty('--deadzone-glow', `${deadzoneGlow}`);
    }
  }
}6

updateGlow();


// SVG path animation
const textPath = document.getElementById("pump-text");
let offset = 0;

function animate_pump_text() {
    offset -= 0.12; // speed
   if (offset < -100) {
        offset += 100;
    }
    // SVG textPath supports values beyond 0–100%
    // so the text continuously wraps around the path.
    textPath.setAttribute("startOffset", offset + "%");

    requestAnimationFrame(animate_pump_text);
}

animate_pump_text();

/* -----------------------------
   MATRIX RAIN
------------------------------ */
window.startMatrixRain = () => {
    matrixActive = true;
};
const matrixCanvas = document.getElementById("matrix");

if (matrixCanvas) {
    const matrixCtx = matrixCanvas.getContext("2d");

    const chars =
        " アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const letters = chars.split("");
    const fontSize = 16;

    let columns = 0;
    let drops = [];
    let matrixActive = false;
    

    function resizeMatrix() {
        // matrixCanvas.width = window.innerWidth;
        // matrixCanvas.height = window.innerHeight;
        matrixCanvas.width =
    matrixCanvas.parentElement.clientWidth;

matrixCanvas.height =
    matrixCanvas.parentElement.clientHeight;
        console.log(columns);

        columns = Math.floor(matrixCanvas.width / fontSize);
        drops = [];

        for (let i = 0; i < columns; i++) {
            drops[i] = Math.floor(
                Math.random() * matrixCanvas.height / fontSize
            );
        }
    }

    resizeMatrix();

    function drawMatrix() {
      // console.log("drawing matrix");
        if (!matrixActive) {
            requestAnimationFrame(drawMatrix);
            return;
        }

        // Transparent fade so the GT4 video shows through
        matrixCtx.fillStyle = "rgba(0,0,0,0.003)";
        matrixCtx.fillRect(
            0,
            0,
            matrixCanvas.width,
            matrixCanvas.height
        );

        matrixCtx.fillStyle = "#00ff41";
        matrixCtx.font = `${fontSize}px monospace`;

        matrixCtx.shadowBlur = 8;
        matrixCtx.shadowColor = "#00ff41";

        for (let i = 0; i < drops.length; i++) {
            const text =
                letters[Math.floor(Math.random() * letters.length)];

            const x = i * fontSize;
            const y = drops[i] * fontSize;

            matrixCtx.fillText(text, x, y);

            if (
                y > matrixCanvas.height &&
                Math.random() > 0.975
            ) {
                drops[i] = 0;
            }

            drops[i]++;
        }

        requestAnimationFrame(drawMatrix);
    }

    drawMatrix();

    window.addEventListener("resize", resizeMatrix);

    // make globally accessible so splash can start it
    window.startMatrixRain = () => {
        matrixActive = true;
    };

    window.addEventListener("resize", resizeMatrix);

window.startMatrixRain = () => {
    matrixActive = true;
};

window.stopMatrixRain = () => {

    matrixActive = false;

    setTimeout(() => {
        matrixCtx.clearRect(
            0,
            0,
            matrixCanvas.width,
            matrixCanvas.height
        );
    }, 500);
};
}