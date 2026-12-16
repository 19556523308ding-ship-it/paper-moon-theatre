// scenes.js — the five paper stages and the quiet changes hidden in each.
// A painter draws one panel; `changed(id)` is true only on the AFTER twin,
// so every planted difference lives in exactly one ternary the reader can
// audit against the diff list (position, radius, and the words that name
// the find when a player clicks it).

import {
  W, H, rng, circ, ell, rect, rrect, poly, line, arcStroke, sparkle, star5,
  heart, crescent, cloud, scallopBand, pine, roundTree, flower, mushroom,
  lantern, bunting, bird, fish, house, grain, skyStars, grassTufts,
} from './paint.js';

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

/* ================= Act I — The Foxwood Stage ================= */
function paintFoxwood(ctx, changed) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#1d3a5f'); sky.addColorStop(.55, '#2e6b7a'); sky.addColorStop(1, '#7fb069');
  rect(ctx, 0, 0, W, H, sky);
  skyStars(ctx, 11, 70, '#fdf3da', 190);
  // the paper moon — diff: it turns around between acts
  circ(ctx, 478, 62, 40, 'rgba(244,201,93,0.22)');
  crescent(ctx, 478, 62, 30, '#f7dc8f', '#24466a', changed('moon') ? -1 : 1);
  cloud(ctx, 130, 58, .8, 'rgba(253,246,227,0.85)');
  cloud(ctx, 330, 42, .6, 'rgba(253,246,227,0.7)');
  scallopBand(ctx, 238, 12, 190, '#2c5f4e', 30);
  scallopBand(ctx, 292, 10, 150, '#35755a', 90);
  // back pines
  pine(ctx, 52, 300, 1.5, '#1e4d3e'); pine(ctx, 118, 288, 1.1, '#27624c');
  pine(ctx, 500, 296, 1.35, '#1e4d3e'); pine(ctx, 448, 282, .95, '#27624c');
  pine(ctx, 196, 280, .8, '#2c6e54'); pine(ctx, 392, 278, .75, '#2c6e54');
  // diff: the gold star on the tall pine is gone after the interval
  if (!changed('pineStar')) star5(ctx, 52, 204, 11, '#f4c95d');
  scallopBand(ctx, 348, 9, 170, '#47895f', 10);
  // lantern string between two branches — diff: one lantern missing
  bunting(ctx, 96, 84, 330, 70, 34, ['#e8734a', '#f4c95d', '#7fb069', '#e88bb0'], 7, 13);
  lantern(ctx, 150, 118, .8, '#e8734a');
  if (!changed('lantern')) lantern(ctx, 218, 126, .9, '#f4c95d');
  lantern(ctx, 288, 112, .8, '#e88bb0');
  // owl on a branch — diff: its little hat vanishes
  line(ctx, 44, 176, 168, 158, '#5a3a26', 9);
  line(ctx, 120, 164, 150, 140, '#5a3a26', 5);
  ell(ctx, 104, 138, 24, 30, '#8a5a44');
  ell(ctx, 104, 146, 15, 20, '#f3e3bd');
  circ(ctx, 94, 124, 9, '#fdf6e3'); circ(ctx, 114, 124, 9, '#fdf6e3');
  circ(ctx, 94, 125, 4, '#241233'); circ(ctx, 114, 125, 4, '#241233');
  poly(ctx, [[99, 133], [109, 133], [104, 140]], '#e8734a');
  ell(ctx, 82, 142, 8, 17, '#6e4514', .3); ell(ctx, 126, 142, 8, 17, '#6e4514', -.3);
  if (!changed('owlHat')) {
    poly(ctx, [[84, 112], [124, 112], [104, 82]], '#7a2340');
    circ(ctx, 104, 80, 6, '#f4c95d');
    rrect(ctx, 80, 108, 48, 8, 4, '#571631');
  }
  // the fox, centre stage — diff: its bow tie is missing after
  ell(ctx, 296, 368, 62, 16, 'rgba(20,40,30,0.25)');
  poly(ctx, [[330, 330], [398, 356], [404, 382], [336, 378]], '#d96f32'); // tail
  poly(ctx, [[376, 348], [398, 356], [404, 382], [382, 380]], '#fdf6e3'); // tail tip
  ell(ctx, 292, 342, 46, 34, '#e07f3e');
  ell(ctx, 282, 352, 28, 22, '#f7e3c2');
  rect(ctx, 258, 362, 11, 26, '#c95f28'); rect(ctx, 306, 362, 11, 26, '#c95f28');
  ell(ctx, 263, 390, 10, 5, '#8a4520'); ell(ctx, 311, 390, 10, 5, '#8a4520');
  circ(ctx, 252, 306, 30, '#e07f3e');
  poly(ctx, [[230, 288], [224, 254], [248, 276]], '#e07f3e');
  poly(ctx, [[262, 278], [282, 252], [284, 288]], '#e07f3e');
  poly(ctx, [[232, 282], [229, 264], [242, 276]], '#7a3a1e');
  poly(ctx, [[268, 276], [279, 262], [280, 282]], '#7a3a1e');
  ell(ctx, 238, 318, 17, 12, '#fdf6e3');
  circ(ctx, 226, 313, 5, '#241233');
  circ(ctx, 248, 302, 4, '#241233'); circ(ctx, 266, 302, 4, '#241233');
  circ(ctx, 249.5, 300.5, 1.4, '#fff'); circ(ctx, 267.5, 300.5, 1.4, '#fff');
  ell(ctx, 236, 312, 6, 3.6, 'rgba(232,139,176,0.75)');
  if (!changed('bowtie')) {
    poly(ctx, [[272, 330], [252, 320], [252, 340]], '#2e6b7a');
    poly(ctx, [[272, 330], [292, 320], [292, 340]], '#2e6b7a');
    circ(ctx, 272, 330, 5.5, '#1d4a56');
  }
  // signpost — diff: the arrow points the other way
  rect(ctx, 388, 300, 8, 74, '#6e4514');
  const dir = changed('sign') ? -1 : 1;
  poly(ctx, [[360, 292], [424, 292], [424 + dir * 14, 302], [424, 312], [360, 312]], '#a9762f');
  if (dir < 0) poly(ctx, [[424, 292], [360, 292], [346, 302], [360, 312], [424, 312]], '#a9762f');
  circ(ctx, 392, 302, 3, '#4a2f18');
  // mushrooms — diff: the big cap changes colour
  mushroom(ctx, 452, 388, 1.25, changed('mushroom') ? '#7a5ea8' : '#c94f4f');
  mushroom(ctx, 414, 398, .8, '#e8734a');
  mushroom(ctx, 486, 402, .65, '#c94f4f');
  // flower patch — diff: the pink blooms turn yellow
  const bloom = changed('flowers') ? '#f4c95d' : '#e88bb0';
  flower(ctx, 58, 398, 1.15, bloom); flower(ctx, 88, 406, .95, bloom);
  flower(ctx, 118, 396, 1.05, '#fdf6e3'); flower(ctx, 148, 408, .9, bloom);
  flower(ctx, 500, 356, .9, '#e88bb0'); flower(ctx, 172, 386, .85, '#b8a6e8');
  grassTufts(ctx, 21, 356, 414, '#2c6e54', 40);
  // fireflies
  const r = rng(31);
  for (let i = 0; i < 16; i++) circ(ctx, 30 + r() * 500, 190 + r() * 170, 2.2, 'rgba(255,233,160,0.9)');
  grain(ctx, 41);
}

