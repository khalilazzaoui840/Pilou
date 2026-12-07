# Sites vitrines pour artisans du Grand Avignon

Un gabarit soigné, une fiche par client : chaque site complet se génère en une commande.
Pas de WordPress, pas d'abonnement à un constructeur de sites : des pages statiques, très rapides,
hébergées gratuitement, sans cookies ni bandeau RGPD.

Démos (entreprises et numéros fictifs) : `clients/demo-plombier.json` et `clients/demo-garage.json`.

## Ce que contient chaque site

- Bouton d'appel toujours visible (barre fixe sur mobile) et numéro géant en haut de page
- Statut « ouvert maintenant / fermé : rappel dès 7 h », calculé à l'heure de Paris
- Illustration d'Avignon (Palais des Papes, pont Saint-Bénezet, Ventoux) avec le camion floqué ou la façade du client
- Services, tarifs indicatifs, étapes d'intervention, zone d'intervention avec carte, avis Google, FAQ
- Formulaire de devis (photo jointe) ou de rendez-vous (plaque d'immatriculation)
- SEO local : titre et description, données structurées `Plumber` / `AutoRepair` + FAQ, liste des communes
- Mentions légales et confidentialité (éditeur, hébergeur, décennale, médiateur, RGPD)
- Polices hébergées avec le site, aucune ressource tierce, `robots.txt`, `sitemap.xml`, en-têtes de sécurité

## Générer les sites

Node 18 ou plus, aucune dépendance.

```bash
node build.mjs
```

Résultat dans `dist/<slug>/`, prêt à mettre en ligne. Autres usages :

```bash
node build.mjs demo-plombier
```

```bash
node build.mjs --preview
```

`--preview` charge les polices depuis Google Fonts et ne produit que les pages HTML (aperçu en ligne).

## Ajouter un client

1. Copier la démo la plus proche du métier, par exemple `cp clients/demo-plombier.json clients/plomberie-martin.json`.
2. Remplir la fiche : `slug`, `"demo": false`, `domain` (ex. `https://www.plomberie-martin.fr`), nom, logo, téléphone, couleurs, textes, services, tarifs, communes, horaires, FAQ et bloc `legal`.
3. Photos : les déposer dans `clients/<slug>/photos/` et les lister dans `gallery` (`src`, `alt`, `caption`). Format WebP ou JPEG, 1600 px de large maximum.
4. Avis : recopier les vrais avis Google dans `reviews` (`author`, `rating`, `text`, `date`, `source`). Jamais d'avis inventés : c'est une pratique commerciale trompeuse. Sans avis, la section disparaît.
5. Formulaire : créer un formulaire chez un service d'envoi (Web3Forms, Formspree…), mettre son adresse dans `form.endpoint` et sa clé éventuelle dans `form.hidden`. Retirer `photo` de `contact.fields` si l'offre choisie n'accepte pas les fichiers.
6. `node build.mjs <slug>`, puis tester le site sur téléphone.

Pour un nouveau métier (électricien, couvreur…), changer `schemaType` (`Electrician`, `RoofingContractor`, `HVACBusiness`, `Locksmith`…), les pictogrammes de `src/icons.mjs` et le sujet de l'illustration (`scene.subject` : `van` ou `garage`).

## Mise en ligne

1. Nom de domaine en `.fr` au nom du client, chez un registraire français (environ 10 à 15 € par an).
2. Hébergement gratuit sur Cloudflare Pages : *Workers & Pages* → *Create* → *Pages* → *Upload assets*, déposer le dossier `dist/<slug>`, puis *Custom domains*. En ligne de commande : `npx wrangler pages deploy dist/<slug> --project-name <slug>`.
3. Si l'hébergeur change, mettre à jour `legal.host`.
4. Google Search Console : ajouter le domaine et envoyer `sitemap.xml`.
5. Fiche Google Business Profile : lien vers le site, nom, adresse et téléphone identiques au site.
6. Mesure d'audience sans cookie (Cloudflare Web Analytics) : pas de bandeau de consentement.

## Avant de livrer

- [ ] `"demo": false` et `domain` renseignés
- [ ] SIRET, adresse, e-mail, assurance décennale (métiers du bâtiment) et médiateur de la consommation dans `legal`
- [ ] Vraies photos (équipe, véhicule, chantiers) et vrais avis
- [ ] Tarifs validés par l'artisan
- [ ] Formulaire testé : la demande arrive bien par e-mail
- [ ] Appel testé depuis un téléphone
- [ ] Test PageSpeed Insights (objectif : 95 et plus sur mobile)

## Organisation du code

| Fichier | Rôle |
| --- | --- |
| `build.mjs` | Lit les fiches, génère `dist/` |
| `src/render.mjs` | Page d'accueil |
| `src/legal.mjs` | Mentions légales et confidentialité |
| `src/scene.mjs` | Illustration d'Avignon et sujet (camion, garage) |
| `src/geo-avignon.mjs` | Communes et rivières pour la carte |
| `src/style.css`, `src/app.js` | Style et petits scripts (menu, statut, carte, formulaire) |
| `fonts/` | Barlow et Barlow Condensed (licence OFL) |
