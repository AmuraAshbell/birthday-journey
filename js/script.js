/* =========================================================
   A BIRTHDAY STORY WRITTEN FOR YOU
   ---------------------------------------------------------
   1) PERSONALIZE EVERYTHING in the CONFIG object below.
   2) The rest of the file is the engine — you can leave it.
   ========================================================= */

/* ===================== EDIT EVERYTHING HERE ===================== */
const CONFIG = {
  // EDIT NAMES + AGE
  herName: "Shofiah",
  myName:  "Zidan",
  age: 18,

  // EDIT MUSIC PATH (put your mp3 in assets/audio/)
  musicPath: "assets/audio/our-song.mp3",

  // Cinematic intro (the last line is the big reveal)
  introLines: [
    "Some stories are written in books...",
    "Some are written in memories.",
    "And somehow...",
    "Ours became my favorite story. ❤️"
  ],

  // CHAPTER I
  chapter1: {
    quote: "Before all of this became a story, there was simply a moment where our paths crossed.",
    text:  "I didn't know then that an ordinary day was about to become the first page of my favorite chapter.\n\nEDIT THIS: write how you first met, in your own words."
  },

  // CHAPTER II — EDIT MEMORY DATA HERE (add or remove items freely)
  memories: [
    { photo: "assets/images/memory-1.jpg", date: "14 Feb 2023", title: "Our first coffee",   text: "EDIT: Tell the story of this moment. What did you feel? What made you laugh?" },
    { photo: "assets/images/memory-2.jpg", date: "02 Apr 2023", title: "That long walk",     text: "EDIT: A memory you never want to forget." },
    { photo: "assets/images/memory-3.jpg", date: "20 Jun 2023", title: "The rainy day",      text: "EDIT: A memory you never want to forget." },
    { photo: "assets/images/memory-4.jpg", date: "11 Sep 2023", title: "Your favorite place", text: "EDIT: A memory you never want to forget." },
    { photo: "assets/images/memory-5.jpg", date: "25 Dec 2023", title: "Our first holiday",  text: "EDIT: A memory you never want to forget." },
    { photo: "assets/images/memory-6.jpg", date: "Last month",  title: "Just us",            text: "EDIT: A memory you never want to forget." }
  ],

  // CHAPTER III — TIMELINE
  timeline: [
    { date: "01 Jan 2023", title: "The day we met",              text: "EDIT: What happened, what you were wearing, what you thought." },
    { date: "03 Jan 2023", title: "Our first conversation",      text: "EDIT: The first thing we talked about." },
    { date: "14 Feb 2023", title: "The day we became official",  text: "EDIT: The moment everything changed." },
    { date: "A special date", title: "A day I still smile about", text: "EDIT: A special memory." },
    { date: "A random day", title: "A funny moment",              text: "EDIT: The time we couldn't stop laughing." },
    { date: "Today",       title: "Today",                       text: "Today is your day, and I get to celebrate you." }
  ],

  // CHAPTER IV — 10+ REASONS (short = on the folded paper, long = when unfolded)
  reasons: [
    { short: "The way your smile makes everything feel okay.", long: "EDIT: Write the longer message for this reason." },
    { short: "How you laugh at your own jokes.",               long: "EDIT: Write the longer message for this reason." },
    { short: "Your kindness, even when no one is watching.",   long: "EDIT: Write the longer message for this reason." },
    { short: "The way you listen.",                            long: "EDIT: Write the longer message for this reason." },
    { short: "How safe I feel next to you.",                   long: "EDIT: Write the longer message for this reason." },
    { short: "Your voice in the morning.",                     long: "EDIT: Write the longer message for this reason." },
    { short: "How you care about the little things.",          long: "EDIT: Write the longer message for this reason." },
    { short: "Your strength, quiet and real.",                 long: "EDIT: Write the longer message for this reason." },
    { short: "The way you make ordinary days special.",        long: "EDIT: Write the longer message for this reason." },
    { short: "Simply, that you are you.",                      long: "EDIT: Write the longer message for this reason." }
  ],

  // CHAPTER V — THE LETTER (names are added automatically)
  letter: {
    personal:  "EDIT: Personal message. Start from the heart, there's no wrong way to begin.",
    emotional: "EDIT: Emotional message. Tell her what she truly means to you.",
    thanks:    "EDIT: Thank-you message. What are you grateful to her for?",
    birthday:  "Happy Birthday. EDIT: Your birthday wish for her."
  },

  // CHAPTER VI — THE SURPRISE. Leave any item as "" to hide it.
  surprise: {
    title:   "For you, my love",
    message: "EDIT: Your special message.",
    image:   "",                                 // e.g. "assets/images/surprise.jpg"
    video:   "assets/video/surprise.mp4",        // hidden automatically if the file is missing
    invitation: { title: "A date with me", when: "Saturday, 7:00 PM", where: "A place I picked just for you", note: "EDIT: Say yes?" },
    gift: { label: "Open your digital gift", url: "" }   // e.g. a link to a playlist, voucher, ticket
  },

  // CHAPTER VII — FINAL MESSAGE (5 paragraphs: gratitude, joy, meaning, future, us)
  finalMessage: [
    "EDIT: How grateful I am that you exist.",
    "EDIT: How happy I am to know you.",
    "EDIT: How meaningful you are to me.",
    "EDIT: My hope for your future.",
    "EDIT: My hope that we keep creating memories together."
  ],

  // Last cinematic moment (above the closed book)
  closing: ["I love you.", "Today. Tomorrow.", "And every chapter after this. ❤️"]
};
/* =================== END OF EDITABLE SECTION =================== */


