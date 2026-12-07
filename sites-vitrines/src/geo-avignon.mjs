// Géographie du Grand Avignon pour la carte « zone d'intervention ».
// Coordonnées approximatives (centre des communes) — suffisant pour une carte schématique.
// pos = côté de l'étiquette (l, r, t, b, bl) ; major = étiquette gardée sur petit écran ; short = nom court sur la carte.
export const PLACES = {
  'Avignon': { lat: 43.9493, lon: 4.8055 },
  'Villeneuve-lès-Avignon': { lat: 43.9667, lon: 4.7967, pos: 'l', short: 'Villeneuve' },
  'Les Angles': { lat: 43.9545, lon: 4.7660, pos: 'bl', label: false },
  'Le Pontet': { lat: 43.9617, lon: 4.8600, label: false },
  'Montfavet': { lat: 43.9333, lon: 4.8667, label: false },
  'Morières-lès-Avignon': { lat: 43.9403, lon: 4.9064, label: false },
  'Saint-Saturnin-lès-Avignon': { lat: 43.9553, lon: 4.9264, label: false },
  'Rognonas': { lat: 43.8994, lon: 4.8031, label: false },
  'Pujaut': { lat: 44.0039, lon: 4.7764, label: false },
  'Noves': { lat: 43.8775, lon: 4.9019, label: false },
  'Sorgues': { lat: 44.0083, lon: 4.8725, pos: 't', major: true },
  'Vedène': { lat: 43.9775, lon: 4.9036, pos: 'r' },
  'Entraigues-sur-la-Sorgue': { lat: 44.0031, lon: 4.9267, pos: 'r', short: 'Entraigues' },
  'Bédarrides': { lat: 44.0400, lon: 4.8978, pos: 'r', major: true },
  'Le Thor': { lat: 43.9294, lon: 4.9950, pos: 't', major: true },
  "L'Isle-sur-la-Sorgue": { lat: 43.9194, lon: 5.0514, pos: 'b', major: true, short: "L'Isle" },
  'Caumont-sur-Durance': { lat: 43.8922, lon: 4.9469, pos: 'b', major: true, short: 'Caumont' },
  'Châteaurenard': { lat: 43.8817, lon: 4.8547, pos: 'l', major: true },
  'Barbentane': { lat: 43.9000, lon: 4.7486, pos: 'l' },
  'Rochefort-du-Gard': { lat: 43.9758, lon: 4.6903, pos: 't', major: true, short: 'Rochefort' },
};

export const RIVERS = [
  { name: 'Rhône', w: 9, label: [44.035, 4.812], pts: [[44.10, 4.800], [44.06, 4.806], [44.03, 4.820], [44.005, 4.828], [43.985, 4.815], [43.968, 4.803], [43.955, 4.798], [43.94, 4.786], [43.918, 4.768], [43.90, 4.735], [43.885, 4.705], [43.868, 4.684], [43.84, 4.668]] },
  { name: 'Durance', w: 6, label: [43.866, 4.985], pts: [[43.82, 5.05], [43.85, 5.015], [43.866, 4.985], [43.878, 4.95], [43.889, 4.915], [43.897, 4.88], [43.903, 4.85], [43.908, 4.82], [43.914, 4.795], [43.918, 4.768]] },
];