/* ================= Act II — The Coral Court ================= */
function paintCoral(ctx, changed) {
  const sea = ctx.createLinearGradient(0, 0, 0, H);
  sea.addColorStop(0, '#7fd4d9'); sea.addColorStop(.5, '#2e8fa8'); sea.addColorStop(1, '#175d7d');
  rect(ctx, 0, 0, W, H, sea);
  // god rays
  ctx.save(); ctx.globalAlpha = .13; ctx.fillStyle = '#fffbe8';
  for (const x of [70, 190, 320, 450]) poly(ctx, [[x, 0], [x + 44, 0], [x + 96, 300], [x + 10, 300]], '#fffbe8');
  ctx.restore();
  scallopBand(ctx, 356, 8, 140, '#e8d29a', 20);
  scallopBand(ctx, 384, 7, 120, '#dcbd7e', 70);
  // distant reef silhouettes
  ell(ctx, 60, 360, 90, 42, 'rgba(23,93,125,0.55)');
  ell(ctx, 510, 366, 96, 48, 'rgba(23,93,125,0.55)');
  // seaweed
  for (const [x, hgt, c] of [[36, 150, '#2e8f6e'], [62, 110, '#3aa87e'], [508, 140, '#2e8f6e'], [534, 100, '#3aa87e'], [150, 74, '#3aa87e']]) {
    ctx.beginPath(); ctx.moveTo(x, 392);
    ctx.quadraticCurveTo(x - 14, 392 - hgt * .5, x + 4, 392 - hgt);
    ctx.quadraticCurveTo(x + 16, 392 - hgt * .5, x + 12, 392);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  }
  // coral fans — diff: the left fan changes colour
  const fan = (x, y, s, c) => {
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + i * 12 * s, y - 34 * s, x + i * 17 * s, y - 58 * s);
      ctx.strokeStyle = c; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.stroke();
      circ(ctx, x + i * 17 * s, y - 58 * s, 5 * s, c);
    }
  };
  fan(104, 392, 1.05, changed('coral') ? '#b8a6e8' : '#f08bb0');
  fan(462, 394, .9, '#f4a259');
  fan(196, 398, .62, '#f08bb0');
  // turtle, centre — diff: one shell spot is missing
  ell(ctx, 282, 300, 76, 15, 'rgba(10,50,70,0.25)');
  ell(ctx, 206, 262, 26, 11, '#3aa87e', .6); ell(ctx, 356, 262, 26, 11, '#3aa87e', -.6);
  ell(ctx, 222, 292, 24, 10, '#2e8f6e', -.5); ell(ctx, 342, 292, 24, 10, '#2e8f6e', .5);
  ell(ctx, 282, 258, 74, 50, '#2e8f6e');
  ell(ctx, 282, 250, 62, 42, '#57b98a');
  ell(ctx, 282, 248, 30, 24, '#3aa87e');
  circ(ctx, 238, 238, 13, '#3aa87e'); circ(ctx, 326, 238, 13, '#3aa87e');
  circ(ctx, 252, 272, 11, '#3aa87e'); circ(ctx, 314, 272, 11, '#3aa87e');
  if (!changed('turtleSpot')) circ(ctx, 282, 222, 10, '#3aa87e');
  circ(ctx, 368, 240, 19, '#57b98a');
  circ(ctx, 374, 236, 3.4, '#12303e'); circ(ctx, 375.2, 234.8, 1.2, '#fff');
  arcStroke(ctx, 376, 246, 7, .2, 1.7, '#175d3d', 2);
  ell(ctx, 362, 250, 5, 3, 'rgba(240,139,176,0.8)');
  // jellyfish — diff: it trades pink for violet
  const jelly = changed('jelly') ? '#b8a6e8' : '#f2a7c3';
  circ(ctx, 112, 104, 38, 'rgba(255,255,255,0.16)');
  ctx.beginPath(); ctx.arc(112, 108, 30, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = jelly; ctx.fill();
  ell(ctx, 112, 108, 30, 7, jelly);
  circ(ctx, 100, 92, 4, 'rgba(255,255,255,0.65)'); circ(ctx, 122, 86, 3, 'rgba(255,255,255,0.65)');
  circ(ctx, 104, 104, 2.6, '#5b2a52'); circ(ctx, 120, 104, 2.6, '#5b2a52');
  for (let i = 0; i < 5; i++) {
    const x = 90 + i * 11;
    ctx.beginPath(); ctx.moveTo(x, 112);
    ctx.bezierCurveTo(x - 7, 132, x + 7, 146, x - 2, 168);
    ctx.strokeStyle = jelly; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.stroke();
  }
  // fish school — diff: the leader loses its stripe
  fish(ctx, 420, 96, 1.05, '#f4c95d', -1, changed('fishStripe') ? null : '#e8734a');
  fish(ctx, 468, 128, .85, '#f08bb0', -1, '#fdf6e3');
  fish(ctx, 392, 140, .75, '#7fd4d9', -1, '#175d7d');
  fish(ctx, 500, 84, .65, '#f4a259', -1, null);
  fish(ctx, 150, 196, .8, '#f4a259', 1, '#c94f4f');
  // seahorse — diff: its belly fin disappears
  ctx.beginPath();
  ctx.moveTo(492, 268);
  ctx.bezierCurveTo(516, 250, 520, 214, 498, 196);
  ctx.bezierCurveTo(484, 184, 486, 166, 502, 162);
  ctx.lineTo(522, 170); ctx.lineTo(506, 180);
  ctx.bezierCurveTo(522, 206, 524, 244, 508, 272);
  ctx.bezierCurveTo(500, 286, 484, 288, 480, 278);
  ctx.closePath(); ctx.fillStyle = '#f4a259'; ctx.fill();
  circ(ctx, 500, 172, 2.6, '#5b3418');
  for (const y of [206, 224, 242]) arcStroke(ctx, 504, y, 12, -.6, 1.2, 'rgba(160,90,30,0.55)', 2.4);
  if (!changed('seahorseFin')) ell(ctx, 488, 228, 13, 7, '#f7dc8f', -.7);
  star5(ctx, 502, 156, 7, '#f4c95d');
  // treasure chest — diff: the big gem changes colour
  rrect(ctx, 196, 344, 92, 44, 6, '#7a4a26');
  ctx.beginPath(); ctx.arc(242, 346, 46, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#8a5a30'; ctx.fill();
  rect(ctx, 196, 340, 92, 9, '#5a3a1e');
  rect(ctx, 234, 306, 16, 82, '#c9a86a');
  circ(ctx, 242, 352, 9, '#e8b860'); circ(ctx, 242, 352, 4, '#8f5d1d');
  circ(ctx, 214, 330, 7, '#f4c95d'); circ(ctx, 270, 330, 7, '#f4c95d');
  poly(ctx, [[242, 306], [254, 320], [242, 334], [230, 320]], changed('gem') ? '#57b98a' : '#c94f6e');
  // open shell with pearl — diff: the pearl is gone
  ell(ctx, 356, 392, 34, 10, 'rgba(10,50,70,0.2)');
  ctx.beginPath(); ctx.arc(356, 390, 30, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#f2d7e0'; ctx.fill();
  for (let i = -2; i <= 2; i++) line(ctx, 356, 390, 356 + i * 13, 366 + Math.abs(i) * 5, 'rgba(190,120,150,0.6)', 2);
  ell(ctx, 356, 392, 32, 9, '#e8b8c8');
  if (!changed('pearl')) { circ(ctx, 356, 380, 10, '#fff8ee'); circ(ctx, 352, 376, 3.4, '#ffffff'); }
  // starfish + shells on the sand
  star5(ctx, 120, 402, 17, '#f08b5e', -.4);
  circ(ctx, 120, 402, 3, '#c95f28');
  ell(ctx, 438, 404, 15, 9, '#f2d7e0'); ell(ctx, 70, 404, 12, 8, '#f7dc8f');
  // bubbles — diff: one extra bubble joins the column
  const bubbles = [[322, 176, 6], [334, 146, 8], [326, 112, 5], [340, 82, 7], [180, 150, 5], [190, 118, 7]];
  if (changed('bubble')) bubbles.push([348, 52, 6]);
  for (const [x, y, r] of bubbles) {
    circ(ctx, x, y, r, 'rgba(255,255,255,0.28)');
    arcStroke(ctx, x, y, r, Math.PI * .9, Math.PI * 1.5, 'rgba(255,255,255,0.85)', 1.8);
  }
  grain(ctx, 43);
}

/* ================= Act III — The Dune Caravan ================= */
function paintDune(ctx, changed) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#f7b267'); sky.addColorStop(.55, '#f4845f'); sky.addColorStop(1, '#e8a87c');
  rect(ctx, 0, 0, W, H, sky);
  // sun with paper rays — diff: two rays go missing
  const rays = changed('sunRays') ? 10 : 12;
  for (let i = 0; i < rays; i++) {
    const a = i / rays * Math.PI * 2;
    line(ctx, 96 + Math.cos(a) * 44, 84 + Math.sin(a) * 44,
         96 + Math.cos(a) * 60, 84 + Math.sin(a) * 60, '#f7dc8f', 6);
  }
  circ(ctx, 96, 84, 40, '#f9e29c'); circ(ctx, 96, 84, 31, '#f4c95d');
  circ(ctx, 86, 78, 3.4, '#8f5d1d'); circ(ctx, 106, 78, 3.4, '#8f5d1d');
  arcStroke(ctx, 96, 88, 13, .25, Math.PI - .25, '#8f5d1d', 3);
  cloud(ctx, 300, 62, .85, 'rgba(253,240,220,0.9)');
  cloud(ctx, 468, 96, .65, 'rgba(253,240,220,0.8)');
  // distant dunes + tiny caravan silhouettes
  scallopBand(ctx, 252, 16, 260, '#e08a5a', 40);
  for (const [x, s] of [[420, .5], [462, .42], [498, .36]]) {
    ell(ctx, x, 244, 16 * s * 2, 9 * s * 2, '#a85a38');
    circ(ctx, x + 18 * s * 2, 232, 6 * s * 2, '#a85a38');
  }
  scallopBand(ctx, 316, 13, 210, '#eeb27a', 110);
  scallopBand(ctx, 366, 9, 170, '#f2c48d', 20);
  // palm — diff: one coconut drops away
  ctx.beginPath(); ctx.moveTo(74, 392);
  ctx.quadraticCurveTo(88, 300, 118, 226);
  ctx.lineWidth = 13; ctx.strokeStyle = '#8a5a30'; ctx.lineCap = 'round'; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (.08 + i * .17);
    ctx.beginPath(); ctx.moveTo(118, 222);
    ctx.quadraticCurveTo(118 + Math.cos(a) * 52, 222 - Math.sin(a) * 44 - 16,
                         118 + Math.cos(a) * 86, 222 - Math.sin(a) * 30 + 26);
    ctx.strokeStyle = '#3e8f5a'; ctx.lineWidth = 7; ctx.stroke();
  }
  circ(ctx, 108, 232, 8, '#6e4514'); circ(ctx, 126, 234, 8, '#6e4514');
  if (!changed('coconut')) circ(ctx, 117, 244, 8, '#8a5a30');
  // tent — diff: the pennant changes colour
  poly(ctx, [[352, 392], [452, 392], [402, 268]], '#c94f4f');
  poly(ctx, [[402, 268], [452, 392], [402, 392]], '#b03e3e');
  poly(ctx, [[378, 392], [426, 392], [402, 318]], '#571631');
  poly(ctx, [[402, 318], [426, 392], [402, 392]], '#3d0f22');
  line(ctx, 402, 268, 402, 238, '#6e4514', 4);
  poly(ctx, [[402, 238], [402, 256], [434, 247]], changed('pennant') ? '#2e8fa8' : '#f4c95d');
  bunting(ctx, 356, 330, 448, 330, 20, ['#f4c95d', '#7fb069', '#e88bb0', '#fdf6e3'], 7, 12);
  lantern(ctx, 344, 356, .75, '#f4c95d');
  lantern(ctx, 462, 356, .75, '#e8734a');
  // camel, centre — diff: the saddle blanket pattern changes
  ell(ctx, 232, 394, 78, 12, 'rgba(140,80,40,0.30)');
  for (const [x, bend] of [[186, 4], [210, -4], [262, -4], [284, 4]]) {
    line(ctx, x, 336, x + bend, 368, '#c98a4b', 11);
    line(ctx, x + bend, 368, x, 392, '#c98a4b', 9);
    ell(ctx, x + 3, 394, 9, 4.5, '#a86e36');
  }
  ell(ctx, 234, 322, 66, 34, '#d99e57');
  ell(ctx, 214, 296, 26, 20, '#d99e57'); ell(ctx, 256, 296, 26, 20, '#d99e57');
  ctx.beginPath(); ctx.moveTo(288, 306);
  ctx.quadraticCurveTo(322, 282, 326, 238);
  ctx.lineWidth = 21; ctx.strokeStyle = '#d99e57'; ctx.lineCap = 'round'; ctx.stroke();
  ell(ctx, 334, 230, 20, 13, '#e2ab66', -.3);
  ell(ctx, 350, 238, 11, 8, '#eec088', -.3);
  circ(ctx, 330, 224, 3.4, '#4a2f18'); circ(ctx, 331.2, 222.8, 1.2, '#fff');
  poly(ctx, [[318, 214], [312, 198], [326, 208]], '#c98a4b');
  line(ctx, 322, 246, 306, 286, '#7a2340', 3); // bridle rein
  circ(ctx, 306, 288, 5, '#f4c95d');
  line(ctx, 170, 310, 156, 352, '#c98a4b', 7);
  circ(ctx, 155, 356, 7, '#8a5a30');
  // blanket
  rrect(ctx, 196, 282, 78, 44, 8, '#7a2340');
  rrect(ctx, 196, 282, 78, 10, 5, '#f4c95d');
  if (changed('blanket')) {
    for (const x of [214, 235, 256]) circ(ctx, x, 306, 7, '#f4c95d');
  } else {
    for (const x of [214, 235, 256]) poly(ctx, [[x, 296], [x + 9, 306], [x, 316], [x - 9, 306]], '#f4c95d');
  }
  for (let i = 0; i < 6; i++) line(ctx, 202 + i * 13, 326, 202 + i * 13, 336, '#f4c95d', 3);
  // rug + pots — diff: the tall pot loses its stripe
  poly(ctx, [[96, 406], [196, 406], [214, 390], [82, 390]], '#a83a5e');
  poly(ctx, [[146, 388], [162, 398], [146, 408], [130, 398]], '#f4c95d');
  const pot = (x, y, s, c, stripe) => {
    ell(ctx, x, y, 15 * s, 17 * s, c);
    rect(ctx, x - 7 * s, y - 24 * s, 14 * s, 9 * s, c);
    if (stripe) ell(ctx, x, y - 2 * s, 15.4 * s, 4.5 * s, '#fdf6e3');
  };
  pot(128, 378, 1, '#b85c38', !changed('potStripe'));
  pot(162, 384, .78, '#2e8fa8', true);
  // cactus — diff: its flower is gone
  rrect(ctx, 500, 318, 20, 74, 10, '#3e8f5a');
  rrect(ctx, 478, 338, 14, 34, 7, '#3e8f5a'); rect(ctx, 478, 362, 30, 12, '#3e8f5a');
  rrect(ctx, 528, 330, 13, 28, 6, '#357a4c'); rect(ctx, 512, 350, 29, 11, '#357a4c');
  for (const [x, y] of [[506, 336], [514, 356], [505, 374], [485, 348]]) circ(ctx, x, y, 1.8, '#fdf6e3');
  if (!changed('cactusFlower')) flower(ctx, 510, 316, 1.1, '#e88bb0');
  // bird with a scarf — diff: scarf colour
  bird(ctx, 452, 168, 1.15, '#fdf6e3', -1);
  poly(ctx, [[440, 176], [452, 172], [448, 192], [436, 188]], changed('birdScarf') ? '#2e8fa8' : '#c94f4f');
  grassTufts(ctx, 51, 384, 414, '#c98a4b', 22);
  grain(ctx, 53);
}

