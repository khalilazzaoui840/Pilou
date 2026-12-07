// Illustration d'en-tête : silhouette d'Avignon (pont Saint-Bénezet, Rocher des Doms,
// Notre-Dame des Doms et sa Vierge dorée, Palais des Papes, remparts, mont Ventoux)
// avec, au premier plan, l'utilitaire floqué de l'artisan ou la façade du garage.
// viewBox 1600 × 560, cadrage « xMidYMax slice » : le sujet reste entre x≈330 et x≈1270 sur mobile.
import { esc, fit } from './util.mjs';

const DAY = {
  far: '#b5c2e6', cap: '#eef2fb', sun: '#fff3c9', sunX: 1290, sunY: 286,
  water: '#82b3e6', waterDeep: '#5f90cc', bank: '#d9c398',
  stone: '#ecd3a0', stoneShade: '#d0ab6f', stoneLight: '#f8e8c6', stoneDark: '#8a6a3d', gold: '#f0b22c',
  wall: '#e3c68e', wallShade: '#c49e60', ground: '#f2e6cb', groundLine: '#e3d2ae',
  tree: '#2f5d3d', treeShade: '#234a30', foliage: '#6f9b5d', foliageShade: '#58814a', shadow: '#5b4a2a',
  facade: '#f3e8d3', facadeShade: '#d6c3a1', glowTop: '#ffe6ad', glowBottom: '#f6b25c', board: '#3a3f47',
};

const crenels = (a, b, y, h, w, g, fill) => {
  let s = '';
  for (let x = a; x + w <= b + 0.1; x += w + g) s += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${fill}"/>`;
  return s;
};

const tower = (x, w, top, k) =>
  `<rect x="${x}" y="${top}" width="${w}" height="${392 - top}" fill="${k.stone}"/>` +
  `<rect x="${x}" y="${top}" width="${Math.round(w * 0.22)}" height="${392 - top}" fill="${k.stoneShade}"/>` +
  crenels(x, x + w, top, 9, 9, 5, k.stone) +
  `<rect x="${x + w / 2 - 2}" y="${top + 34}" width="4" height="20" fill="${k.stoneDark}"/>` +
  `<rect x="${x + w / 2 - 2}" y="${top + 86}" width="4" height="20" fill="${k.stoneDark}"/>`;

const cypress = (x, base, h, w, k) => {
  const top = base - h;
  return `<path d="M${x} ${top}C${x + w * 0.9} ${top + h * 0.3} ${x + w} ${base - h * 0.3} ${x + w * 0.5} ${base}H${x - w * 0.5}C${x - w} ${base - h * 0.3} ${x - w * 0.9} ${top + h * 0.3} ${x} ${top}Z" fill="${k.tree}"/>` +
    `<path d="M${x} ${top}C${x - w * 0.9} ${top + h * 0.3} ${x - w} ${base - h * 0.3} ${x - w * 0.5} ${base}H${x}Z" fill="${k.treeShade}"/>`;
};

const wheel = (x, y, r) => {
  let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="#22252b"/><circle cx="${x}" cy="${y}" r="${r * 0.56}" fill="#c9ced8"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * 0.56}" fill="none" stroke="#9aa1ad" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="#7d8491"/>`;
  for (let a = 0; a < 360; a += 72) {
    const q = (a - 90) * Math.PI / 180;
    s += `<circle cx="${(x + Math.cos(q) * r * 0.36).toFixed(1)}" cy="${(y + Math.sin(q) * r * 0.36).toFixed(1)}" r="1.9" fill="#7d8491"/>`;
  }
  return s;
};

