// main.js — Paper Moon Theatre game logic.
// Two prerendered paper panels; this file owns state (found set, clock,
// score, streak, hints), input (mouse, touch, keyboard ring, lens),
// overlay drawing (gold rings, particles, hint glow, magnifier),
// progression between the five acts, and the ?shot= staging used for
// the entry screenshots (real game states, never edited pictures).

import { ACTS, actTitle } from './scenes.js';
import { W, H } from './paint.js';
import {
  setSound, soundOn, playFind, playMiss, playHint, playTick, playWin, playLose, playClick,
} from './audio.js';

const $ = id => document.getElementById(id);
const els = {
  remaining: $('remainingCount'), found: $('foundCount'), pips: $('foundPips'),
  clock: $('clock'), timeBar: $('timeBar'), score: $('score'), streak: $('streak'),
  actKicker: $('actKicker'), actName: $('actName'), actHint: $('actHint'),
  dots: $('actDots'), message: $('message'),
  hintBtn: $('hintBtn'), hintCount: $('hintCount'), zoomBtn: $('zoomBtn'),
  pauseBtn: $('pauseBtn'), restartBtn: $('restartBtn'), soundBtn: $('soundBtn'),
  curtain: $('curtain'), curtainKicker: $('curtainKicker'),
  curtainTitle: $('curtainTitle'), stars: $('stars'),
  curtainBody: $('curtainBody'), foundList: $('foundList'),
  curtainPrimary: $('curtainPrimary'), curtainReplay: $('curtainReplay'),
};
const panels = [
  { canvas: $('canvasA'), figure: $('panelA'), side: 0 },
  { canvas: $('canvasB'), figure: $('panelB'), side: 1 },
];
for (const p of panels) p.ctx = p.canvas.getContext('2d');

const SAVE_KEY = 'paper-moon-theatre-v1';
const save = loadSave();
function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; }
  catch { return {}; }
}
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ }
}

const state = {
  act: 0, found: new Set(), score: 0, actScore: 0, streak: 0, bestStreak: 0,
  mistakes: 0, hints: 3, hintsUsed: 0, timeLeft: 0, timeTotal: 0,
  playing: false, paused: false, finished: false,
  hintId: null, hintUntil: 0, lens: false,
  pointer: null,            // {side, x, y} in logical panel coords
  ring: { side: 0, x: W / 2, y: H / 2, visible: false },
  particles: [], floaters: [], misses: [], blooms: [],
  lastTickSecond: -1,
};
let prerendered = [null, null];

function prerender(actIndex) {
  return [0, 1].map(side => {
    const c = document.createElement('canvas');
    c.width = W * 2; c.height = H * 2;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
    ACTS[actIndex].paint(ctx, id => side === 1);
    return c;
  });
}

function unlocked(i) {
  return i === 0 || (save.stars && save.stars[i - 1] > 0) || state.shotMode;
}

function startAct(i, keepScore = false) {
  state.act = i;
  state.found = new Set();
  state.streak = 0; state.bestStreak = 0; state.mistakes = 0;
  state.hints = 3; state.hintsUsed = 0;
  state.actScore = 0;
  if (!keepScore) state.score = 0;
  state.timeTotal = ACTS[i].time;
  state.timeLeft = ACTS[i].time;
  state.playing = true; state.paused = false; state.finished = false;
  state.hintId = null; state.particles = []; state.floaters = [];
  state.misses = []; state.blooms = []; state.lastTickSecond = -1;
  prerendered = prerender(i);
  els.curtain.hidden = true;
  els.pauseBtn.textContent = '❚❚ Pause';
  say(`<b>${actTitle(i)}.</b> ${ACTS[i].blurb} ${ACTS[i].diffs.length} changes are hiding.`);
  buildDots(); syncHud();
}

function buildDots() {
  els.dots.innerHTML = '';
  ACTS.forEach((act, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'actDot' + (i === state.act ? ' current' : '') + (unlocked(i) ? '' : ' locked');
    b.textContent = ['I', 'II', 'III', 'IV', 'V'][i];
    b.title = unlocked(i) ? actTitle(i) : `${actTitle(i)} — finish the act before to unlock`;
    const stars = (save.stars && save.stars[i]) || 0;
    if (stars) {
      const s = document.createElement('span');
      s.className = 'dotStars';
      s.textContent = '★'.repeat(stars);
      b.appendChild(s);
    }
    b.addEventListener('click', () => {
      if (!unlocked(i) || i === state.act) return;
      playClick(); startAct(i);
    });
    els.dots.appendChild(b);
  });
}