/* ================= Act IV — The Snow Post Village ================= */
function paintSnow(ctx, changed) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#2c3a6e'); sky.addColorStop(.6, '#5a6fa8'); sky.addColorStop(1, '#a8bde0');
  rect(ctx, 0, 0, W, H, sky);
  skyStars(ctx, 61, 60, '#fdf3da', 170);
  crescent(ctx, 72, 64, 26, '#f7dc8f', '#35477c', 1);
  cloud(ctx, 210, 52, .8, 'rgba(253,246,227,0.85)');
  cloud(ctx, 452, 44, .7, 'rgba(253,246,227,0.75)');
  scallopBand(ctx, 300, 12, 220, '#dbe7f7', 30);
  scallopBand(ctx, 352, 9, 180, '#eef4fc', 90);
  // houses
  house(ctx, 128, 352, 118, 96, '#a83a5e', '#571631', { chimney: true });
  house(ctx, 300, 344, 104, 84, '#2e6b7a', '#1d4a56', { chimney: true, door: '#571631' });
  house(ctx, 452, 354, 110, 92, '#c9762c', '#7a3a1e', { chimney: false });
  // snow caps — diff: the middle roof loses its snow
  const snowCap = (x, y, w) => {
    poly(ctx, [[x - w / 2 - 10, y], [x + w / 2 + 10, y], [x, y - w * .30]], '#ffffff');
    ell(ctx, x, y - w * .30, 16, 7, '#ffffff');
  };
  snowCap(128, 258, 118);
  if (!changed('roofSnow')) snowCap(300, 262, 104);
  snowCap(452, 264, 110);
  // chimney smoke — diff: one puff fewer
  const puffs = changed('smoke') ? 2 : 3;
  for (let i = 0; i < puffs; i++) circ(ctx, 162 + i * 13, 206 - i * 17, 9 + i * 3.5, 'rgba(253,246,227,0.85)');
  for (let i = 0; i < 3; i++) circ(ctx, 330 + i * 12, 216 - i * 16, 8 + i * 3, 'rgba(253,246,227,0.8)');
  // cat in the pink house window — diff: the cat has wandered off
  if (!changed('windowCat')) {
    circ(ctx, 104, 302, 9, '#3a2a4a');
    poly(ctx, [[97, 296], [95, 286], [103, 293]], '#3a2a4a');
    poly(ctx, [[111, 296], [113, 286], [105, 293]], '#3a2a4a');
    circ(ctx, 101, 301, 1.6, '#f4c95d'); circ(ctx, 107, 301, 1.6, '#f4c95d');
  }
  // wreath on the teal door — diff: its bow changes colour
  circ(ctx, 300, 312, 13, '#2c6e54'); circ(ctx, 300, 312, 7.5, '#571631');
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    circ(ctx, 300 + Math.cos(a) * 11, 312 + Math.sin(a) * 11, 2.4, '#c94f4f');
  }
  const bow = changed('wreathBow') ? '#f4c95d' : '#c94f4f';
  poly(ctx, [[300, 326], [288, 319], [288, 333]], bow);
  poly(ctx, [[300, 326], [312, 319], [312, 333]], bow);
  // lamppost — diff: the lamp glows a different colour
  rect(ctx, 196, 300, 6, 84, '#2c2a4a');
  circ(ctx, 199, 286, 26, changed('lamp') ? 'rgba(150,220,255,0.35)' : 'rgba(244,201,93,0.38)');
  rrect(ctx, 188, 272, 22, 28, 6, changed('lamp') ? '#bfe9ff' : '#ffd98a');
  poly(ctx, [[184, 272], [214, 272], [199, 258]], '#2c2a4a');
  ell(ctx, 199, 258, 13, 5, '#ffffff');
  // snowman — diff: the carrot nose points up instead of out
  ell(ctx, 398, 404, 40, 9, 'rgba(120,150,200,0.35)');
  circ(ctx, 398, 376, 27, '#ffffff'); circ(ctx, 398, 336, 19, '#ffffff');
  circ(ctx, 391, 332, 2.6, '#241233'); circ(ctx, 405, 332, 2.6, '#241233');
  arcStroke(ctx, 398, 340, 8, .3, Math.PI - .3, '#8aa4c8', 2);
  if (changed('carrot')) poly(ctx, [[394, 338], [402, 338], [404, 316]], '#e8734a');
  else poly(ctx, [[396, 336], [396, 344], [422, 341]], '#e8734a');
  rrect(ctx, 380, 350, 36, 10, 5, '#c94f4f');
  poly(ctx, [[408, 356], [420, 356], [418, 382], [406, 380]], '#a83a5e');
  circ(ctx, 398, 370, 3, '#2c2a4a'); circ(ctx, 398, 384, 3, '#2c2a4a');
  line(ctx, 374, 362, 348, 342, '#6e4514', 4); line(ctx, 422, 362, 446, 346, '#6e4514', 4);
  // post box — diff: a letter is poking out (or not)
  rrect(ctx, 62, 336, 42, 58, 8, '#c0392b');
  ctx.beginPath(); ctx.arc(83, 338, 21, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#a93226'; ctx.fill();
  ell(ctx, 83, 318, 22, 7, '#ffffff');
  rrect(ctx, 70, 344, 26, 6, 3, '#571631');
  if (!changed('letter')) {
    ctx.save(); ctx.translate(83, 338); ctx.rotate(-.16);
    rrect(ctx, -13, -14, 26, 17, 2, '#fdf6e3');
    poly(ctx, [[-13, -14], [13, -14], [0, -3]], '#e8d9b0');
    ctx.restore();
  }
  circ(ctx, 83, 368, 7, '#f4c95d');
  // sled with a gift — diff: the gift wrap changes colour
  line(ctx, 150, 402, 228, 402, '#8a5a30', 5);
  ctx.beginPath(); ctx.arc(232, 396, 9, -1.2, 1.4);
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 5; ctx.stroke();
  rect(ctx, 158, 388, 58, 7, '#a9762f');
  line(ctx, 166, 395, 166, 402, '#8a5a30', 4); line(ctx, 206, 395, 206, 402, '#8a5a30', 4);
  rrect(ctx, 172, 362, 34, 27, 3, changed('gift') ? '#2e8fa8' : '#7a5ea8');
  rect(ctx, 186, 362, 6, 27, '#f4c95d'); rect(ctx, 172, 372, 34, 5, '#f4c95d');
  ell(ctx, 183, 359, 7, 4.5, '#f4c95d', -.5); ell(ctx, 196, 359, 7, 4.5, '#f4c95d', .5);
  // pines with snow
  pine(ctx, 36, 356, 1.15, '#2c5f4e'); pine(ctx, 528, 360, 1.25, '#2c5f4e');
  pine(ctx, 492, 344, .8, '#35755a');
  ell(ctx, 36, 302, 15, 6, '#ffffff'); ell(ctx, 528, 300, 16, 6, '#ffffff');
  // footprints — diff: the trail stops early
  const prints = changed('footprints') ? 3 : 6;
  for (let i = 0; i < prints; i++) {
    ell(ctx, 250 + i * 17, 404 - (i % 2) * 7, 5.5, 3.4, 'rgba(140,170,215,0.75)', .4);
  }
  // falling snow, identical on both twins
  const r = rng(67);
  for (let i = 0; i < 90; i++) circ(ctx, r() * W, r() * H, .9 + r() * 2, 'rgba(255,255,255,0.9)');
  grain(ctx, 71);
}

