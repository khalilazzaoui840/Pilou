// Gabarit de la page d'accueil d'un site vitrine d'artisan.
// Toutes les données viennent du fichier clients/<slug>.json.
import { esc, t, telIntl, jsonScript } from './util.mjs';
import { icon, ICONS } from './icons.mjs';
import { scene } from './scene.mjs';
import { PLACES, RIVERS } from './geo-avignon.mjs';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function fontTags(o) {
  if (o.fonts === 'google') {
    return '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;600&display=swap">';
  }
  const face = (fam, w, file) => `@font-face{font-family:"${fam}";font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${file}) format("woff2")}`;
  return '<link rel="preload" href="fonts/barlow-condensed-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>' +
    '<link rel="preload" href="fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>' +
    `<style>${face('Barlow', 400, 'barlow-latin-400-normal.woff2')}${face('Barlow', 600, 'barlow-latin-600-normal.woff2')}` +
    `${face('Barlow Condensed', 700, 'barlow-condensed-latin-700-normal.woff2')}${face('Barlow Condensed', 800, 'barlow-condensed-latin-800-normal.woff2')}</style>`;
}

export function cssVars(c) {
  return `:root{--brand:${c.brand};--brand-deep:${c.brandDeep};--brand-ink:${c.brandInk || c.brand};--accent:${c.accent};--accent-ink:${c.accentInk};` +
    `--sand:${c.sand};--line:${c.line};--ink:${c.ink || '#16181d'};--muted:${c.muted || '#4b5160'};--paper:#fff;` +
    `--sky-mid:${c.skyMid};--sky-low:${c.skyLow};--board:${c.board || c.brand};--board-price:${c.boardPrice || c.accent};--tip-bg:${c.tipBg || 'rgba(255,255,255,.45)'}}`;
}

export function favicon(cfg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${cfg.colors.brand}"/>` +
    `<g transform="translate(12 12) scale(1.667)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[cfg.logo?.icon] || ''}</g></svg>`;
  return `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(svg)}">`;
}

export function logo(cfg, cls = '') {
  return `<a class="logo ${cls}" href="index.html#top" aria-label="${esc(cfg.name)}, accueil">` +
    `<span class="logo-mark">${icon(cfg.logo?.icon || 'wrench')}</span>` +
    `<span class="logo-txt"><strong>${t(cfg.logo?.word || cfg.name)}</strong>${cfg.logo?.sub ? `<small>${t(cfg.logo.sub)}</small>` : ''}</span></a>`;
}

export function hoursList(cfg, cls) {
  return `<dl class="${cls}">${cfg.hours.rows.map(r => `<dt>${t(r.d)}</dt><dd>${t(r.h)}</dd>`).join('')}</dl>`;
}

export const addressText = cfg => cfg.address
  ? `${cfg.address.street}, ${cfg.postalCode} ${cfg.city}`
  : cfg.addressNote || `${cfg.city} (${cfg.postalCode})`;

export function demoBar(cfg) {
  return cfg.demo ? `<div class="demo-bar">${t(cfg.demoBanner || 'Maquette de démonstration : entreprise, coordonnées et tarifs fictifs.')}</div>` : '';
}

const stars = n => Array.from({ length: 5 }, (_, i) => `<svg class="i${i < n ? '' : ' off'}" viewBox="0 0 24 24" aria-hidden="true">${ICONS.star}</svg>`).join('');

const EU = '<svg viewBox="0 0 18 18" aria-hidden="true">' +
  Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(9 + Math.cos(a) * 6).toFixed(2)}" cy="${(9 + Math.sin(a) * 6).toFixed(2)}" r="1.1" fill="#ffcc00"/>`; }).join('') + '</svg>';