/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
if ((navigator.hardwareConcurrency || 4) <= 4) document.documentElement.classList.add("low");   // calmer grain on weaker phones
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
const head = (n, t) => `<header class="chead"><small>Chapter ${ROMAN[n - 1]}</small><h2>${t}</h2><i class="rule"></i></header>`;

// A missing photo never breaks the page: the pink placeholder shows instead.
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.style.display = "none"; }, true);

/* ---------------- particles & hearts ---------------- */
const fx = (() => {
  const c = $("#fx"), ctx = c.getContext("2d");
  const low = (navigator.hardwareConcurrency || 4) <= 4 || innerWidth < 500;
  const dust = [], extra = [];
  let W, H, hearts = false, lastHeart = 0, paused = false;

  function resize() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  const mk = () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.7 + .4,
    vx: (Math.random() - .5) * .15, vy: -(Math.random() * .25 + .05), a: Math.random() * .5 + .2, t: Math.random() * 6 });
  function heart(x, y, s) {
    ctx.beginPath(); ctx.moveTo(x, y + s * .3);
    ctx.bezierCurveTo(x, y - s * .3, x - s, y - s * .3, x - s, y + s * .3);
    ctx.bezierCurveTo(x - s, y + s * .8, x, y + s, x, y + s * 1.3);
    ctx.bezierCurveTo(x, y + s, x + s, y + s * .8, x + s, y + s * .3);
    ctx.bezierCurveTo(x + s, y - s * .3, x, y - s * .3, x, y + s * .3); ctx.fill();
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (paused) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of dust) {
      p.x += p.vx; p.y += p.vy; p.t += .02;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      ctx.fillStyle = `rgba(236,208,150,${p.a * (.55 + .45 * Math.sin(p.t))})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    if (hearts && now - lastHeart > 520 && extra.length < 40) {
      lastHeart = now;
      extra.push({ x: Math.random() * W, y: H + 20, vx: 0, vy: -(Math.random() * .7 + .5), s: Math.random() * 6 + 5, life: 1, heart: true, sw: Math.random() * 6 });
    }
    for (let i = extra.length - 1; i >= 0; i--) {
      const p = extra[i];
      p.y += p.vy; p.x += p.vx + (p.heart ? Math.sin(now / 900 + p.sw) * .4 : 0);
      if (!p.heart) { p.vy += .05; p.life -= .014; } else p.life = Math.min(1, p.life) * (p.y < H * .12 ? .96 : 1);
      if (p.life <= .02 || p.y < -30) { extra.splice(i, 1); continue; }
      ctx.fillStyle = p.heart ? `rgba(201,120,135,${.55 * p.life})` : `rgba(240,210,140,${p.life})`;
      p.heart ? heart(p.x, p.y, p.s) : (ctx.beginPath(), ctx.arc(p.x, p.y, p.s, 0, 6.283), ctx.fill());
    }
  }
  resize(); addEventListener("resize", resize);
  for (let i = 0; i < (low ? 24 : 44); i++) dust.push(mk());
  document.addEventListener("visibilitychange", () => paused = document.hidden);
  requestAnimationFrame(frame);
  return {
    hearts: on => hearts = on,
    burst(x, y) {
      for (let i = 0; i < (low ? 26 : 44); i++) {
        const a = Math.random() * 6.283, v = Math.random() * 3 + 1;
        extra.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, s: Math.random() * 2.2 + .8, life: 1 });
      }
    }
  };
})();

/* ---------------- page templates ---------------- */
const L = CONFIG.letter, S = CONFIG.surprise;
const pages = [];

// 0 — COVER
pages.push(`<div class="cover-frame"><p class="c-orn">✦</p><h1>Our Story</h1><i class="c-rule"></i>
  <p>A little journey made especially for you.</p><p class="c-orn">❤</p></div>`);

// 1 — CHAPTER I
pages.push(`<div class="page">${head(1, "The Beginning")}
  <p class="quote">“${esc(CONFIG.chapter1.quote)}”</p>
  <p class="body-text">${esc(CONFIG.chapter1.text)}</p>
  <button class="turn" data-act="next">Turn the page →</button></div>`);

// 2 — CHAPTER II (polaroids)
pages.push(`<div class="page">${head(2, "The Moments I Never Want To Forget")}
  <div class="scrap">${CONFIG.memories.map((m, i) => `
    <button class="polaroid" data-act="memory" data-i="${i}" style="--r:${[-3, 2.5, -1.5, 3, -2.5, 1.5][i % 6]}deg">
      <span class="ph"><img src="${esc(m.photo)}" alt="${esc(m.title)}" loading="lazy"></span>
      <span class="cap">${esc(m.title)}<small>${esc(m.date)}</small></span></button>`).join("")}</div>
  <span class="tapnote">tap a photo to hold the memory</span></div>`);

// 3 — CHAPTER III (timeline)
pages.push(`<div class="page">${head(3, "A Story Written Over Time")}
  <div class="tl">${CONFIG.timeline.map((t, i) => `
    <button class="tl-item" data-act="tl" data-i="${i}"><span class="d">${esc(t.date)}</span><b>${esc(t.title)}</b></button>`).join("")}</div>
  <span class="tapnote">tap a date to remember it</span></div>`);

// 4 — CHAPTER IV (folded notes)
pages.push(`<div class="page">${head(4, "A Few Of The Infinite Reasons")}
  <div class="notes">${CONFIG.reasons.map((r, i) => `
    <button class="note" data-act="note" style="--r:${(i % 2 ? 1 : -1) * (.5 + (i % 3) * .4)}deg">
      <span class="n-short">${esc(r.short)}</span><span class="n-wrap"><span class="n-long">${esc(r.long)}</span></span></button>`).join("")}</div></div>`);

// 5 — CHAPTER V (envelope)
pages.push(`<div class="page">${head(5, "A Letter From My Heart")}
  <p class="quote">“There’s something I’ve been wanting to tell you.”</p>
  <button class="env" id="env" data-act="envelope" aria-label="Open the letter">
    <i class="env-back"></i><i class="env-paper"></i><i class="env-front"></i><i class="env-flap"></i><i class="seal">❤</i></button>
  <span class="tapnote">tap the envelope</span></div>`);

// 6 — CHAPTER VI (gift)
pages.push(`<div class="page">${head(6, "One More Surprise")}
  <p class="quote">“But wait... this journey isn’t over yet.”</p>
  <button class="gift" id="gift" data-act="gift" aria-label="Open the gift"><i class="g-box"></i><i class="g-lid"></i></button>
  <span class="tapnote">tap the gift</span></div>`);

// 7 — CHAPTER VII (finale page)
pages.push(`<div class="page final" id="finalPage">${head(7, "The Reason For This Journey")}
  <h3 class="hb p" style="--d:.6s">Happy Birthday, My Love. ❤️</h3>
  ${CONFIG.finalMessage.map((t, i) => `<p class="p" style="--d:${2.2 + i * 1.6}s">${esc(t)}</p>`).join("")}
  <div class="cwrap p" style="--d:${2.4 + CONFIG.finalMessage.length * 1.6}s"><button class="close" data-act="close">Close the book</button></div></div>`);

/* ---------------- book engine ---------------- */
const book = $("#book"), N = pages.length, leaves = [];
let p = 0, busy = false, closing = false;

pages.forEach((html, i) => {
  const leaf = document.createElement("div");
  leaf.className = "leaf";
  leaf.innerHTML = `<div class="bend"><div class="face front ${i === 0 ? "cover" : ""}" ${i === 0 ? 'data-act="next"' : ""}>${html}<i class="shd"></i></div>
                    <div class="face back ${i === 0 ? "endpaper" : ""}"><span class="folio">${i === 0 ? "" : "✦"}</span></div></div>`;
  book.appendChild(leaf); leaves.push(leaf);
});

function layout() {
  leaves.forEach((l, i) => {
    const f = i < p;
    l.classList.toggle("flipped", f);
    l.style.zIndex = f ? N + i : N - i;   // keeps the stack order right while pages turn
    l.classList.toggle("far", i < p - 2 || i > p + 1);   // pages far from the reader are not drawn
    l.inert = i !== p;                     // only the visible page can be focused or tapped
  });
  book.classList.toggle("open", p > 0);
  $("#prev").disabled = p === 0;
  $("#next").disabled = p === N - 1;
  $("#pageNo").textContent = p === 0 ? "" : `${p} / ${N - 1}`;
  $("#nav").classList.toggle("hidden", p === 0 || closing);
  if (p > 0) $("#hint").classList.remove("on");
  $("#finalPage").classList.toggle("show", p === N - 1);
}

function flip(i, flipped) {        // turn one leaf
  const leaf = leaves[i];
  p = flipped ? i + 1 : i;
  const under = leaves[i + 1];
  leaf.classList.add("turning"); if (under) under.classList.add("under");
  layout();
  setTimeout(() => { leaf.classList.remove("turning"); if (under) under.classList.remove("under"); }, 1150);
}
function turn(dir) {
  if (busy || closing) return;
  if ((dir > 0 && p >= N - 1) || (dir < 0 && p <= 0)) return;
  busy = true; setTimeout(() => busy = false, 900);
  flip(dir > 0 ? p : p - 1, dir > 0);
}

$("#next").onclick = () => turn(1);
$("#prev").onclick = () => turn(-1);
addEventListener("keydown", e => {
  if (e.key === "Escape") return closeOverlay();
  if ($("#overlay").classList.contains("hidden")) { if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); }
});

// swipe left / right to turn pages
const wrap = $("#bookWrap");
let sx = 0, sy = 0, st = 0;
wrap.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; st = Date.now(); });
wrap.addEventListener("pointercancel", () => st = 0);
wrap.addEventListener("pointerup", e => {
  const dx = e.clientX - sx, dy = e.clientY - sy;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6 && st && Date.now() - st < 800) turn(dx < 0 ? 1 : -1);
});

/* ---------------- overlay ---------------- */
const ov = $("#overlay"), ovBody = $("#overlayBody");
let resumeMusic = false;
function openOverlay(html, opts = {}) {
  ovBody.innerHTML = html;
  ov.classList.remove("hidden"); ov.scrollTop = 0;
  ov.classList.toggle("deep", !!opts.deep);          // letter + surprise: darker, softer background
  ovBody.classList.toggle("flat", !!opts.from);
  document.body.classList.add("focus");              // the "camera" pushes in on the book
  const fly = ovBody.querySelector(".flyin");
  if (fly && opts.from) {                            // the photo travels from its page to the centre
    const t = fly.getBoundingClientRect(), f = opts.from;
    fly.style.transition = "none";
    fly.style.transform = `translate(${f.left + f.width / 2 - t.left - t.width / 2}px,${f.top + f.height / 2 - t.top - t.height / 2}px) scale(${f.width / t.width}) rotate(${opts.rot || 0}deg)`;
    void fly.offsetWidth;
    fly.style.transition = "transform .95s cubic-bezier(.2,.8,.2,1)";
    fly.style.transform = "";
  }
  void ov.offsetWidth; ov.classList.add("show");
  const v = ovBody.querySelector("video");
  if (v) {
    v.addEventListener("error", () => v.remove());   // missing video file: simply hide it
    v.addEventListener("play", () => { resumeMusic = !audio.paused; audio.pause(); });   // music steps aside for the video
    v.addEventListener("pause", () => { if (resumeMusic) { resumeMusic = false; audio.play().catch(() => {}); } });
  }
  const tilt = ovBody.querySelector(".polaroid.big");
  if (tilt) ov.onpointermove = e => {                // little 3D tilt that follows your finger / mouse
    tilt.style.setProperty("--ry", ((e.clientX / innerWidth - .5) * 18) + "deg");
    tilt.style.setProperty("--rx", ((.5 - e.clientY / innerHeight) * 14) + "deg");
  };
}
function closeOverlay() {
  if (ov.classList.contains("hidden")) return;
  ov.classList.remove("show"); ov.onpointermove = null;
  document.body.classList.remove("focus");
  const v = ovBody.querySelector("video"); if (v) v.pause();
  setTimeout(() => { if (!ov.classList.contains("show")) { ov.classList.add("hidden"); ovBody.innerHTML = ""; } }, 650);
  $("#env").classList.remove("open");
}
$("#overlayClose").onclick = closeOverlay;
ov.addEventListener("click", e => { if (e.target === ov) closeOverlay(); });

/* ---------------- interactions inside the book ---------------- */
function letterHTML() {
  return `<article class="letter"><span class="to">Dear ${esc(CONFIG.herName)},</span>\n\n${esc(L.personal)}\n\n${esc(L.emotional)}\n\n${esc(L.thanks)}\n\n${esc(L.birthday)}\n\n<span class="sign">With all my love,\n${esc(CONFIG.myName)} ❤️</span></article>`;
}
function surpriseHTML() {
  let h = `<div class="surprise"><h3>${esc(S.title)}</h3>`;
  if (S.image) h += `<img src="${esc(S.image)}" alt="">`;
  if (S.video) h += `<video src="${esc(S.video)}" controls playsinline preload="metadata"></video>`;
  if (S.message) h += `<p class="msg">${esc(S.message)}</p>`;
  if (S.invitation && S.invitation.title) h += `<div class="invite"><b>${esc(S.invitation.title)}</b>${esc(S.invitation.when)}<br>${esc(S.invitation.where)}<br><i>${esc(S.invitation.note)}</i></div>`;
  if (S.gift && S.gift.url) h += `<a class="btn" href="${esc(S.gift.url)}" target="_blank" rel="noopener">${esc(S.gift.label)}</a>`;
  return h + `</div>`;
}

let giftBusy = false;
book.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const i = +el.dataset.i;
  switch (el.dataset.act) {
    case "next": turn(1); break;
    case "memory": {
      const m = CONFIG.memories[i];
      openOverlay(`<div class="flyin"><div class="zoomwrap"><figure class="polaroid big"><span class="ph"><img src="${esc(m.photo)}" alt="${esc(m.title)}"></span>
        <figcaption class="cap">${esc(m.title)}<small>${esc(m.date)}</small></figcaption></figure></div></div><p class="memtext">${esc(m.text)}</p>`,
        { from: el.getBoundingClientRect(), rot: parseFloat(el.style.getPropertyValue("--r")) || 0 });
      break;
    }
    case "tl": {
      const t = CONFIG.timeline[i];
      openOverlay(`<div class="cine-card"><span class="d">${esc(t.date)}</span><h3>${esc(t.title)}</h3><i class="rule" style="margin-top:12px"></i><p>${esc(t.text)}</p></div>`);
      break;
    }
    case "note": el.classList.toggle("open"); break;
    case "envelope":
      if (el.classList.contains("open")) return;
      el.classList.add("open");
      setTimeout(() => openOverlay(letterHTML(), { deep: true }), 900);
      break;
    case "gift": {
      if (el.classList.contains("open")) return openOverlay(surpriseHTML(), { deep: true });
      if (giftBusy) return; giftBusy = true;
      el.classList.add("shake");
      setTimeout(() => el.classList.add("glow"), 700);
      setTimeout(() => { el.classList.remove("shake"); el.classList.add("open"); const r = el.getBoundingClientRect(); fx.burst(r.left + r.width / 2, r.top + 30); }, 1500);
      setTimeout(() => { openOverlay(surpriseHTML(), { deep: true }); giftBusy = false; }, 3000);
      break;
    }
    case "close": closeBook(); break;
  }
});

/* ---------------- closing the book + final moment ---------------- */
async function closeBook() {
  if (closing) return; closing = true; layout();
  $("#stage").classList.add("closing");
  for (let i = p - 1; i >= 0; i--) { flip(i, false); await sleep(170); }
  await sleep(1300);
  $("#bookWrap").classList.add("pullback");
  fx.hearts(true);
  const f = $("#finale"); f.classList.remove("hidden");
  const lines = [".f1", ".f2", ".f3"];
  lines.forEach((s, k) => f.querySelector(s).textContent = CONFIG.closing[k] || "");
  f.querySelector(".fsmall").textContent = `Happy Birthday, ${CONFIG.herName}.`;
  await sleep(1500);
  for (const s of lines) { f.querySelector(s).classList.add("on"); await sleep(2200); }
  await sleep(2500); f.querySelector(".fsmall").classList.add("on");
  await sleep(3500); $("#reopen").classList.add("on");
}
$("#reopen").onclick = () => {
  const f = $("#finale");
  f.classList.add("hidden"); f.querySelectorAll("p,button").forEach(n => n.classList.remove("on"));
  fx.hearts(false); $("#bookWrap").classList.remove("pullback");
  closing = false; $("#stage").classList.remove("closing"); layout(); $("#hint").classList.add("on");
};

/* ---------------- music ---------------- */
const audio = new Audio();
audio.src = CONFIG.musicPath; audio.loop = true; audio.preload = "none";
audio.volume = .5; if (audio.volume !== .5) $("#vol").style.display = "none";   // iOS ignores volume: hide the slider
audio.volume = +$("#vol").value;
const playBtn = $("#playBtn");
audio.addEventListener("play",  () => { playBtn.textContent = "❚❚"; playBtn.classList.add("playing"); });
audio.addEventListener("pause", () => { playBtn.textContent = "♪";  playBtn.classList.remove("playing"); });
audio.addEventListener("error", () => { $("#musicNote").textContent = "add your song"; $("#musicNote").title = "Put an mp3 at " + CONFIG.musicPath; });
playBtn.onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
let fading = false;
function fadeIn(ms = 3500) {                         // the song arrives slowly, like a film score
  const target = +$("#vol").value, t0 = performance.now(); fading = true;
  (function step(t) {
    if (!fading) return;
    const k = Math.min(1, (t - t0) / ms); audio.volume = target * k;
    if (k < 1) requestAnimationFrame(step); else fading = false;
  })(t0);
}
$("#vol").oninput = e => { fading = false; audio.volume = +e.target.value; };

/* ---------------- intro sequence ---------------- */
async function intro() {
  const line = $("#introLine");
  await sleep(1400);
  for (let i = 0; i < CONFIG.introLines.length; i++) {
    const last = i === CONFIG.introLines.length - 1;
    line.textContent = CONFIG.introLines[i];
    line.classList.toggle("final", last);
    line.classList.add("in");
    await sleep(last ? 3000 : 2800);
    if (!last) { line.classList.remove("in"); await sleep(1700); }
  }
  $("#introBtns").classList.remove("hidden");
}

async function begin(withMusic) {
  if (withMusic) {
    audio.volume = 0;
    const pl = audio.play();                         // allowed because the user just tapped
    if (pl) pl.then(() => fadeIn()).catch(() => { audio.volume = +$("#vol").value; });
  }
  $("#intro").classList.add("out");
  await sleep(1300);
  $("#intro").classList.add("hidden");
  $("#stage").classList.remove("hidden"); $("#player").classList.remove("hidden");
  void $("#stage").offsetWidth; $("#stage").classList.add("reveal");
  layout();
  setTimeout(() => $("#hint").classList.add("on"), 2200);
}
$("#beginMusic").onclick = () => begin(true);
$("#beginSilent").onclick = () => begin(false);

layout();
intro();