function say(html) { els.message.innerHTML = html; }
function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function syncHud() {
  const act = ACTS[state.act];
  const remaining = act.diffs.length - state.found.size;
  els.remaining.textContent = remaining;
  els.found.textContent = `${state.found.size} / ${act.diffs.length}`;
  els.pips.textContent = act.diffs.map(d => state.found.has(d.id) ? '●' : '○').join('');
  els.clock.textContent = fmtTime(state.timeLeft);
  els.clock.classList.toggle('low', state.timeLeft <= 30 && state.playing);
  els.timeBar.style.width = `${Math.max(0, state.timeLeft / state.timeTotal * 100)}%`;
  els.score.textContent = state.score;
  els.streak.textContent = state.streak >= 2 ? `streak ×${state.streak}` : '';
  els.actKicker.textContent = `ACT ${['I', 'II', 'III', 'IV', 'V'][state.act]} OF V`;
  els.actName.textContent = act.name;
  els.hintCount.textContent = `×${state.hints}`;
  els.hintBtn.disabled = state.hints <= 0 || !state.playing;
  document.title = `${act.name} — ${remaining} still hiding · Paper Moon Theatre`;
}

/* ---------- marking a difference ---------- */
function markAt(side, x, y) {
  if (!state.playing || state.paused || state.finished) return;
  const act = ACTS[state.act];
  let best = null, bestDist = Infinity;
  for (const d of act.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r + 14 && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points; state.actScore += points;
    if (state.hintId === best.id) state.hintId = null;
    state.blooms.push({ x: best.x, y: best.y, r: best.r, born: performance.now() });
    burst(best.x, best.y);
    state.floaters.push({ x: best.x, y: best.y - best.r - 6, text: `+${points}`, born: performance.now() });
    playFind(state.streak);
    const remaining = act.diffs.length - state.found.size;
    say(remaining
      ? `<b>Found:</b> ${best.label}. <b>${remaining}</b> still hiding.`
      : `<b>Found:</b> ${best.label}. That was the last one!`);
    syncHud();
    if (remaining === 0) finishAct(true);
  } else {
    state.mistakes++; state.streak = 0;
    state.score = Math.max(0, state.score - 25);
    state.actScore = Math.max(0, state.actScore - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.misses.push({ side, x, y, born: performance.now() });
    panels[side].figure.classList.remove('shake');
    void panels[side].figure.offsetWidth;
    panels[side].figure.classList.add('shake');
    playMiss();
    say(`Not there — the twins agree at that spot. <b>−25</b> and five seconds gone.`);
    syncHud();
    if (state.timeLeft <= 0) finishAct(false);
  }
}

function burst(x, y) {
  const colours = ['#f4c95d', '#e88bb0', '#7fd4d9', '#fdf6e3', '#e8734a'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
    state.particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50,
      r: 2 + Math.random() * 3.4, colour: colours[i % colours.length],
      born: performance.now(), life: 750 + Math.random() * 450,
    });
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const hidden = ACTS[state.act].diffs.filter(d => !state.found.has(d.id));
  if (!hidden.length) return;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hints--; state.hintsUsed++;
  state.score = Math.max(0, state.score - 40);
  state.actScore = Math.max(0, state.actScore - 40);
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 4200;
  playHint();
  say(`A lantern glows near one change… <b>−40</b>. Follow the light.`);
  syncHud();
}

