/* The final screen's artwork, drawn as vector layers so it stays sharp on any screen.
   Every layer shares the same 1560 x 1170 drawing area and is stacked on the others, so each can be animated on its own. */
function buildFinalCard(card, backdrop, text) {
  let seed = 7;
  const R = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };   // same picture every time
  const n = v => v.toFixed(1);
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  const DEFS = `<defs>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffe694"/><stop offset=".62" stop-color="#f3b62f"/><stop offset="1" stop-color="#b9740f"/></linearGradient>
    <linearGradient id="goldLine" x1="0" x2="1"><stop offset="0" stop-color="#b9740f"/><stop offset=".3" stop-color="#ffe694"/><stop offset=".5" stop-color="#fffbe0"/><stop offset=".7" stop-color="#ffd25c"/><stop offset="1" stop-color="#b9740f"/></linearGradient>
    <linearGradient id="red" x1="0" x2="1"><stop offset="0" stop-color="#7c0209"/><stop offset=".05" stop-color="#f01a22"/><stop offset=".12" stop-color="#c8060f"/><stop offset=".3" stop-color="#b3030c"/><stop offset=".55" stop-color="#a50009"/><stop offset=".82" stop-color="#c8060f"/><stop offset=".93" stop-color="#ff2a30"/><stop offset="1" stop-color="#8a030a"/></linearGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0003" stop-opacity=".45"/></linearGradient>
    <linearGradient id="tailL" x1="0" x2="1"><stop offset="0" stop-color="#c40610"/><stop offset=".45" stop-color="#f21c25"/><stop offset=".8" stop-color="#a3040c"/><stop offset="1" stop-color="#4d0004"/></linearGradient>
    <linearGradient id="tailR" x1="1" x2="0"><stop offset="0" stop-color="#c40610"/><stop offset=".45" stop-color="#f21c25"/><stop offset=".8" stop-color="#a3040c"/><stop offset="1" stop-color="#4d0004"/></linearGradient>
    <radialGradient id="berry" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#f9d067"/><stop offset="1" stop-color="#8f5a0c"/></radialGradient>
    <radialGradient id="holly" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a94"/><stop offset=".35" stop-color="#e3101b"/><stop offset="1" stop-color="#6d0006"/></radialGradient>
    <linearGradient id="petal" x1="0" x2="1"><stop offset="0" stop-color="#6d0006"/><stop offset=".5" stop-color="#d90d18"/><stop offset="1" stop-color="#ff3a3c"/></linearGradient>
    <linearGradient id="petal2" x1="0" x2="1"><stop offset="0" stop-color="#560004"/><stop offset=".6" stop-color="#b60812"/><stop offset="1" stop-color="#e3202a"/></linearGradient>
    <linearGradient id="hat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3a3c"/><stop offset=".45" stop-color="#d90d18"/><stop offset="1" stop-color="#7c0209"/></linearGradient>
    <radialGradient id="fur" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef1f7"/><stop offset="1" stop-color="#b3bccd"/></radialGradient>
    <radialGradient id="flare"><stop offset="0" stop-color="#fff6d0"/><stop offset=".25" stop-color="#ffc93c" stop-opacity=".75"/><stop offset="1" stop-color="#ff9d00" stop-opacity="0"/></radialGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fca4a"/><stop offset="1" stop-color="#14511f"/></linearGradient>
  </defs>`;
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute">${DEFS}</svg>`;
  document.body.appendChild(defs.firstChild);

  const L = {};
  const layer = (key, art, origin) => {
    const d = document.createElement('div'); d.className = 'lay';
    d.style.transformOrigin = `${origin[0] / 15.6}% ${origin[1] / 11.7}%`;
    d.innerHTML = `<svg viewBox="0 0 1560 1170" aria-hidden="true">${art}</svg>`;
    card.appendChild(d); L[key] = d;
  };

  /* ---- plants ---- */
  const GREEN = ['#0e3a1a', '#1b5a25', '#2f7d2d', '#539a33', '#8fc04d'];
  function pine(x0, y0, x1, y1, size = 62) {          // a fir branch from (x0,y0) to its tip (x1,y1)
    const len = Math.hypot(x1 - x0, y1 - y0), dir = Math.atan2(y1 - y0, x1 - x0), sets = GREEN.map(() => '');
    for (let i = 0, c = len * 1.15; i < c; i++) {
      const u = i / c, side = i % 2 ? 1 : -1, a = dir + side * (R(.35, 1.05) * (1 - u * .45)), l = size * (1 - u * .4) * R(.7, 1.1);
      const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, k = Math.min(4, Math.floor(u * 3 + R(0, 2.6)));
      sets[k] += `M${n(x)} ${n(y)}q${n(Math.cos(a - side * .25) * l * .5)} ${n(Math.sin(a - side * .25) * l * .5)} ${n(Math.cos(a) * l)} ${n(Math.sin(a) * l)}`;
    }
    return `<g fill="none" stroke-linecap="round"><path d="M${x0} ${y0}L${x1} ${y1}" stroke="#4a2f14" stroke-width="6"/>${sets.map((d, k) => `<path d="${d}" stroke="${GREEN[k]}" stroke-width="${n(3.6 - k * .35)}"/>`).join('')}</g>`;
  }
  const berry = (x, y, r = 17, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.12}" ry="${r}" fill="url(#berry)" stroke="#7a4a08" stroke-width="1" transform="rotate(${rot} ${x} ${y})"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .22}" fill="#fff"/>`;
  const twig = (pts, x, y) => `<g stroke="#b98426" stroke-width="4" fill="none">${pts.map(p => `<path d="M${x} ${y}Q${(x + p[0]) / 2} ${(y + p[1]) / 2 - 10} ${p[0]} ${p[1]}"/>`).join('')}</g>${pts.map(p => berry(p[0], p[1], p[2], p[3] || 0)).join('')}`;
  const at = art => `<g transform="translate(0 480)">${art}</g>`;       // the ribbon's part of the drawing starts 480 down

  layer('pineL', at(pine(340, 190, 75, 262, 70) + pine(340, 175, 85, 190, 62) + pine(340, 160, 165, 98, 66) + pine(340, 150, 250, 62, 58)
    + twig([[158, 198, 17], [200, 186, 14], [306, 140, 14]], 250, 205)
    + twig([[112, 322, 15, 20], [150, 310, 16, -50], [170, 330, 14, 30], [118, 355, 15, -40], [148, 362, 14, 60]], 215, 300)), [330, 660]);
  layer('pineR', at(pine(1255, 190, 1490, 252, 70) + pine(1255, 175, 1480, 180, 62) + pine(1255, 160, 1395, 85, 66) + pine(1255, 150, 1330, 66, 58)
    + twig([[1400, 186, 18], [1352, 180, 14], [1302, 130, 14]], 1290, 205)), [1260, 660]);

  /* ---- ribbon ---- */
  const tail = (d, edge, top, fill) => `<path d="${d}" fill="url(#${fill})"/><path d="${d}" fill="url(#shade)" opacity=".7"/><path d="${edge}" fill="none" stroke="url(#goldLine)" stroke-width="9"/><path d="${top}" fill="none" stroke="#ffcf5e" stroke-width="3"/>`;
  layer('tailL', at(tail('M345 203C255 198 170 228 110 282L208 318L105 515C165 445 245 408 345 412Z', 'M105 513C165 443 245 406 345 410', 'M345 203C255 198 170 228 110 282', 'tailL')), [380, 780]);
  layer('tailR', at(tail('M1240 211C1325 213 1400 248 1450 303L1365 336L1437 521C1392 462 1310 424 1210 430Z', 'M1437 519C1392 460 1310 422 1210 428', 'M1240 211C1325 213 1400 248 1450 303', 'tailR')), [1190, 780]);
  const PANEL = 'M313 128C330 100 380 90 440 79C620 48 820 39 1060 43C1180 45 1252 62 1279 108C1270 220 1242 330 1222 428C1200 392 1150 368 1060 360C860 346 620 358 480 392C400 412 345 440 327 470C338 360 331 230 313 128Z';
  layer('banner', at(`
    <path d="M327 470C329 424 398 406 412 420C420 468 392 490 366 489C341 488 327 482 327 470Z" fill="#8a030a" stroke="url(#goldLine)" stroke-width="5"/><ellipse cx="371" cy="456" rx="24" ry="17" fill="#3d0003" transform="rotate(-18 371 456)"/>
    <path d="M1222 428C1216 384 1124 364 1109 388C1100 430 1130 456 1166 457C1202 457 1222 444 1222 428Z" fill="#8a030a" stroke="url(#goldLine)" stroke-width="5"/><ellipse cx="1166" cy="424" rx="25" ry="17" fill="#3d0003" transform="rotate(16 1166 424)"/>
    <path d="${PANEL}" fill="url(#red)"/><path d="${PANEL}" fill="url(#shade)"/>
    <path d="M313 128C330 100 380 90 440 79C620 48 820 39 1060 43C1180 45 1252 62 1279 108" fill="none" stroke="url(#goldLine)" stroke-width="8" stroke-linecap="round"/>
    <path d="M327 470C345 440 400 412 480 392C620 358 860 346 1060 360C1150 368 1200 392 1222 428" fill="none" stroke="url(#goldLine)" stroke-width="8" stroke-linecap="round"/>
    <path d="M352 440C420 400 520 375 640 361C800 344 950 341 1062 349C1140 356 1186 376 1212 402" fill="none" stroke="#ffcf5e" stroke-opacity=".55" stroke-width="2.5"/>`), [780, 720]);

  /* ---- the name: gold letters with a dark raised edge, following the ribbon's curve ---- */
  const FONT = `font-family="'Playfair Display',Georgia,serif"`;
  const EDGE = ['#3d1c02', '#5a2c04', '#7d4607', '#a86a14'];
  const line = (id, path, size, width, str) => {
    const t = (look, dy) => `<g transform="translate(0 ${dy})"><text ${FONT} font-weight="800" font-size="${size}" style="font-variant-numeric:lining-nums" ${look}><textPath href="#${id}" textLength="${width}" lengthAdjust="spacingAndGlyphs">${esc(str)}</textPath></text></g>`;
    return at(`<path id="${id}" d="${path}" fill="none"/>`
      + t('fill="#000" fill-opacity=".35" stroke="#000" stroke-opacity=".25" stroke-width="12"', 11)
      + [8, 6, 4, 2].map((d, i) => t(`fill="${EDGE[i]}" stroke="${EDGE[i]}" stroke-width="3"`, d)).join('')
      + t('fill="url(#gold)" stroke="#fff3bf" stroke-width="1.6"', 0));
  };
  layer('line1', line('p1', 'M446 206Q800 164 1180 167', 148, 706, text.lines[0]), [800, 630]);
  layer('line2', line('p2', 'M368 374Q790 298 1250 305', 154, 854, text.lines[1]), [795, 770]);

  layer('pineLow', at(pine(760, 430, 470, 462, 66) + pine(760, 440, 540, 500, 58) + pine(760, 450, 650, 528, 50) + pine(810, 430, 1090, 452, 66) + pine(810, 440, 1030, 492, 58) + pine(810, 450, 930, 520, 50)
    + twig([[597, 398, 17, 50], [636, 402, 15, 40], [572, 444, 18], [617, 457, 15], [660, 450, 12], [604, 484, 11]], 700, 440)
    + twig([[930, 398, 16, -50], [974, 402, 17, -30], [916, 446, 14], [960, 445, 17], [1000, 420, 11]], 870, 440)), [785, 915]);
  const petal = (a, l, w, fill) => `<g transform="rotate(${a})"><path d="M0 0C${l * .25} ${-w} ${l * .6} ${-w * 1.05} ${l} 0C${l * .6} ${w * 1.05} ${l * .25} ${w} 0 0Z" fill="url(#${fill})" stroke="#5a0005" stroke-width="1.5"/><path d="M8 0L${l * .88} 0M${l * .35} 0L${l * .55} ${-w * .5}M${l * .35} 0L${l * .55} ${w * .5}M${l * .55} 0L${l * .72} ${-w * .35}M${l * .55} 0L${l * .72} ${w * .35}" stroke="#ff7a70" stroke-opacity=".45" stroke-width="1.6" fill="none"/></g>`;
  layer('flower', at(`<g transform="translate(787 446)">${[20, 55, 90, 125, 160, 200, 235, 270, 305, 340].map(a => petal(a, 104, 28, 'petal')).join('')}${[0, 38, 72, 108, 142, 180, 216, 252, 288, 324].map(a => petal(a, 72, 22, 'petal2')).join('')}${[0, 60, 120, 180, 240, 300].map(a => berry(Math.round(Math.cos(a / 57.3) * 12), Math.round(Math.sin(a / 57.3) * 12), 7)).join('')}${berry(0, 0, 7)}</g>`), [787, 926]);

  /* ---- tagline ---- */
  const tagText = (look, dy) => `<text x="775" y="${628 + dy}" text-anchor="middle" font-family="'Playball','Segoe Script',cursive" font-size="112" textLength="1190" lengthAdjust="spacingAndGlyphs" ${look}>${esc(text.tagline)}</text>`;
  layer('tag', at(`<g transform="rotate(-1.2 775 620)">${tagText('fill="#2a1500" stroke="#2a1500" stroke-width="6"', 5)}${tagText('fill="url(#gold)"', 0)}</g><path d="M560 662C660 712 830 630 985 682C835 654 690 728 560 662Z" fill="url(#goldLine)"/>`), [775, 1100]);

  /* ---- heading ---- */
  const head = (look, dy) => `<g transform="translate(0 ${dy})" ${look} ${FONT}><text x="392" y="420" font-size="262" font-style="italic" font-weight="700">${esc(text.heading[0])}</text><text x="572" y="355" font-size="134" font-weight="700" textLength="668" lengthAdjust="spacingAndGlyphs">${esc(text.heading.slice(1))}</text><text x="590" y="409" font-size="44" font-weight="700" textLength="512" lengthAdjust="spacing">${esc(text.subheading)}</text></g>`;
  layer('heading', head('fill="#2a1500" stroke="#2a1500" stroke-width="5"', 5) + head('fill="#8f5a0c"', 2.5) + head('fill="url(#gold)"', 0), [800, 340]);
  const leaf = (x, y, r, f) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${f} 1)" d="M0 0Q12 -8 14 -22Q26 -16 36 -26Q44 -16 56 -18Q58 -8 72 -2Q60 4 56 14Q46 10 36 18Q26 8 14 14Q12 4 0 0Z" fill="url(#leaf)" stroke="#0e3a1a" stroke-width="1.5"/>`;
  layer('divider', `<path d="M495 450H750V453H495ZM890 450H1145V453H890Z" fill="url(#goldLine)"/>${leaf(814, 456, 8, -1)}${leaf(826, 456, -8, 1)}${[[806, 458], [834, 458], [820, 446], [820, 474]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="url(#holly)"/>`).join('')}`, [820, 452]);

  // santa hat: cloth, then a fluffy brim and pompom made of small tufts
  let brim = '', pom = '';
  const bz = (a, b, c, d, u) => { const v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; };
  const tuft = (x, y, r) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#fur)"/>`;
  for (let i = 0; i < 110; i++) { const u = i / 109, a = R(0, 6.28), r = R(6, 20); brim += tuft(bz(396, 416, 478, 556, u) + Math.cos(a) * r, bz(322, 262, 218, 220, u) + Math.sin(a) * r, R(8, 14)); }
  for (let i = 0; i < 46; i++) { const a = R(0, 6.28), r = R(4, 27); pom += tuft(352 + Math.cos(a) * r, 376 + Math.sin(a) * r, R(8, 13)); }
  layer('hat', `<path d="M396 310C374 272 372 268 368 352L336 350C306 282 312 232 346 203C368 162 408 140 448 146C500 152 538 184 560 212C486 210 432 244 396 310Z" fill="url(#hat)"/><path d="M348 340C340 280 352 236 396 196M420 230C410 206 418 182 440 168" fill="none" stroke="#7c0209" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><path d="M396 322C416 262 478 218 556 220" fill="none" stroke="#dfe4ee" stroke-width="42" stroke-linecap="round"/>${brim}<circle cx="352" cy="376" r="32" fill="#e6eaf2"/>${pom}`, [470, 280]);

  const ray = (a, l, w) => `<path transform="translate(832 142) rotate(${a})" d="M0 ${-l}L${w} ${-w}L0 0L${-w} ${-w}Z" fill="#ffe27a"/>`;
  layer('star', `<circle cx="832" cy="142" r="105" fill="url(#flare)"/>${[45, 135, 225, 315].map(a => ray(a, 84, 10)).join('')}${[0, 90, 180, 270].map(a => ray(a, 124, 13)).join('')}<circle cx="832" cy="142" r="22" fill="#fffdf0"/><circle cx="832" cy="142" r="46" fill="url(#flare)"/>`, [832, 142]);

  /* ---- backdrop: dark, out-of-focus baubles, velvet ribbons with glitter edges, soft lights ---- */
  const glitter = (d, s) => `<path d="${d}" fill="none" stroke="#c9913f" stroke-width="${s}" stroke-dasharray="3 5" stroke-opacity=".75"/><path d="${d}" fill="none" stroke="#ffe0a0" stroke-width="${s * .5}" stroke-dasharray="2 13" stroke-opacity=".9"/>`;
  let ribs = '', lights = '';
  for (let i = 0; i <= 6; i++) ribs += `<ellipse cx="1385" cy="150" rx="${i * 31 + 2}" ry="205" fill="none" stroke="#d99a3c" stroke-opacity=".6" stroke-width="4" stroke-dasharray="5 4"/>`;
  for (let i = 0; i < 26; i++) lights += `<circle cx="${n(R(0, 1600))}" cy="${n(R(0, 900))}" r="${n(R(14, 46))}" fill="${['#e0953a', '#b3202c', '#ffcf7a'][i % 3]}" fill-opacity="${R(.08, .22).toFixed(2)}"/>`;
  backdrop.innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <radialGradient id="b1" cx=".42" cy=".3" r=".75"><stop offset="0" stop-color="#e0486a"/><stop offset=".22" stop-color="#8a1230"/><stop offset=".7" stop-color="#3a0514"/><stop offset="1" stop-color="#16020a"/></radialGradient>
      <radialGradient id="b2" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#b97b34"/><stop offset=".5" stop-color="#54300f"/><stop offset="1" stop-color="#170b04"/></radialGradient>
      <linearGradient id="velvet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b0410"/><stop offset=".5" stop-color="#6d0f26"/><stop offset="1" stop-color="#20030b"/></linearGradient>
      <radialGradient id="bg" cx=".5" cy=".55" r=".8"><stop offset="0" stop-color="#0a0d1c"/><stop offset=".6" stop-color="#08070f"/><stop offset="1" stop-color="#040307"/></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#bg)"/>${lights}
    <path d="M620 -20C600 140 480 230 330 330L210 380C420 250 470 120 480 -20Z" fill="url(#velvet)"/>${glitter('M620 -20C600 140 480 230 330 330L210 380', 7)}${glitter('M480 -20C470 120 420 250 210 380', 7)}
    <circle cx="190" cy="140" r="215" fill="url(#b1)"/><rect x="150" y="20" width="90" height="62" rx="14" fill="#ff9ab0" fill-opacity=".4"/>
    <circle cx="1385" cy="150" r="205" fill="url(#b2)"/>${ribs}
    <path d="M-20 560C200 560 330 660 420 920L120 920C120 780 70 690 -20 660Z" fill="url(#velvet)"/>${glitter('M-20 560C200 560 330 660 420 920', 9)}${glitter('M-20 660C70 690 120 780 120 920', 8)}
    <path d="M980 920C1130 820 1330 770 1620 800L1620 920Z" fill="url(#velvet)"/>${glitter('M980 920C1130 820 1330 770 1620 800', 9)}
    <g opacity=".5">${pine(420, 900, 640, 720, 95)}${pine(1600, 620, 1390, 560, 95)}${pine(0, 480, 150, 400, 90)}</g></svg>`;
  return L;
}

/* "UGC Autonomous Institution" shield, redrawn from the supplied picture */
const UGC_BADGE = `<svg viewBox="48 116 400 394" role="img" aria-label="UGC Autonomous Institution"><defs>
    <linearGradient id="u1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9772a"/><stop offset=".3" stop-color="#f7d36a"/><stop offset=".5" stop-color="#e08a2c"/><stop offset=".75" stop-color="#f9dc7c"/><stop offset="1" stop-color="#c9681f"/></linearGradient>
    <linearGradient id="u2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9a0"/><stop offset=".5" stop-color="#d98a2e"/><stop offset="1" stop-color="#fbe9a0"/></linearGradient>
    <linearGradient id="u3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d0f1c"/><stop offset="1" stop-color="#26060b"/></linearGradient>
    <linearGradient id="u4" x1="0" x2="1"><stop offset="0" stop-color="#c4121c"/><stop offset=".12" stop-color="#ee2630"/><stop offset=".88" stop-color="#ee2630"/><stop offset="1" stop-color="#c4121c"/></linearGradient>
    <linearGradient id="u5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#f0b43c"/></linearGradient></defs>
  <path d="M98 122H401V402L250 505L98 402Z" fill="url(#u1)"/><path d="M126 150H374V391L250 473L126 391Z" fill="url(#u2)"/><path d="M138 162H362V385L250 458L138 385Z" fill="url(#u3)"/>
  <path d="M52 280H100V342H52L64 311ZM444 280H398V342H444L432 311Z" fill="#d81b26"/><path d="M85 330H98V342ZM415 330H401V342Z" fill="#7d0f1c"/><path d="M85 264H415V330H85Z" fill="url(#u4)"/>
  <g font-family="Nunito,Arial,sans-serif" font-weight="800" text-anchor="middle" lengthAdjust="spacingAndGlyphs"><text x="250" y="244" font-size="68" textLength="148" lengthAdjust="spacingAndGlyphs" fill="url(#u5)" stroke="url(#u5)" stroke-width="3">UGC</text><text x="250" y="309" font-size="33" textLength="232" lengthAdjust="spacingAndGlyphs" fill="#fff" stroke="#fff">AUTONOMOUS</text><text x="250" y="360" font-size="25" textLength="168" lengthAdjust="spacingAndGlyphs" fill="#fff">INSTITUTION</text></g>
  <path d="M250 373L258.500 393L280 395L263.500 409L268.500 430L250 418.500L231.500 430L236.500 409L220 395L241.500 393Z" fill="url(#u5)"/></svg>`;