function backdrop(k) {
  let s = '';
  // Soleil
  s += `<circle cx="${k.sunX}" cy="${k.sunY}" r="122" fill="${k.sun}" opacity=".2"/><circle cx="${k.sunX}" cy="${k.sunY}" r="62" fill="${k.sun}"/>`;
  // Mont Ventoux, son sommet pelé et l'antenne
  s += `<path d="M1080 392C1180 356 1270 320 1352 282C1374 272 1394 260 1412 255L1428 256C1456 268 1496 290 1540 312C1566 324 1586 334 1600 340V392Z" fill="${k.far}"/>` +
    `<path d="M1352 282C1374 272 1394 260 1412 255L1428 256C1446 264 1462 272 1480 282C1464 279 1454 286 1440 281C1424 276 1414 288 1398 284C1382 281 1370 289 1352 282Z" fill="${k.cap}"/>` +
    `<path d="M1420 256V240M1414 244H1426" stroke="${k.cap}" stroke-width="3" stroke-linecap="round"/>`;
  // Le Rhône et sa berge
  s += `<rect x="0" y="360" width="430" height="52" fill="${k.water}"/>` +
    `<path d="M20 394H96M150 403H250M300 392H370" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="0" y="410" width="430" height="40" fill="${k.bank}"/>`;
  // Pont Saint-Bénezet : quatre arches, cassé côté Villeneuve, chapelle Saint-Nicolas sur la deuxième pile
  const P = [28, 96, 164, 232, 300];
  s += `<path d="M18 326L26 316L34 320H312V372H18Z" fill="${k.stone}"/>`;
  for (let i = 0; i < 4; i++) {
    const a = P[i] + 11, b = P[i + 1] - 11, m = (a + b) / 2, d = (b - a) * 0.22;
    s += `<path d="M${a} 372V356C${a} 345 ${a + d} 338 ${m} 338C${b - d} 338 ${b} 345 ${b} 356V372Z" fill="${k.waterDeep}"/>`;
  }
  for (const p of P) s += `<path d="M${p - 13} 372L${p} 384L${p + 13} 372Z" fill="${k.stoneShade}"/>`;
  s += `<rect x="18" y="316" width="294" height="5" fill="${k.stoneLight}"/>` +
    `<rect x="142" y="292" width="44" height="26" fill="${k.stone}"/><path d="M138 294L164 278L190 294Z" fill="${k.stoneShade}"/>` +
    `<rect x="158" y="262" width="12" height="20" fill="${k.stone}"/><path d="M161 282V271Q164 266 167 271V282Z" fill="${k.stoneDark}"/>`;
  // Tour de la Campane, en retrait
  s += `<rect x="682" y="214" width="44" height="178" fill="${k.stoneLight}"/>` + crenels(682, 726, 214, 8, 8, 4, k.stoneLight);
  // Rocher des Doms et ses arbres
  s += `<path d="M296 392L304 344Q330 322 380 318Q410 316 430 324L436 392Z" fill="${k.stoneShade}"/>`;
  for (const [x, y, r] of [[318, 326, 20], [346, 312, 26], [380, 316, 22], [408, 322, 17]]) {
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${k.foliage}"/><path d="M${x - r} ${y}A${r} ${r} 0 0 0 ${x + r} ${y}Z" fill="${k.foliageShade}"/>`;
  }
  // Notre-Dame des Doms et la Vierge dorée
  s += `<rect x="410" y="300" width="74" height="92" fill="${k.stone}"/><path d="M406 302L447 284L488 302Z" fill="${k.stoneShade}"/>` +
    `<rect x="432" y="236" width="30" height="80" fill="${k.stone}"/><rect x="432" y="236" width="7" height="80" fill="${k.stoneShade}"/>` +
    `<rect x="436" y="220" width="22" height="18" fill="${k.stone}"/><path d="M444 256V245Q447 240 450 245V256Z" fill="${k.stoneDark}"/>` +
    `<rect x="443" y="212" width="8" height="8" fill="${k.gold}"/><path d="M441 213L444 196Q447 192 450 196L453 213Z" fill="${k.gold}"/><circle cx="447" cy="191" r="3.6" fill="${k.gold}"/>`;
  // Palais des Papes : grandes arcades, porte des Champeaux et ses deux échauguettes
  const x0 = 480;
  s += `<rect x="${x0}" y="250" width="360" height="142" fill="${k.stone}"/>` + crenels(x0, x0 + 360, 250, 9, 10, 7, k.stone) +
    `<rect x="${x0}" y="257" width="360" height="5" fill="${k.stoneShade}" opacity=".7"/>`;
  for (const dx of [76, 112, 212, 248]) {
    const x = x0 + dx;
    s += `<path d="M${x} 392V298Q${x} 274 ${x + 13} 266Q${x + 26} 274 ${x + 26} 298V392Z" fill="${k.stoneShade}"/>`;
  }
  s += `<path d="M${x0 + 162} 392V354Q${x0 + 174} 336 ${x0 + 186} 354V392Z" fill="${k.stoneDark}"/>`;
  for (const dx of [154, 194]) {
    const x = x0 + dx;
    s += `<rect x="${x - 6}" y="250" width="12" height="34" fill="${k.stone}"/><rect x="${x - 6}" y="250" width="4" height="34" fill="${k.stoneShade}"/>` +
      `<path d="M${x - 8} 251L${x} 228L${x + 8} 251Z" fill="${k.stoneShade}"/>`;
  }
  s += tower(x0, 64, 204, k) + tower(x0 + 288, 72, 192, k);
  // Remparts, tours et porte
  s += `<rect x="380" y="390" width="1220" height="60" fill="${k.wall}"/>` + crenels(380, 1600, 390, 11, 14, 9, k.wall) +
    `<rect x="380" y="438" width="1220" height="12" fill="${k.wallShade}" opacity=".55"/>`;
  for (const x of [380, 640, 900, 1160, 1420]) {
    s += `<rect x="${x}" y="366" width="50" height="84" fill="${k.wall}"/><rect x="${x}" y="366" width="11" height="84" fill="${k.wallShade}"/>` +
      crenels(x, x + 50, 366, 10, 10, 10, k.wall) + `<rect x="${x + 23}" y="392" width="4" height="20" fill="${k.stoneDark}"/>`;
  }
  s += `<path d="M482 450V420Q502 398 522 420V450Z" fill="${k.stoneDark}"/>`;
  // Sol pavé
  s += `<rect x="0" y="448" width="1600" height="112" fill="${k.ground}"/><rect x="0" y="448" width="1600" height="6" fill="${k.groundLine}"/>` +
    `<path d="M0 484H1600M0 522H1600" stroke="${k.groundLine}" stroke-width="2"/>`;
  // Cyprès
  s += cypress(300, 452, 150, 15, k) + cypress(1340, 476, 236, 24, k) + cypress(1398, 472, 178, 19, k);
  return s;
}