function form(cfg) {
  const c = cfg.contact;
  const communes = cfg.zone.communes;
  const fl = (id, label, control, full) => `<div class="fl${full ? ' full' : ''}"><label for="${id}">${t(label)}</label>${control}</div>`;
  const F = {
    name: () => fl('f-name', 'Nom', '<input id="f-name" name="nom" autocomplete="name" required>'),
    phone: () => fl('f-phone', 'Téléphone', '<input id="f-phone" name="telephone" type="tel" inputmode="tel" autocomplete="tel" required>'),
    commune: () => fl('f-commune', 'Commune', `<input id="f-commune" name="commune" list="communes" autocomplete="address-level2"><datalist id="communes">${communes.map(n => `<option value="${esc(n)}">`).join('')}</datalist>`),
    need: () => fl('f-need', c.needLabel || 'Votre besoin', `<select id="f-need" name="besoin" required><option value="">Choisir…</option>${c.needs.map(n => `<option>${t(n)}</option>`).join('')}</select>`),
    plate: () => fl('f-plate', 'Immatriculation', `<div class="plate"><span class="plate-eu" aria-hidden="true">${EU}<b>F</b></span><input id="f-plate" name="immatriculation" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="AB-123-CD" maxlength="9"></div>`),
    vehicle: () => fl('f-vehicle', 'Marque et modèle', '<input id="f-vehicle" name="vehicule" placeholder="ex. Peugeot 208">'),
    date: () => fl('f-date', 'Date souhaitée', '<input id="f-date" name="date" type="date">'),
    message: () => fl('f-msg', c.messageLabel || 'Votre message', '<textarea id="f-msg" name="message" rows="4"></textarea>', true),
    photo: () => fl('f-photo', 'Photo du problème (facultatif)', '<input id="f-photo" name="photo" type="file" accept="image/*">', true),
  };
  const hidden = Object.entries(cfg.form?.hidden || {}).map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${esc(v)}">`).join('');
  return `<form class="form" id="devis" data-endpoint="${esc(cfg.form?.endpoint || '')}" enctype="multipart/form-data">
<h3>${t(c.formTitle)}</h3>
${c.fields.map(f => F[f] ? F[f]() : '').join('\n')}
<label class="consent full"><input type="checkbox" id="f-consent" name="consentement" required><span>J’accepte que ces informations servent uniquement à me recontacter au sujet de ma demande. <a href="mentions-legales.html#confidentialite">En savoir plus</a></span></label>
<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">${hidden}
<div class="full form-end"><button class="btn btn-accent btn-lg" type="submit">${t(c.submit)}</button><p class="form-msg" id="form-msg" role="status" aria-live="polite"></p></div>
</form>`;
}

function reviews(cfg) {
  const list = cfg.reviews || [];
  if (list.length) {
    return `<div class="reviews">${list.map(r => `<figure class="review"><div class="stars" role="img" aria-label="${r.rating} sur 5">${stars(r.rating)}</div>` +
      `<blockquote>${t(r.text)}</blockquote><figcaption><strong>${t(r.author)}</strong>${r.date ? ` · ${t(r.date)}` : ''}${r.source ? ` · ${t(r.source)}` : ''}</figcaption></figure>`).join('')}</div>`;
  }
  return `<div class="note"><b>Maquette</b><span>${t(cfg.demoNotes?.reviews)}</span></div>
<div class="reviews" aria-hidden="true">${[0, 1, 2].map(() => `<div class="review skeleton"><div class="stars">${stars(5)}</div><div class="ln"></div><div class="ln"></div><div class="ln short"></div><div class="who"><span class="av"></span><span class="ln w"></span></div></div>`).join('')}</div>`;
}

function structuredData(cfg) {
  const z = cfg.zone;
  const ld = {
    '@context': 'https://schema.org',
    '@type': cfg.schemaType,
    name: cfg.name,
    description: cfg.seo.description,
    telephone: telIntl(cfg.phone),
    ...(cfg.domain ? { url: cfg.domain + '/' } : {}),
    ...(cfg.priceRange ? { priceRange: cfg.priceRange } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(cfg.address?.street ? { streetAddress: cfg.address.street } : {}),
      addressLocality: cfg.city, postalCode: cfg.postalCode, addressRegion: 'Provence-Alpes-Côte d’Azur', addressCountry: 'FR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: z.center.lat, longitude: z.center.lon },
    areaServed: z.communes.map(n => ({ '@type': 'City', name: n })),
    openingHoursSpecification: cfg.hours.spec.map(s => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: s.days.map(d => DAYS[d - 1]), opens: s.opens, closes: s.closes })),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: cfg.services.title, itemListElement: cfg.services.items.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title } })) },
  };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: cfg.faq.items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return `<script type="application/ld+json">${jsonScript(ld)}</script><script type="application/ld+json">${jsonScript(faq)}</script>`;
}

function siteData(cfg) {
  const z = cfg.zone;
  return {
    hours: { spec: cfg.hours.spec, openText: cfg.hours.openText, closedText: cfg.hours.closedText },
    zone: {
      center: z.center, rings: z.rings, home: cfg.city,
      places: z.communes.filter(n => PLACES[n] && n !== cfg.city).map(n => ({ name: PLACES[n].short || n, ...PLACES[n], short: undefined })),
      rivers: RIVERS,
    },
    form: cfg.form?.texts,
  };
}

