// Petits utilitaires partagés par les gabarits.

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Typographie française : espaces insécables avant ? ! ; : et dans « 49 € », « 7 h 30 », numéros de téléphone…
const NB = ' ', NNB = ' ';
export const fr = s => String(s ?? '')
  .replace(/ ([?!;])/g, NNB + '$1')
  .replace(/ :/g, NB + ':')
  .replace(/(\d) (€|%|h\b|km\b|L\b|min\b|°|ans\b|mois\b)/g, '$1' + NB + '$2')
  .replace(/h (\d{2})\b/g, 'h' + NB + '$1')
  .replace(/\+ (\d)/g, '+' + NB + '$1')
  .replace(/(\d{2}) (?=\d{2}\b)/g, '$1' + NB)
  .replace(/week-end/g, 'week\u2060-\u2060end');

// Texte affiché : typographie + échappement HTML.
export const t = s => esc(fr(s));

export const telIntl = p => '+33' + String(p).replace(/\D/g, '').replace(/^0/, '');

// JSON sûr à placer dans une balise <script>.
export const jsonScript = o => JSON.stringify(o).replace(/</g, '\\u003c');

// Taille de police pour qu'un texte en capitales condensées tienne dans une largeur donnée.
export const fit = (text, maxW, maxSize, k = 0.5) =>
  Math.max(12, Math.min(maxSize, Math.floor(maxW / (Math.max(1, [...String(text)].length) * k))));