// Utilitaire floqué aux couleurs de l'artisan, tuyaux sur la galerie.
function van(cfg, k) {
  const c = cfg.colors;
  const word = (cfg.logo?.word || cfg.name).toUpperCase();
  const sub = (cfg.logo?.sub || '').toUpperCase();
  const ws = fit(word, 222, 56, 0.55), ss = fit(sub, 222, 24, 0.62), ps = fit(cfg.phone, 236, 36, 0.43);
  const body = 'M1110 486H1052A42 42 0 0 0 968 486H706A42 42 0 0 0 622 486H574Q556 486 556 468V446Q556 432 572 428L648 412Q660 410 668 400L724 326Q732 316 746 316L1100 312Q1124 312 1124 336V472Q1124 486 1110 486Z';
  return `<g transform="translate(124 0)">
<ellipse cx="812" cy="523" rx="318" ry="13" fill="${k.shadow}" opacity=".22"/>
<rect x="600" y="478" width="500" height="14" rx="4" fill="#2b2f36"/>
<path d="M622 486A42 42 0 0 1 706 486ZM968 486A42 42 0 0 1 1052 486Z" fill="#1b1d22"/>
<rect x="748" y="290" width="344" height="7" rx="3.5" fill="#c9773f"/><rect x="752" y="290" width="336" height="2.5" rx="1.2" fill="#eaa070"/>
<rect x="770" y="281" width="310" height="9" rx="4.5" fill="#f3f3f0" stroke="#c4c4bd" stroke-width="1.5"/>
<rect x="740" y="298" width="362" height="6" rx="3" fill="#5a606b"/>
<path d="M764 304V314M930 304V313M1082 304V313" stroke="#5a606b" stroke-width="7"/>
<clipPath id="vb"><path d="${body}"/></clipPath>
<path d="${body}" fill="#fbfcfe"/>
<g clip-path="url(#vb)">
<rect x="540" y="434" width="600" height="60" fill="${c.brand}"/>
<rect x="540" y="427" width="600" height="7" fill="${c.accent}"/>
<rect x="1102" y="300" width="30" height="134" fill="#e4e8ef"/>
</g>
<path d="M676 400L726 332Q730 328 736 328H800V400Z" fill="#2c3d58"/>
<path d="M700 400L748 334H766L718 400Z" fill="#4c6a93"/>
<path d="M812 330V426" stroke="#d6dce6" stroke-width="3"/>
<rect x="782" y="408" width="18" height="5" rx="2.5" fill="#9aa3b2"/>
<path d="M700 372h14a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-10z" fill="#2b2f36"/>
<rect x="559" y="432" width="18" height="12" rx="4" fill="#fff4c8"/>
<path d="M552 470Q552 456 566 456H602V488H566Q552 488 552 474Z" fill="#2b2f36"/>
<rect x="1100" y="462" width="28" height="26" rx="5" fill="#2b2f36"/>
<rect x="1116" y="372" width="9" height="44" rx="3" fill="#e2492f"/>
<circle cx="852" cy="368" r="24" fill="${c.brand}"/>
<path d="M852 354c6 8 10 13.6 10 18.6a10 10 0 0 1-20 0c0-5 4-10.6 10-18.6z" fill="#fff"/>
<text x="888" y="384" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="${ws}" fill="${c.brandInk || c.brand}">${esc(word)}</text>
<text x="889" y="410" font-family="Barlow, Arial, sans-serif" font-weight="600" font-size="${ss}" fill="#2b2f36">${esc(sub)}</text>
<text x="837" y="471" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="${ps}" fill="#fff">${esc(cfg.phone)}</text>
${wheel(664, 486, 34)}${wheel(1010, 486, 34)}
</g>`;
}