export function renderPage(cfg, o) {
  const tel = telIntl(cfg.phone);
  const hasReviews = (cfg.reviews || []).length > 0 || cfg.demo;
  const G = cfg.gallery || [];
  const nav = [['services', 'Services'], cfg.pricing && ['tarifs', cfg.pricing.nav || 'Tarifs'], G.length && ['realisations', 'Réalisations'], ['zone', cfg.zone.nav || 'Zone'],
    hasReviews && ['avis', 'Avis'], ['faq', 'FAQ'], ['contact', 'Contact']].filter(Boolean);
  const S = cfg.services, B = cfg.band, P = cfg.pricing, ST = cfg.steps, Z = cfg.zone, Q = cfg.faq, C = cfg.contact;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cfg.seo.title)}</title>
<meta name="description" content="${esc(cfg.seo.description)}">
${cfg.demo ? '<meta name="robots" content="noindex, nofollow">' : cfg.domain ? `<link rel="canonical" href="${esc(cfg.domain)}/">` : ''}
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(cfg.seo.title)}"><meta property="og:description" content="${esc(cfg.seo.description)}">
<meta name="theme-color" content="${cfg.colors.brand}">
${favicon(cfg)}
${fontTags(o)}
<style>${cssVars(cfg.colors)}
${o.css}</style>
${structuredData(cfg)}
</head>
<body>
<a class="skip" href="#main">Aller au contenu</a>
${demoBar(cfg)}
<header class="top">
<div class="top-in">
${logo(cfg)}
<nav class="nav" id="nav" aria-label="Navigation principale">${nav.map(([id, l]) => `<a href="#${id}">${t(l)}</a>`).join('')}</nav>
<a class="btn btn-accent top-call" href="tel:${tel}" aria-label="Appeler le ${esc(cfg.phone)}">${icon('phone')}<span>${t(cfg.phone)}</span></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}</button>
</div>
</header>

<main id="main">
<section class="hero" id="top">
<div class="hero-txt">
<h1>${t(cfg.hero.title)}</h1>
<p class="lead">${t(cfg.hero.text)}</p>
</div>
<div class="hero-act">
<div class="ctas"><a class="btn btn-accent btn-lg" href="#contact">${t(cfg.hero.cta)}</a><a class="btn btn-ghost btn-lg" href="${esc(cfg.hero.cta2Href || '#tarifs')}">${t(cfg.hero.cta2)}</a></div>
<ul class="promises">${cfg.promises.map(p => `<li>${icon('check')}<span>${t(p)}</span></li>`).join('')}</ul>
</div>
<aside class="hero-card" aria-label="Contact rapide">
<p class="card-label">${t(cfg.card.label)}</p>
<a class="big-phone" href="tel:${tel}">${icon('phone')}<span>${t(cfg.phone)}</span></a>
<p class="status" id="status"><span class="dot"></span><span class="status-txt">${t(cfg.card.note)}</span></p>
${hoursList(cfg, 'card-hours')}
</aside>
<div class="hero-scene">${scene(cfg)}</div>
</section>

<section id="services" class="band">
<div class="in">
<div class="sec-head"><h2>${t(S.title)}</h2><p>${t(S.intro)}</p></div>
<div class="cards">${S.items.map(s => `<article class="card"><span class="card-ic">${icon(s.icon)}</span><h3>${t(s.title)}</h3><p>${t(s.text)}</p></article>`).join('')}</div>
${S.more ? `<p class="more">${t(S.more)}</p>` : ''}
</div>
</section>

${B ? `<section class="band accent-band" aria-labelledby="band-t">
<div class="in band-grid">
<div><h2 id="band-t">${t(B.title)}</h2><p>${t(B.text)}</p><a class="btn btn-dark btn-lg" href="${esc(B.href || `tel:${tel}`)}">${B.icon ? icon(B.icon) : ''}${t(B.cta)}</a></div>
<ul class="tips">${B.items.map(i => `<li>${icon(i.icon)}<div><h3>${t(i.title)}</h3><p>${t(i.text)}</p></div></li>`).join('')}</ul>
</div>
</section>` : ''}

${P ? `<section id="tarifs" class="band sand">
<div class="in price-grid">
<div class="price-txt"><h2>${t(P.title)}</h2><p>${t(P.text)}</p>${P.vat ? `<p class="vat">${t(P.vat)}</p>` : ''}<a class="btn btn-brand btn-lg" href="#contact">${t(P.cta || 'Demander un devis')}</a></div>
<div class="price-card ${P.style === 'board' ? 'board' : ''}">
<h3>${t(P.cardTitle)}</h3>
<ul class="price-list">${P.rows.map(r => `<li><span class="pl">${t(r.label)}${r.note ? `<small>${t(r.note)}</small>` : ''}</span><span class="pp">${t(r.price)}</span></li>`).join('')}</ul>
${P.sample ? `<p class="sample">${t(P.sample)}</p>` : ''}
</div>
</div>
</section>` : ''}