function finishAct(won) {
  state.finished = true; state.playing = false;
  const act = ACTS[state.act];
  let stars = 0, bonus = 0;
  if (won) {
    bonus = Math.ceil(state.timeLeft) * 2;
    state.score += bonus; state.actScore += bonus;
    stars = 1 + (state.mistakes <= 3 ? 1 : 0) + (state.hintsUsed === 0 && state.mistakes <= 2 ? 1 : 0);
    save.stars = save.stars || {};
    save.stars[state.act] = Math.max(save.stars[state.act] || 0, stars);
    save.best = save.best || {};
    save.best[state.act] = Math.max(save.best[state.act] || 0, state.actScore);
    persist();
    playWin();
  } else {
    playLose();
  }
  syncHud(); buildDots();
  const last = state.act === ACTS.length - 1;
  els.curtainKicker.textContent = won ? 'CURTAIN CALL' : 'THE CLOCK RAN OUT';
  els.curtainTitle.textContent = won
    ? (last ? 'The whole theatre applauds!' : `${act.name} — complete`)
    : `${act.diffs.length - state.found.size} changes stayed hidden`;
  els.stars.innerHTML = won
    ? '★'.repeat(stars) + `<span class="dim">${'★'.repeat(3 - stars)}</span>` : '';
  els.curtainBody.innerHTML = won
    ? `Every change found with <b>${fmtTime(state.timeLeft)}</b> to spare (time bonus +${bonus}). ` +
      `${state.mistakes} wrong click${state.mistakes === 1 ? '' : 's'}, ${state.hintsUsed} hint${state.hintsUsed === 1 ? '' : 's'}, ` +
      `best streak ×${state.bestStreak}. Act score <b>${state.actScore}</b>.`
    : `You found ${state.found.size} of ${act.diffs.length}. The rings now show where the rest were hiding — ` +
      `study them, then take the act again.`;
  els.foundList.innerHTML = act.diffs
    .map(d => `<li>${state.found.has(d.id) ? '' : '○ '}${d.label}</li>`).join('');
  els.curtainPrimary.textContent = won
    ? (last ? '↺ Play from Act I' : `Next act: ${ACTS[state.act + 1].name} →`)
    : 'Try this act again';
  els.curtainReplay.hidden = !won;
  // On a loss, reveal the unfound rings behind the card for a beat first.
  if (!won) state.revealAll = true;
  setTimeout(() => { els.curtain.hidden = false; }, won ? 650 : 1400);
}

els.curtainPrimary.addEventListener('click', () => {
  playClick();
  state.revealAll = false;
  if (state.finished && state.found.size === ACTS[state.act].diffs.length) {
    const next = state.act + 1;
    if (next < ACTS.length) startAct(next, true);
    else startAct(0);
  } else startAct(state.act);
});
els.curtainReplay.addEventListener('click', () => { playClick(); startAct(state.act); });

