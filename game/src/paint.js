// paint.js — paper-cut drawing primitives.
// Every shape is a flat "cut paper" silhouette with a soft offset shadow,
// a faint grain, and slightly wobbled edges, so the five stages read as
// layers of coloured paper glued onto a theatre backdrop.

export const W = 560;   // logical panel width
export const H = 420;   // logical panel height

// Deterministic pseudo-random from a seed, so both twins share the same
// stars, grain and speckles — only the planted differences may differ.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function paper(ctx, draw, shadow = 'rgba(30,10,40,0.20)') {
  ctx.save();
  ctx.translate(3, 4);
  ctx.fillStyle = shadow;
  draw(ctx);
  ctx.restore();
  draw(ctx);
}

export function circ(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}
export function rrect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
}
export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function line(ctx, x1, y1, x2, y2, stroke, width = 2, dash = null) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.stroke(); ctx.setLineDash([]);
}
export function arcStroke(ctx, x, y, r, a0, a1, stroke, width = 2) {
  ctx.beginPath(); ctx.arc(x, y, r, a0, a1);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

// A four-point paper star (the theatre's favourite sparkle).
export function sparkle(ctx, x, y, r, fill) {
  poly(ctx, [[x, y - r], [x + r * .22, y - r * .22], [x + r, y], [x + r * .22, y + r * .22],
             [x, y + r], [x - r * .22, y + r * .22], [x - r, y], [x - r * .22, y - r * .22]], fill);
}
export function star5(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * .45 : r, a = rot + i * Math.PI / 5;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  poly(ctx, pts, fill);
}
export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * .85);
  ctx.bezierCurveTo(x - s * 1.25, y, x - s * .72, y - s * .95, x, y - s * .32);
  ctx.bezierCurveTo(x + s * .72, y - s * .95, x + s * 1.25, y, x, y + s * .85);
  ctx.fillStyle = fill; ctx.fill();
}
export function crescent(ctx, x, y, r, fill, bite, flip = 1) {
  circ(ctx, x, y, r, fill);
  circ(ctx, x + flip * r * .48, y - r * .18, r * .82, bite);
}
export function cloud(ctx, x, y, s, fill) {
  ell(ctx, x, y, 34 * s, 15 * s, fill);
  ell(ctx, x - 24 * s, y + 4 * s, 22 * s, 11 * s, fill);
  ell(ctx, x + 25 * s, y + 4 * s, 24 * s, 12 * s, fill);
  ell(ctx, x + 2 * s, y - 10 * s, 22 * s, 14 * s, fill);
}
// Scalloped paper hill / wave band across the panel.
export function scallopBand(ctx, yBase, amp, wavelength, fill, phase = 0) {
  ctx.beginPath(); ctx.moveTo(-6, H + 6); ctx.lineTo(-6, yBase);
  for (let x = -6; x <= W + 6; x += 8) {
    ctx.lineTo(x, yBase + Math.sin((x + phase) / wavelength * Math.PI * 2) * amp);
  }
  ctx.lineTo(W + 6, H + 6); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
export function pine(ctx, x, y, s, fill, trunk = '#5a3a26') {
  rect(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, trunk);
  for (let i = 0; i < 3; i++) {
    const w = (30 - i * 7) * s, top = y - (58 - i * 17) * s, bot = y - (16 + i * 15) * s;
    poly(ctx, [[x - w, bot], [x + w, bot], [x, top]], fill);
  }
}
export function roundTree(ctx, x, y, s, fill, trunk = '#5a3a26') {
  rect(ctx, x - 3.5 * s, y - 30 * s, 7 * s, 32 * s, trunk);
  circ(ctx, x, y - 52 * s, 27 * s, fill);
  circ(ctx, x - 20 * s, y - 38 * s, 18 * s, fill);
  circ(ctx, x + 20 * s, y - 38 * s, 18 * s, fill);
}
export function flower(ctx, x, y, s, petal, centre = '#f4c95d') {
  line(ctx, x, y, x, y - 13 * s, '#3e7a4a', 2 * s);
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 - Math.PI / 2;
    circ(ctx, x + Math.cos(a) * 5.5 * s, y - 16 * s + Math.sin(a) * 5.5 * s, 4.6 * s, petal);
  }
  circ(ctx, x, y - 16 * s, 3.4 * s, centre);
}
export function mushroom(ctx, x, y, s, cap, spots = '#fdf6e3') {
  rrect(ctx, x - 5 * s, y - 16 * s, 10 * s, 17 * s, 4 * s, '#f3e3bd');
  ctx.beginPath(); ctx.arc(x, y - 14 * s, 17 * s, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = cap; ctx.fill();
  circ(ctx, x - 8 * s, y - 22 * s, 3.2 * s, spots);
  circ(ctx, x + 4 * s, y - 27 * s, 2.6 * s, spots);
  circ(ctx, x + 10 * s, y - 19 * s, 2.2 * s, spots);
}
export function lantern(ctx, x, y, s, body, glow = 'rgba(244,201,93,0.30)') {
  circ(ctx, x, y, 26 * s, glow);
  ell(ctx, x, y, 13 * s, 16 * s, body);
  rect(ctx, x - 7 * s, y - 19 * s, 14 * s, 4 * s, '#4a2f18');
  rect(ctx, x - 7 * s, y + 15 * s, 14 * s, 4 * s, '#4a2f18');
  line(ctx, x, y + 19 * s, x, y + 27 * s, '#e8b860', 2 * s);
  circ(ctx, x, y + 29 * s, 2.6 * s, '#e8b860');
  arcStroke(ctx, x, y, 13 * s, -1.1, 1.1, 'rgba(74,47,24,0.35)', 1.4 * s);
  arcStroke(ctx, x, y, 13 * s, Math.PI - 1.1, Math.PI + 1.1, 'rgba(74,47,24,0.35)', 1.4 * s);
}
export function bunting(ctx, x1, y1, x2, y2, sag, colours, count = 9, flag = 15) {
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(60,35,20,0.65)'; ctx.lineWidth = 1.8; ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + .5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[x - flag * .55, y], [x + flag * .55, y], [x, y + flag]], colours[i % colours.length]);
  }
}
export function bird(ctx, x, y, s, fill, flip = 1) {
  ell(ctx, x, y, 13 * s, 9 * s, fill, -.25 * flip);
  circ(ctx, x + 11 * s * flip, y - 6 * s, 6.5 * s, fill);
  poly(ctx, [[x + 16 * s * flip, y - 7 * s], [x + 23 * s * flip, y - 4.5 * s], [x + 16 * s * flip, y - 2.5 * s]], '#e8734a');
  circ(ctx, x + 12.5 * s * flip, y - 7.5 * s, 1.5 * s, '#241233');
  ell(ctx, x - 2 * s * flip, y - 1 * s, 8 * s, 4.6 * s, 'rgba(255,255,255,0.35)', -.4 * flip);
  poly(ctx, [[x - 11 * s * flip, y - 2 * s], [x - 21 * s * flip, y - 8 * s], [x - 19 * s * flip, y + 3 * s]], fill);
}
export function fish(ctx, x, y, s, fill, flip = 1, stripe = null) {
  ell(ctx, x, y, 17 * s, 9 * s, fill);
  poly(ctx, [[x - 15 * s * flip, y], [x - 27 * s * flip, y - 9 * s], [x - 27 * s * flip, y + 9 * s]], fill);
  if (stripe) ell(ctx, x + 2 * s * flip, y, 4.5 * s, 8.4 * s, stripe);
  circ(ctx, x + 10 * s * flip, y - 2 * s, 1.9 * s, '#12303e');
  ell(ctx, x - 1 * s * flip, y + 4 * s, 6 * s, 3.4 * s, 'rgba(255,255,255,0.35)', .5 * flip);
}
export function house(ctx, x, y, w, h, wall, roof, opts = {}) {
  rect(ctx, x - w / 2, y - h, w, h, wall);
  poly(ctx, [[x - w / 2 - 9, y - h], [x + w / 2 + 9, y - h], [x, y - h - h * .52]], roof);
  if (opts.chimney) rect(ctx, x + w * .24, y - h - h * .52, 11, h * .42, '#8a5a44');
  const win = opts.window || '#ffd98a';
  rrect(ctx, x - w * .34, y - h * .72, w * .24, h * .3, 3, win);
  rrect(ctx, x + w * .12, y - h * .72, w * .24, h * .3, 3, win);
  line(ctx, x - w * .22, y - h * .72, x - w * .22, y - h * .42, 'rgba(74,47,24,.5)', 1.6);
  line(ctx, x + w * .24, y - h * .72, x + w * .24, y - h * .42, 'rgba(74,47,24,.5)', 1.6);
  rrect(ctx, x - w * .11, y - h * .44, w * .22, h * .44, 5, opts.door || '#6e4514');
  circ(ctx, x + w * .055, y - h * .22, 2.2, '#f4c95d');
}
// Paper grain + vignette, identical on both twins (seeded).
export function grain(ctx, seed, n = 260, alpha = 0.05) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = r() > .5 ? `rgba(255,250,235,${alpha})` : `rgba(30,12,44,${alpha})`;
    ctx.fillRect(r() * W, r() * H, 1.6, 1.6);
  }
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .42, W / 2, H / 2, H * .95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(24,8,38,0.20)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
export function skyStars(ctx, seed, n, colour = '#fdf3da', ymax = 210) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * ymax, s = .8 + r() * 1.9;
    if (r() > .82) sparkle(ctx, x, y, s * 2.6, colour);
    else circ(ctx, x, y, s, colour);
  }
}
export function grassTufts(ctx, seed, y0, y1, colour, n = 46) {
  const r = rng(seed);
  ctx.strokeStyle = colour; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = y0 + r() * (y1 - y0), h = 7 + r() * 8;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 3, y - h * .6, x - 5, y - h);
    ctx.moveTo(x + 3, y); ctx.quadraticCurveTo(x + 4, y - h * .7, x + 7, y - h * .9);
    ctx.stroke();
  }
}