<section id="etapes" class="band">
<div class="in steps-wrap">
<div><h2>${t(ST.title)}</h2><p>${t(ST.text)}</p></div>
<ol class="steps">${ST.items.map(s => `<li><span class="step-ic">${icon(s.icon)}</span><h3>${t(s.title)}</h3><p>${t(s.text)}</p></li>`).join('')}</ol>
</div>
</section>

${G.length ? `<section id="realisations" class="band">
<div class="in">
<div class="sec-head"><h2>${t(cfg.galleryTitle || 'Nos réalisations')}</h2><p>${t(cfg.galleryIntro || '')}</p></div>
<div class="gallery">${G.map(g => `<figure><img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy" decoding="async"${g.width ? ` width="${g.width}" height="${g.height}"` : ''}>${g.caption ? `<figcaption>${t(g.caption)}</figcaption>` : ''}</figure>`).join('')}</div>
</div>
</section>` : ''}

<section id="zone" class="band sand">
<div class="in zone-grid">
<div class="zone-txt"><h2>${t(Z.title)}</h2><p>${t(Z.text)}</p>
<ul class="chips">${Z.communes.map(n => `<li>${t(n)}</li>`).join('')}</ul></div>
<figure class="fig map-fig"><svg id="zone-map" role="img" aria-label="${esc(Z.mapAlt)}"></svg></figure>
</div>
</section>

${hasReviews ? `<section id="avis" class="band">
<div class="in">
<div class="sec-head"><h2>${t(cfg.reviewsTitle || 'Avis clients')}</h2><p>${t(cfg.reviewsIntro || 'Ce que disent nos clients sur Google.')}</p></div>
${reviews(cfg)}
</div>
</section>` : ''}

<section id="faq" class="band sand">
<div class="in faq-grid">
<div class="faq-txt"><h2>${t(Q.title || 'Questions fréquentes')}</h2><p>${t(Q.text)} <a href="tel:${tel}">${t(cfg.phone)}</a>.</p></div>
<div class="faq-list">${Q.items.map(f => `<div class="qa"><h3>${t(f.q)}</h3><p>${t(f.a)}</p></div>`).join('')}</div>
</div>
</section>

<section id="contact" class="band brand">
<div class="in contact-grid">
<div class="contact-txt">
<h2>${t(C.title)}</h2>
<p>${t(C.text)}</p>
<a class="big-phone" href="tel:${tel}">${icon('phone')}<span>${t(cfg.phone)}</span></a>
${hoursList(cfg, 'hours')}
<p class="addr">${icon('pin')}<span>${t(addressText(cfg))}</span></p>
</div>
${form(cfg)}
</div>
</section>
</main>

${footer(cfg, o)}

<nav class="callbar" aria-label="Contact rapide">
<a class="btn btn-accent" href="tel:${tel}">${icon('phone')}Appeler</a>
<a class="btn btn-light" href="#contact">${t(C.short || 'Devis gratuit')}</a>
</nav>

<script type="application/json" id="site-data">${jsonScript(siteData(cfg))}</script>
<script>${o.js}</script>
</body>
</html>
`;
}

export function footer(cfg, o) {
  const tel = telIntl(cfg.phone);
  return `<footer class="foot">
<div class="in foot-grid">
<div>${logo(cfg, 'light')}<p class="foot-about">${t(cfg.footer?.about || '')}</p></div>
<div><h3>Contact</h3><p><a href="tel:${tel}">${t(cfg.phone)}</a></p><p>${t(addressText(cfg))}</p></div>
<div><h3>Horaires</h3>${hoursList(cfg, 'foot-hours')}</div>
<div><h3>Informations</h3><ul><li><a href="index.html#services">Services</a></li><li><a href="index.html#zone">Zone d’intervention</a></li><li><a href="mentions-legales.html">Mentions légales</a></li><li><a href="mentions-legales.html#confidentialite">Confidentialité</a></li></ul></div>
</div>
<div class="in foot-bottom"><p>© ${o.year} ${t(cfg.name)}${cfg.legal?.siret ? ` · SIRET ${t(cfg.legal.siret)}` : ''}</p>${cfg.credit ? `<p>Site réalisé par <a href="${esc(cfg.credit.url)}">${t(cfg.credit.label)}</a></p>` : ''}</div>
</footer>`;
}
