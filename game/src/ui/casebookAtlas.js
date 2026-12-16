// Casebook Atlas modal showing live rendered previews of all 8 full-bleed plates and 6-category taxonomy.
import { ANOMALY_CATEGORIES, PLATE_HEIGHT, PLATE_WIDTH } from '../config.js';
import { PLATES, getScopeSummary } from '../scenes/sceneRegistry.js';
import { formatClock } from './hudController.js';

export function createCasebookAtlas(doc, onSelectPlate) {
  const $ = (id) => doc.getElementById(id);
  const dialog = $('atlas-dialog'), grid = $('atlas-grid'), taxonomy = $('atlas-taxonomy'), subtitle = $('atlas-subtitle');
  const thumbCache = new Map();

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const out = (e) => { const r = dialog.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    let downOut = false;
    dialog.addEventListener('pointerdown', (e) => { downOut = out(e); });
    dialog.addEventListener('pointerup', (e) => { if (downOut && out(e)) dialog.close(); });
  }

  taxonomy.replaceChildren();
  for (const cat of Object.values(ANOMALY_CATEGORIES)) {
    const box = doc.createElement('div'); box.className = 'tax-item';
    const strong = doc.createElement('strong'); strong.style.color = cat.color; strong.textContent = `${cat.short} · ${cat.label}`;
    const span = doc.createElement('span'); span.textContent = cat.tip;
    box.append(strong, span); taxonomy.appendChild(box);
  }

  const getThumb = (plate) => {
    if (thumbCache.has(plate.id)) return thumbCache.get(plate.id);
    const off = doc.createElement('canvas'); off.width = PLATE_WIDTH; off.height = PLATE_HEIGHT;
    plate.render(off.getContext('2d'), PLATE_WIDTH, PLATE_HEIGHT, 'original');
    thumbCache.set(plate.id, off); return off;
  };

  function open(activeId, records) {
    const s = getScopeSummary(), solved = PLATES.filter((p) => records[p.id]?.completed).length;
    subtitle.textContent = `${s.plateCount} Full-Bleed Plates · ${s.totalAnomalies} Total Anomalies · ${s.sets} Escalating Sets · ${solved}/${s.plateCount} Solved`;
    grid.replaceChildren();
    for (const plate of PLATES) {
      const rec = records[plate.id], card = doc.createElement('button');
      card.type = 'button'; card.className = `atlas-card${plate.id === activeId ? ' active' : ''}`;
      const wrap = doc.createElement('div'); wrap.className = 'atlas-thumb-wrap';
      const c = doc.createElement('canvas'); c.width = 250; c.height = 140;
      c.getContext('2d').drawImage(getThumb(plate), 0, 20, PLATE_WIDTH, 490, 0, 0, 250, 140);
      const dTag = doc.createElement('span'); dTag.className = 'atlas-diff'; dTag.textContent = `${plate.set.toUpperCase()} · ${plate.difficulty.toUpperCase()}`;
      const sTag = doc.createElement('span'); sTag.className = 'atlas-stars'; const st = rec?.stars ?? 0; sTag.textContent = '★'.repeat(st) + '☆'.repeat(3 - st);
      wrap.append(c, dTag, sTag);
      const title = doc.createElement('div'); title.className = 'atlas-card-title'; title.textContent = plate.title;
      const meta = doc.createElement('div'); meta.className = 'atlas-card-meta';
      const l = doc.createElement('span'); l.textContent = `${plate.curatedCount ?? plate.anomalies.length}/${plate.anomalies.length} Clues · ${formatClock(plate.timeLimitSec)}`;
      const r = doc.createElement('span'); r.textContent = rec?.bestScore ? `Best: ${rec.bestScore} pts` : 'Unverified';
      meta.append(l, r); card.append(wrap, title, meta);
      card.addEventListener('click', () => { dialog.close(); onSelectPlate(plate.id); });
      grid.appendChild(card);
    }
    if (!dialog.open) dialog.showModal();
  }

  return { open, close: () => { if (dialog.open) dialog.close(); }, isOpen: () => dialog.open };
}