/* ================= Act V — The Starlight Observatory ================= */
function paintStars(ctx, changed) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#12082b'); sky.addColorStop(.6, '#2a1454'); sky.addColorStop(1, '#4a2358');
  rect(ctx, 0, 0, W, H, sky);
  skyStars(ctx, 83, 130, '#fdf3da', 330);
  // ringed planet — diff: the ring is gone
  circ(ctx, 452, 84, 46, 'rgba(184,166,232,0.20)');
  circ(ctx, 452, 84, 30, '#b8a6e8');
  ell(ctx, 440, 74, 18, 8, '#cdbdf2', -.4); ell(ctx, 464, 96, 14, 6, '#9a84d4', -.4);
  if (!changed('planetRing')) {
    ctx.beginPath(); ctx.ellipse(452, 88, 52, 13, -.28, 0, Math.PI * 2);
    ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(452, 88, 52, 13, -.28, Math.PI * .95, Math.PI * 1.85);
    ctx.strokeStyle = '#e8a84a'; ctx.lineWidth = 6; ctx.stroke();
  }
  circ(ctx, 512, 150, 11, '#e88bb0'); ell(ctx, 508, 146, 6, 3, '#f2b8d0', -.4);
  // comet — diff: its tail is shorter
  const tail = changed('comet') ? 46 : 92;
  for (let i = 0; i < 3; i++) {
    poly(ctx, [[150, 78 + i * 7], [150 - tail, 44 + i * 13], [150 - tail * .8, 66 + i * 11]],
      ['rgba(150,220,255,0.55)', 'rgba(184,166,232,0.45)', 'rgba(253,243,218,0.4)'][i]);
  }
  circ(ctx, 152, 82, 11, '#eaf7ff'); circ(ctx, 152, 82, 6, '#ffffff');
  // constellation — diff: one star is missing from the cat
  const cat = [[238, 66], [268, 48], [296, 62], [310, 92], [284, 112], [254, 104]];
  for (let i = 0; i < cat.length - 1; i++) {
    line(ctx, cat[i][0], cat[i][1], cat[i + 1][0], cat[i + 1][1], 'rgba(253,243,218,0.45)', 1.6, [4, 4]);
  }
  cat.forEach(([x, y], i) => {
    if (changed('constellation') && i === 3) return;
    sparkle(ctx, x, y, 8, '#fdf3da');
  });
  // moon-phase banner — diff: the middle moon is full instead of half
  bunting(ctx, 30, 128, 196, 116, 26, ['#f4c95d'], 0, 1);
  const phases = [0, 1, 2, 3, 4];
  phases.forEach((p, i) => {
    const x = 48 + i * 34, y = 138 + Math.sin(i / 4 * Math.PI) * 12;
    circ(ctx, x, y, 11, '#3a2a5e');
    const lit = (changed('moonPhase') && i === 2) ? 4 : p;
    if (lit === 0) crescent(ctx, x, y, 10, '#f7dc8f', '#3a2a5e', 1);
    else if (lit === 1) { ctx.beginPath(); ctx.arc(x, y, 10, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = '#f7dc8f'; ctx.fill(); }
    else if (lit === 2) circ(ctx, x, y, 10, '#f7dc8f');
    else if (lit === 3) { ctx.beginPath(); ctx.arc(x, y, 10, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = '#f7dc8f'; ctx.fill(); }
    else crescent(ctx, x, y, 10, '#f7dc8f', '#3a2a5e', -1);
  });
  // rooftops
  poly(ctx, [[0, 420], [0, 356], [150, 322], [300, 356], [300, 420]], '#241233');
  poly(ctx, [[280, 420], [280, 368], [430, 338], [560, 372], [560, 420]], '#1c0d2e');
  for (const [x, y] of [[52, 372], [104, 384], [196, 376], [356, 384], [470, 390], [516, 382]]) {
    rrect(ctx, x, y, 17, 22, 3, '#ffd98a');
    line(ctx, x + 8.5, y, x + 8.5, y + 22, 'rgba(74,47,24,.55)', 1.6);
  }
  // observatory dome + telescope — diff: the telescope stripe colour
  rect(ctx, 196, 300, 128, 78, '#5a4a7a');
  ctx.beginPath(); ctx.arc(260, 302, 66, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#8a76b8'; ctx.fill();
  poly(ctx, [[252, 302], [252, 240], [286, 228], [292, 302]], '#241233');
  ctx.save(); ctx.translate(272, 262); ctx.rotate(-.62);
  rrect(ctx, -16, -13, 118, 26, 12, '#e8b860');
  rrect(ctx, 66, -13, 18, 26, 6, changed('telescope') ? '#2e8fa8' : '#c94f4f');
  rrect(ctx, 96, -16, 14, 32, 6, '#8f5d1d');
  ell(ctx, 110, 0, 5, 13, '#bfe9ff');
  ctx.restore();
  circ(ctx, 260, 302, 9, '#f4c95d');
  rrect(ctx, 240, 330, 40, 48, 8, '#3a2a5e');
  circ(ctx, 270, 356, 3, '#f4c95d');
  // flag on the dome — diff: flag colour
  line(ctx, 206, 252, 206, 214, '#e8d9b0', 3.4);
  poly(ctx, [[206, 214], [206, 232], [236, 223]], changed('flag') ? '#57b98a' : '#e88bb0');
  star5(ctx, 215, 223, 5, '#fdf6e3');
  // rocket — diff: its round window is dark
  ctx.save(); ctx.translate(96, 268); ctx.rotate(.5);
  ell(ctx, 0, 0, 21, 44, '#fdf6e3');
  poly(ctx, [[-21, -26], [21, -26], [0, -64]], '#c94f4f');
  poly(ctx, [[-19, 26], [-42, 58], [-16, 52]], '#c94f4f');
  poly(ctx, [[19, 26], [42, 58], [16, 52]], '#c94f4f');
  circ(ctx, 0, -8, 11, '#8f5d1d');
  circ(ctx, 0, -8, 8.5, changed('rocketWindow') ? '#241233' : '#bfe9ff');
  if (!changed('rocketWindow')) circ(ctx, -3, -11, 2.6, '#ffffff');
  rect(ctx, -21, 16, 42, 8, '#e8b860');
  poly(ctx, [[-10, 46], [10, 46], [0, 78]], '#f4a259');
  poly(ctx, [[-5, 46], [5, 46], [0, 64]], '#f7dc8f');
  ctx.restore();
  // satellite — diff: one solar panel is folded away
  ctx.save(); ctx.translate(366, 138); ctx.rotate(-.3);
  rrect(ctx, -16, -12, 32, 24, 5, '#c9d4e8');
  circ(ctx, 0, 0, 6, '#e8734a');
  rrect(ctx, -64, -10, 42, 20, 3, '#2e6b9e');
  if (!changed('satellite')) rrect(ctx, 22, -10, 42, 20, 3, '#2e6b9e');
  for (const dx of [-56, -42, -28, 30, 44, 58]) line(ctx, dx, -10, dx, 10, 'rgba(255,255,255,0.4)', 1.6);
  line(ctx, 0, 12, 0, 26, '#c9d4e8', 3);
  ctx.beginPath(); ctx.arc(0, 30, 10, Math.PI * .15, Math.PI * .85);
  ctx.strokeStyle = '#c9d4e8'; ctx.lineWidth = 3.4; ctx.stroke();
  ctx.restore();
  // astronaut cat on the roof — diff: its chest light colour
  circ(ctx, 452, 322, 21, 'rgba(191,233,255,0.35)');
  circ(ctx, 452, 324, 14, '#f2a259');
  poly(ctx, [[441, 315], [439, 304], [449, 311]], '#f2a259');
  poly(ctx, [[463, 315], [465, 304], [455, 311]], '#f2a259');
  circ(ctx, 447, 323, 2.2, '#241233'); circ(ctx, 457, 323, 2.2, '#241233');
  ell(ctx, 452, 329, 3.4, 2.4, '#e88bb0');
  rrect(ctx, 434, 340, 36, 34, 10, '#fdf6e3');
  circ(ctx, 452, 352, 6, changed('catLight') ? '#57b98a' : '#c94f4f');
  circ(ctx, 440, 364, 3.4, '#2e8fa8'); circ(ctx, 464, 364, 3.4, '#f4c95d');
  ell(ctx, 428, 352, 8, 13, '#fdf6e3', .5); ell(ctx, 476, 346, 8, 13, '#fdf6e3', -.7);
  // potted alien plant — diff: its flower is missing
  poly(ctx, [[66, 392], [104, 392], [98, 420], [72, 420]], '#c9762c');
  rect(ctx, 62, 384, 46, 10, '#a85a24');
  line(ctx, 85, 386, 85, 352, '#3aa87e', 5);
  ell(ctx, 70, 366, 13, 6, '#57b98a', -.6); ell(ctx, 100, 360, 13, 6, '#57b98a', .6);
  if (!changed('alienFlower')) {
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      ell(ctx, 85 + Math.cos(a) * 10, 344 + Math.sin(a) * 10, 8, 5, '#e88bb0', a);
    }
    circ(ctx, 85, 344, 6, '#f4c95d');
  } else {
    circ(ctx, 85, 348, 7, '#3aa87e');
  }
  grain(ctx, 89);
}

/* ================= registry ================= */
export const ACTS = [
  {
    name: 'The Foxwood Stage', time: 180, paint: paintFoxwood,
    blurb: 'A fox, an owl, and a moon that cannot sit still.',
    diffs: [
      { id: 'moon', x: 478, y: 62, r: 34, label: 'the moon turned around' },
      { id: 'owlHat', x: 104, y: 100, r: 30, label: "the owl's hat vanished" },
      { id: 'lantern', x: 218, y: 126, r: 30, label: 'a lantern went missing' },
      { id: 'pineStar', x: 52, y: 204, r: 26, label: 'the pine lost its gold star' },
      { id: 'bowtie', x: 272, y: 330, r: 28, label: "the fox's bow tie is gone" },
      { id: 'sign', x: 392, y: 302, r: 34, label: 'the signpost points the other way' },
      { id: 'mushroom', x: 452, y: 372, r: 30, label: 'the big mushroom changed colour' },
      { id: 'flowers', x: 88, y: 392, r: 36, label: 'the pink blooms turned yellow' },
    ],
  },
  {
    name: 'The Coral Court', time: 200, paint: paintCoral,
    blurb: 'A turtle holds court; the reef keeps secrets.',
    diffs: [
      { id: 'jelly', x: 112, y: 104, r: 36, label: 'the jellyfish turned violet' },
      { id: 'fishStripe', x: 420, y: 96, r: 30, label: 'the lead fish lost its stripe' },
      { id: 'bubble', x: 348, y: 52, r: 24, label: 'an extra bubble joined the column' },
      { id: 'turtleSpot', x: 282, y: 222, r: 26, label: 'a spot is missing from the shell' },
      { id: 'seahorseFin', x: 488, y: 228, r: 26, label: "the seahorse's fin disappeared" },
      { id: 'coral', x: 104, y: 352, r: 38, label: 'the coral fan changed colour' },
      { id: 'gem', x: 242, y: 320, r: 26, label: 'the treasure gem turned green' },
      { id: 'pearl', x: 356, y: 380, r: 28, label: 'the pearl is gone from its shell' },
    ],
  },
  {
    name: 'The Dune Caravan', time: 210, paint: paintDune,
    blurb: 'One camel, one tent, and a sun that smiles.',
    diffs: [
      { id: 'sunRays', x: 96, y: 84, r: 46, label: 'the sun lost two rays' },
      { id: 'coconut', x: 117, y: 240, r: 26, label: 'a coconut dropped from the palm' },
      { id: 'birdScarf', x: 444, y: 180, r: 26, label: "the bird's scarf changed colour" },
      { id: 'pennant', x: 418, y: 247, r: 26, label: 'the tent pennant changed colour' },
      { id: 'blanket', x: 235, y: 306, r: 38, label: 'the saddle blanket pattern changed' },
      { id: 'potStripe', x: 128, y: 376, r: 28, label: 'the tall pot lost its stripe' },
      { id: 'cactusFlower', x: 510, y: 308, r: 26, label: "the cactus flower is gone" },
    ],
  },
  {
    name: 'The Snow Post Village', time: 230, paint: paintSnow,
    blurb: 'Letters, lamplight, and a snowman with opinions.',
    diffs: [
      { id: 'smoke', x: 188, y: 172, r: 32, label: 'a smoke puff is missing' },
      { id: 'roofSnow', x: 300, y: 248, r: 40, label: 'the middle roof lost its snow' },
      { id: 'windowCat', x: 104, y: 298, r: 26, label: 'the window cat wandered off' },
      { id: 'lamp', x: 199, y: 284, r: 30, label: 'the lamp glows blue now' },
      { id: 'wreathBow', x: 300, y: 320, r: 26, label: 'the wreath bow turned gold' },
      { id: 'letter', x: 83, y: 330, r: 28, label: 'the letter left the post box' },
      { id: 'gift', x: 189, y: 376, r: 30, label: 'the gift wrap changed colour' },
      { id: 'carrot', x: 406, y: 332, r: 28, label: "the snowman's nose points up" },
      { id: 'footprints', x: 318, y: 398, r: 36, label: 'the footprint trail stops early' },
    ],
  },
  {
    name: 'The Starlight Observatory', time: 260, paint: paintStars,
    blurb: 'Ten small changes among the stars. Good luck.',
    diffs: [
      { id: 'comet', x: 104, y: 70, r: 40, label: "the comet's tail grew shorter" },
      { id: 'constellation', x: 310, y: 92, r: 26, label: 'a star left the cat constellation' },
      { id: 'planetRing', x: 452, y: 86, r: 44, label: 'the planet lost its ring' },
      { id: 'moonPhase', x: 116, y: 150, r: 26, label: 'the middle moon is full tonight' },
      { id: 'flag', x: 220, y: 223, r: 26, label: 'the dome flag changed colour' },
      { id: 'telescope', x: 322, y: 224, r: 30, label: 'the telescope stripe changed colour' },
      { id: 'satellite', x: 408, y: 126, r: 34, label: 'a solar panel folded away' },
      { id: 'rocketWindow', x: 102, y: 258, r: 26, label: "the rocket window went dark" },
      { id: 'catLight', x: 452, y: 352, r: 24, label: "the astronaut cat's light turned green" },
      { id: 'alienFlower', x: 85, y: 344, r: 28, label: 'the alien flower has not bloomed' },
    ],
  },
];

export function actTitle(i) {
  return `Act ${ROMAN[i]} — ${ACTS[i].name}`;
}
