// Page « Mentions légales et confidentialité » (LCEN art. 6-III, RGPD, médiation de la consommation).
import { esc, t } from './util.mjs';
import { fontTags, cssVars, favicon, logo, demoBar, footer, addressText } from './render.mjs';

export function renderLegal(cfg, o) {
  const L = cfg.legal || {};
  const H = L.host || {};
  const row = (k, v) => v ? `<tr><th scope="row">${t(k)}</th><td>${t(v)}</td></tr>` : '';
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mentions légales – ${esc(cfg.name)}</title>
<meta name="robots" content="${cfg.demo ? 'noindex, nofollow' : 'noindex, follow'}">
${favicon(cfg)}
${fontTags(o)}
<style>${cssVars(cfg.colors)}
${o.css}</style>
</head>
<body>
${demoBar(cfg)}
<header class="top"><div class="top-in">${logo(cfg)}<a class="btn btn-light" href="index.html">Retour au site</a></div></header>
<main class="band legal" id="main">
<div class="in legal-in">
<h1>Mentions légales</h1>
${cfg.demo ? `<div class="note"><b>Maquette</b><span>${t('Informations fictives : sur le vrai site, cette page reprend le SIRET, l’adresse, l’assurance et le médiateur de l’entreprise.')}</span></div>` : ''}

<h2>Éditeur du site</h2>
<div class="scroll"><table class="kv">
${row('Entreprise', L.company || cfg.name)}
${row('Forme juridique', L.form)}
${row('Adresse', addressText(cfg))}
${row('SIRET', L.siret)}
${row('Immatriculation', L.registry)}
${row('TVA intracommunautaire', L.vat)}
${row('Téléphone', cfg.phone)}
${row('E-mail', L.email)}
${row('Directeur de la publication', L.director)}
</table></div>

<h2>Hébergement</h2>
<p>${t(H.name || '')}${H.address ? ` – ${t(H.address)}` : ''}${H.phone ? ` – ${t(H.phone)}` : ''}${H.url ? ` – <a href="${esc(H.url)}">${esc(H.url.replace(/^https?:\/\//, ''))}</a>` : ''}</p>

${L.insurance ? `<h2>Assurance professionnelle</h2><p>${t(L.insurance)}</p>` : ''}

<h2>Médiation de la consommation</h2>
<p>${t('Conformément aux articles L.612-1 et suivants du Code de la consommation, le client particulier peut recourir gratuitement à un médiateur de la consommation en cas de litige non résolu avec l’entreprise :')} ${t(L.mediator || '')}</p>

<h2>Propriété intellectuelle</h2>
<p>${t('Les textes, illustrations et le logo de ce site appartiennent à leur auteur. Toute reproduction sans autorisation écrite est interdite.')}</p>

<h2 id="confidentialite">Données personnelles</h2>
<p>${t(`Les informations envoyées par le formulaire (nom, téléphone, commune, message et, le cas échéant, photo ou immatriculation) servent uniquement à répondre à votre demande et à établir un devis. Base légale : mesures précontractuelles prises à votre demande (article 6.1.b du RGPD). Destinataire : ${L.company || cfg.name} et son prestataire d’envoi de formulaire. Durée de conservation : 3 ans après le dernier contact.`)}</p>
<p>${t(`Vous pouvez accéder à vos données, les faire rectifier ou effacer, ou vous opposer à leur traitement en écrivant à ${L.email || 'l’entreprise'}. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).`)}</p>

<h2>Cookies</h2>
<p>${t(o.fonts === 'google' ? 'Ce site ne dépose aucun cookie publicitaire ni de suivi.' : 'Ce site ne dépose aucun cookie publicitaire ni de suivi, et ne charge aucun service tiers qui en déposerait (polices et illustrations sont hébergées avec le site).')} ${t('La mesure d’audience, si elle est activée, est anonyme et sans cookie : aucun bandeau de consentement n’est donc nécessaire.')}</p>
</div>
</main>
${footer(cfg, o)}
</body>
</html>
`;
}