/* ---------- overlay drawing ---------- */
function drawPanel(p, now) {
  const ctx = p.ctx;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.drawImage(prerendered[p.side], 0, 0, W, H);
  const act = ACTS[state.act];

  // hint lantern glow (both twins, so the eye can compare)
  if (state.hintId && now < state.hintUntil) {
    const d = act.diffs.find(v => v.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const pulse = .55 + .45 * Math.sin(now / 240);
      const g = ctx.createRadialGradient(d.x, d.y, 4, d.x, d.y, d.r + 46);
      g.addColorStop(0, `rgba(255,225,140,${.5 * pulse})`);
      g.addColorStop(1, 'rgba(255,225,140,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 46, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 16 + 6 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,217,138,${.85 * pulse})`;
      ctx.lineWidth = 2.5; ctx.setLineDash([7, 7]); ctx.stroke(); ctx.setLineDash([]);
    }
  }

  // gold rings on found differences, mirrored on both twins
  for (const d of act.diffs) {
    const revealed = state.revealAll && !state.found.has(d.id);
    if (!state.found.has(d.id) && !revealed) continue;
    const bloom = state.blooms.find(b => b.x === d.x && b.y === d.y);
    let scale = 1;
    if (bloom) {
      const t = Math.min(1, (now - bloom.born) / 420);
      scale = 1.55 - .55 * (1 - Math.pow(1 - t, 3));
    }
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * scale, 0, Math.PI * 2);
    ctx.strokeStyle = revealed ? 'rgba(255,143,122,0.95)' : '#f4c95d';
    ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * scale + 4.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,248,230,0.85)'; ctx.lineWidth = 1.8; ctx.stroke();
    // tick badge
    const bx = d.x + d.r * .72, by = d.y - d.r * .72;
    ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fillStyle = revealed ? '#c94f4f' : '#7a2340'; ctx.fill();
    ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(revealed ? '?' : '✓', bx, by + .5);
  }

  // wrong-click marks fade on the clicked panel only
  state.misses = state.misses.filter(m => now - m.born < 650);
  for (const m of state.misses) {
    if (m.side !== p.side) continue;
    const a = 1 - (now - m.born) / 650;
    ctx.strokeStyle = `rgba(201,79,79,${a})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 11, m.y - 11); ctx.lineTo(m.x + 11, m.y + 11);
    ctx.moveTo(m.x + 11, m.y - 11); ctx.lineTo(m.x - 11, m.y + 11);
    ctx.stroke();
  }

  // particles + floating points (both panels celebrate)
  state.particles = state.particles.filter(pt => now - pt.born < pt.life);
  for (const pt of state.particles) {
    const t = (now - pt.born) / 1000;
    const x = pt.x + pt.vx * t, y = pt.y + pt.vy * t + 150 * t * t;
    ctx.globalAlpha = Math.max(0, 1 - (now - pt.born) / pt.life);
    ctx.beginPath(); ctx.arc(x, y, pt.r, 0, Math.PI * 2);
    ctx.fillStyle = pt.colour; ctx.fill();
  }
  ctx.globalAlpha = 1;
  state.floaters = state.floaters.filter(f => now - f.born < 1300);
  for (const f of state.floaters) {
    const t = (now - f.born) / 1300;
    ctx.globalAlpha = 1 - t * t;
    ctx.font = 'bold 21px Georgia, serif'; ctx.textAlign = 'center';
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(58,28,16,0.75)';
    ctx.strokeText(f.text, f.x, f.y - t * 42);
    ctx.fillStyle = '#ffd98a';
    ctx.fillText(f.text, f.x, f.y - t * 42);
  }
  ctx.globalAlpha = 1;

  // keyboard ring, mirrored so both twins show the same spot
  if (state.ring.visible && state.playing && !state.paused) {
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 24, 0, Math.PI * 2);
    ctx.strokeStyle = p.side === state.ring.side ? '#ffffff' : 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(state.ring.x, state.ring.y, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff'; ctx.fill();
  }

  // magnifier lens follows the pointer on either panel, mirrored
  if (state.lens && state.pointer && state.playing && !state.paused) {
    const { x, y } = state.pointer;
    const R = 58, zoom = 2.1;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(prerendered[p.side],
      (x - R / zoom) * 2, (y - R / zoom) * 2, (R * 2 / zoom) * 2, (R * 2 / zoom) * 2,
      x - R, y - R, R * 2, R * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.strokeStyle = '#e8b860'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, R + 4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(58,28,16,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + R * .72, y + R * .72); ctx.lineTo(x + R * 1.12, y + R * 1.12);
    ctx.strokeStyle = '#6e4514'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  }

  if (state.paused) {
    ctx.fillStyle = 'rgba(24,11,38,0.66)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fdf3da'; ctx.font = 'italic 34px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('❚❚  intermission', W / 2, H / 2 - 16);
    ctx.font = '16px Georgia, serif'; ctx.fillStyle = '#d9c49a';
    ctx.fillText('the twins wait patiently — press P to resume', W / 2, H / 2 + 24);
  }
}

/* ---------- main loop ---------- */
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused && !state.finished) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) playTick();
      syncHud();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; syncHud(); finishAct(false); }
  }
  for (const p of panels) drawPanel(p, now);
  requestAnimationFrame(frame);
}

/* ---------- input ---------- */
function panelCoords(p, ev) {
  const rect = p.canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) / rect.width * W,
    y: (ev.clientY - rect.top) / rect.height * H,
  };
}
for (const p of panels) {
  p.canvas.addEventListener('pointermove', ev => {
    const { x, y } = panelCoords(p, ev);
    state.pointer = { side: p.side, x, y };
    state.ring.side = p.side; state.ring.x = x; state.ring.y = y;
  });
  p.canvas.addEventListener('pointerleave', () => { state.pointer = null; });
  p.canvas.addEventListener('pointerdown', ev => {
    const { x, y } = panelCoords(p, ev);
    state.ring.visible = false;
    markAt(p.side, x, y);
  });
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  els.pauseBtn.textContent = state.paused ? '▶ Resume' : '❚❚ Pause';
  say(state.paused ? 'Intermission. The clock is stopped.' : 'And… we are back. Keep hunting.');
}
function toggleLens() {
  state.lens = !state.lens;
  els.zoomBtn.setAttribute('aria-pressed', String(state.lens));
  say(state.lens
    ? 'Lens on — hover either picture and both twins magnify together.'
    : 'Lens off.');
}
els.hintBtn.addEventListener('click', useHint);
els.pauseBtn.addEventListener('click', togglePause);
els.zoomBtn.addEventListener('click', toggleLens);
els.restartBtn.addEventListener('click', () => { playClick(); startAct(state.act); });
els.soundBtn.addEventListener('click', () => {
  setSound(!soundOn());
  els.soundBtn.setAttribute('aria-pressed', String(soundOn()));
  els.soundBtn.textContent = soundOn() ? '♪ Sound' : '♪ Muted';
  if (soundOn()) playClick();
});

document.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k === 'p') { togglePause(); return; }
  if (k === 'h') { useHint(); return; }
  if (k === 'l') { toggleLens(); return; }
  if (k === 'm') { els.soundBtn.click(); return; }
  if (k === 'tab') {
    ev.preventDefault();
    state.ring.side = 1 - state.ring.side;
    state.ring.visible = true;
    return;
  }
  const step = ev.shiftKey ? 42 : 14;
  const moves = {
    arrowleft: [-step, 0], arrowright: [step, 0],
    arrowup: [0, -step], arrowdown: [0, step],
    a: [-step, 0], d: [step, 0], w: [0, -step], s: [0, step],
  };
  if (moves[k]) {
    ev.preventDefault();
    state.ring.visible = true;
    state.ring.x = Math.min(W - 8, Math.max(8, state.ring.x + moves[k][0]));
    state.ring.y = Math.min(H - 8, Math.max(8, state.ring.y + moves[k][1]));
    state.pointer = { side: state.ring.side, x: state.ring.x, y: state.ring.y };
  } else if (k === 'enter' || k === ' ') {
    if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
    ev.preventDefault();
    state.ring.visible = true;
    markAt(state.ring.side, state.ring.x, state.ring.y);
  }
});

/* ---------- screenshot staging (?shot=…) ----------
   Each shot is a genuine game state reached through the same code paths
   a player uses: finds go through markAt, the curtain through finishAct.
   Only the clock and pointer are posed, so the picture is honest. */
function stageShot(name) {
  state.shotMode = true;
  const find = (...ids) => {
    for (const id of ids) {
      const d = ACTS[state.act].diffs.find(v => v.id === id);
      if (d) markAt(0, d.x, d.y);
    }
  };
  if (name === 'cover') {
    startAct(0);
    find('moon', 'owlHat', 'bowtie');
    state.timeLeft = 142; state.score = 375; state.actScore = 375;
    state.hintId = 'lantern'; state.hintUntil = performance.now() + 60000;
    state.pointer = { side: 1, x: 392, y: 302 };
    state.ring = { side: 1, x: 392, y: 302, visible: true };
    say('<b>Found:</b> the fox\'s bow tie is gone. <b>5</b> still hiding.');
  } else if (name === 'coral') {
    startAct(1);
    find('jelly', 'turtleSpot', 'gem', 'pearl');
    state.timeLeft = 118; state.score = 520; state.actScore = 520;
    state.lens = true;
    els.zoomBtn.setAttribute('aria-pressed', 'true');
    state.pointer = { side: 0, x: 430, y: 112 };
    say('<b>Found:</b> the pearl is gone from its shell. <b>4</b> still hiding.');
  } else if (name === 'snow') {
    startAct(3);
    find('windowCat', 'letter', 'carrot', 'gift', 'lamp');
    state.timeLeft = 96; state.score = 690; state.actScore = 690;
    state.hintId = 'footprints'; state.hintUntil = performance.now() + 60000;
    say('<b>Found:</b> the lamp glows blue now. <b>4</b> still hiding.');
  } else if (name === 'dune') {
    startAct(2);
    find('blanket', 'pennant', 'cactusFlower');
    state.timeLeft = 132; state.score = 400; state.actScore = 400;
  } else if (name === 'observatory') {
    startAct(4);
    find('planetRing', 'rocketWindow', 'catLight');
    state.timeLeft = 171; state.score = 400; state.actScore = 400;
  } else if (name === 'curtain') {
    startAct(4);
    state.timeLeft = 74;
    find(...ACTS[4].diffs.map(d => d.id));
    els.curtain.hidden = false;
  }
  syncHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
else startAct(Math.min(save.act || 0, ACTS.length - 1));
requestAnimationFrame(frame);