// Voiture citadine (vue de côté, avant à gauche).
function car(c, k) {
  const body = 'M948 490H917A41 41 0 0 0 835 490H685A41 41 0 0 0 603 490H578Q560 490 560 472V452Q560 438 578 434L660 420Q676 418 690 410L752 364Q762 356 778 356H872Q892 356 904 370L944 418Q956 432 956 448V474Q956 490 948 490Z';
  const paint = c.car || c.accent;
  return `<ellipse cx="760" cy="524" rx="228" ry="12" fill="${k.shadow}" opacity=".25"/>
<path d="M603 490A41 41 0 0 1 685 490ZM835 490A41 41 0 0 1 917 490Z" fill="#1b1d22"/>
<clipPath id="cb"><path d="${body}"/></clipPath>
<path d="${body}" fill="${paint}"/>
<g clip-path="url(#cb)"><rect x="540" y="462" width="440" height="40" fill="#000" opacity=".16"/><rect x="540" y="352" width="440" height="7" fill="#fff" opacity=".22"/></g>
<path d="M704 412L756 368Q760 366 764 366H806V412Z" fill="#2a3442"/>
<path d="M816 412V366H866Q874 366 880 374L906 412Z" fill="#2a3442"/>
<path d="M724 412L764 370H778L740 412Z" fill="#4a5a70"/>
<path d="M811 366V470" stroke="#000" stroke-opacity=".25" stroke-width="2.5"/>
<rect x="780" y="424" width="18" height="5" rx="2.5" fill="#000" opacity=".3"/>
<rect x="562" y="438" width="22" height="12" rx="5" fill="#fff4c8"/>
<rect x="946" y="420" width="10" height="24" rx="3" fill="#7d120d"/>
<path d="M556 472Q556 462 566 462H600V490H572Q556 490 556 476Z" fill="#2b2f36"/>
<rect x="934" y="468" width="24" height="22" rx="5" fill="#2b2f36"/>
<path d="M738 392h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-12z" fill="${paint}" stroke="#000" stroke-opacity=".25"/>
${wheel(644, 490, 31)}${wheel(876, 490, 31)}`;
}

