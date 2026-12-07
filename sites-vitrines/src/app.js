{
  const D = JSON.parse(document.getElementById('site-data').textContent);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Menu mobile
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // « Ouvert maintenant » calculé à l'heure de Paris, quel que soit le fuseau du visiteur
  const status = document.getElementById('status');
  if (status && D.hours && D.hours.spec) {
    try {
      const p = {};
      for (const x of new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date())) p[x.type] = x.value;
      const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday) + 1;
      const now = Number(p.hour) * 60 + Number(p.minute);
      const min = s => { const [h, m] = s.split(':'); return Number(h) * 60 + Number(m); };
      const fmt = s => { const [h, m] = s.split(':'); return Number(h) + ' h' + (m !== '00' ? ' ' + m : ''); };
      const names = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
      const open = D.hours.spec.some(s => s.days.includes(day) && now >= min(s.opens) && now < min(s.closes));
      let text = D.hours.openText;
      if (!open) {
        let next = null;
        for (let k = 0; k < 8 && !next; k++) {
          const d = ((day - 1 + k) % 7) + 1;
          const opens = D.hours.spec.filter(s => s.days.includes(d)).map(s => s.opens).sort();
          for (const o of opens) if (k > 0 || min(o) > now) { next = { k, d, o }; break; }
        }
        const when = !next ? '' : next.k === 0 ? 'dès ' + fmt(next.o) : next.k === 1 ? 'demain dès ' + fmt(next.o) : names[next.d - 1] + ' dès ' + fmt(next.o);
        text = (D.hours.closedText + ' ' + when).trim();
      }
      status.classList.toggle('open', open);
      status.querySelector('.status-txt').textContent = text;
    } catch (e) { /* on garde le texte par défaut */ }
  }

  // Carte de la zone d'intervention, dessinée à la taille réelle de son cadre
  const map = document.getElementById('zone-map');
  if (map && D.zone) {
    const Z = D.zone;
    const draw = () => {
      const W = map.clientWidth, H = map.clientHeight;
      if (!W || !H) return;
      const small = W < 520;
      const R = Math.max(...Z.rings);
      const cx = W / 2, cy = H / 2;
      const s = (Math.min(W, H) / 2 - (small ? 16 : 26)) / (R * 1.04);
      const kx = 111.32 * Math.cos(Z.center.lat * Math.PI / 180), ky = 110.57;
      const P = (lat, lon) => [cx + (lon - Z.center.lon) * kx * s, cy - (lat - Z.center.lat) * ky * s];
      const boxes = [];
      const free = b => b[0] >= 4 && b[2] <= W - 4 && b[1] >= 4 && b[3] <= H - 4 && !boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
      const textBox = (x, y, w, anchor, size) => {
        const x1 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x;
        return [x1 - 2, y - size * 0.8, x1 + w + 2, y + size * 0.28];
      };
      let h = `<circle class="disc" cx="${cx}" cy="${cy}" r="${R * s}"/>`;
      for (const r of Z.rings) h += `<circle class="ring" cx="${cx}" cy="${cy}" r="${r * s}"/>`;
      for (const rv of Z.rivers) {
        h += `<path class="river" style="stroke-width:${rv.w}" d="${rv.pts.map((q, i) => (i ? 'L' : 'M') + P(q[0], q[1]).map(v => v.toFixed(1)).join(' ')).join('')}"/>`;
      }
      let labels = '';
      // Siège de l'entreprise
      const hqW = Z.home.length * 9.6;
      const hqB = textBox(cx, cy + 32, hqW, 'middle', 19);
      boxes.push([cx - 12, cy - 12, cx + 12, cy + 12], hqB);
      labels += `<text class="hq-t" x="${cx}" y="${cy + 32}" text-anchor="middle">${esc(Z.home)}</text>`;
      // Points des communes (réservés avant les étiquettes)
      const pts = Z.places.map(pl => ({ pl, xy: P(pl.lat, pl.lon) })).filter(({ xy }) => xy[0] > 6 && xy[0] < W - 6 && xy[1] > 6 && xy[1] < H - 6);
      for (const { xy } of pts) boxes.push([xy[0] - 5, xy[1] - 5, xy[0] + 5, xy[1] + 5]);
      // Anneaux et rivières
      for (const r of Z.rings) {
        const x = cx - r * s * 0.707, y = cy - r * s * 0.707 - 6, w = (r + ' km').length * 7;
        const b = textBox(x, y, w, 'middle', 13);
        if (free(b)) { boxes.push(b); labels += `<text class="ring-t" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${r} km</text>`; }
      }
      for (const rv of Z.rivers) {
        const [x, y] = P(rv.label[0], rv.label[1]);
        const w = rv.name.length * 7.4, b = textBox(x - 10, y + 5, w, 'end', 14);
        if (free(b)) { boxes.push(b); labels += `<text class="river-t" x="${(x - 10).toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="end">${esc(rv.name)}</text>`; }
      }
      // Étiquettes : les communes principales d'abord, sans jamais se chevaucher
      const order = pts.filter(({ pl }) => pl.label !== false && (!small || pl.major)).sort((a, b) => (b.pl.major ? 1 : 0) - (a.pl.major ? 1 : 0));
      const place = (x, y, side) => side === 'l' ? [x - 9, y + 5, 'end'] : side === 'r' ? [x + 9, y + 5, 'start'] : side === 't' ? [x, y - 10, 'middle'] : side === 'bl' ? [x - 6, y + 18, 'end'] : [x, y + 20, 'middle'];
      for (const { pl, xy } of order) {
        const w = pl.name.length * 7.4;
        for (const side of [pl.pos || 'r', 'r', 'l', 't', 'b']) {
          const [x, y, a] = place(xy[0], xy[1], side);
          const b = textBox(x, y, w, a, 14);
          if (free(b)) { boxes.push(b); labels += `<text class="lbl" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}">${esc(pl.name)}</text>`; break; }
        }
      }
      for (const { xy } of pts) h += `<circle class="dot" cx="${xy[0].toFixed(1)}" cy="${xy[1].toFixed(1)}" r="4"/>`;
      h += `<circle class="hq" cx="${cx}" cy="${cy}" r="9"/>` + labels;
      map.innerHTML = h;
    };
    const mapObserver = new ResizeObserver(draw);
    mapObserver.observe(map);
  }

  // Formulaire de devis / rendez-vous
  const form = document.getElementById('devis');
  if (form) {
    const msg = document.getElementById('form-msg');
    const T = D.form || {};
    const date = form.querySelector('input[type=date]');
    if (date) {
      const d = new Date();
      date.min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    const plate = document.getElementById('f-plate');
    if (plate) {
      plate.addEventListener('input', () => {
        let v = plate.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
        if (v.length > 5) v = v.slice(0, 2) + '-' + v.slice(2, 5) + '-' + v.slice(5);
        else if (v.length > 2) v = v.slice(0, 2) + '-' + v.slice(2);
        plate.value = v;
      });
    }
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const endpoint = form.dataset.endpoint;
      if (!endpoint) { msg.textContent = T.demo || ''; return; }
      msg.textContent = T.sending || 'Envoi en cours…';
      try {
        const r = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(String(r.status));
        form.reset();
        msg.textContent = T.success || 'Demande envoyée.';
      } catch (err) {
        msg.textContent = T.error || 'L’envoi a échoué : appelez-nous directement.';
      }
    });
  }
}