// Façade du garage, atelier éclairé, et voiture réparée devant.
function garage(cfg, k) {
  const c = cfg.colors;
  const sign = (cfg.scene?.sign || cfg.name).toUpperCase();
  const fs = fit(sign, 456, 34, 0.5);
  let s = `<defs><linearGradient id="glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.glowTop}"/><stop offset="1" stop-color="${k.glowBottom}"/></linearGradient></defs>`;
  s += `<rect x="720" y="318" width="520" height="158" fill="${k.facade}"/><rect x="720" y="318" width="14" height="158" fill="${k.facadeShade}"/>` +
    `<rect x="712" y="310" width="536" height="10" fill="${k.facadeShade}"/>` +
    `<rect x="734" y="328" width="492" height="40" rx="4" fill="${c.brand}"/><rect x="734" y="368" width="492" height="5" fill="${c.accent}"/>` +
    `<text x="980" y="358" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="${fs}" fill="#fff">${esc(sign)}</text>`;
  // Atelier ouvert, éclairé : panneau d'outils, pont élévateur
  s += `<rect x="860" y="386" width="240" height="90" fill="url(#glow)"/>` +
    `<rect x="884" y="408" width="84" height="34" rx="3" fill="${k.board}" opacity=".85"/>` +
    `<path d="M896 416l7 7M914 414v19M930 414v15M946 416l-6 11M958 415v17" stroke="${k.glowTop}" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="1070" y="398" width="9" height="78" fill="#5d6470"/><rect x="1004" y="452" width="74" height="6" fill="#5d6470"/>` +
    `<rect x="856" y="380" width="248" height="22" fill="#aab1bb"/>` +
    [384, 389, 394, 399].map(y => `<path d="M856 ${y}H1104" stroke="#8d95a1" stroke-width="1.5"/>`).join('') +
    `<rect x="852" y="380" width="8" height="96" fill="${k.facadeShade}"/><rect x="1100" y="380" width="8" height="96" fill="${k.facadeShade}"/>`;
  // Porte du bureau
  s += `<rect x="742" y="398" width="60" height="78" fill="#3a4656"/><rect x="742" y="398" width="60" height="78" fill="none" stroke="${k.facadeShade}" stroke-width="4"/>` +
    `<path d="M752 406H766L756 470H748Z" fill="#56677d"/>`;
  // Pile de pneus
  for (let i = 0; i < 4; i++) {
    const y = 456 - i * 20;
    s += `<rect x="1132" y="${y}" width="80" height="20" rx="9" fill="#25282e"/><path d="M1140 ${y + 10}H1204" stroke="#3b3f47" stroke-width="3"/>`;
  }
  s += `<path d="M860 476H1100L1150 520H810Z" fill="${k.glowBottom}" opacity=".22"/>`;
  s += `<g transform="translate(-40 0)">${car(c, k)}</g>`;
  return s;
}

export function scene(cfg) {
  const k = { ...DAY, ...(cfg.scene?.palette || {}) };
  const subject = cfg.scene?.subject === 'garage' ? garage(cfg, k) : van(cfg, k);
  return `<svg viewBox="0 0 1600 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(cfg.scene?.alt || '')}">${backdrop(k)}${subject}</svg>`;
}
