// Casebook Atlas modal showing live rendered previews of all 8 full-bleed plates and 6-category taxonomy.
import { ANOMALY_CATEGORIES, PLATE_HEIGHT, PLATE_WIDTH } from '../config.js';
import { PLATES, getScopeSummary } from '../scenes/sceneRegistry.js';
import { formatClock } from './hudController.js';

export function createCasebookAtlas(doc, onSelectPlate) {
  const dialog = doc.getElementById('atlas-dialog');
  const grid = doc.getElementById('atlas-grid');
  const taxonomy = doc.getElementById('atlas-taxonomy');
  const subtitle = doc.getElementById('atlas-subtitle');
  const thumbCache = new Map();

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e)) dialog.close(); });
  }

  // Build static 6-category taxonomy footer
  taxonomy.replaceChildren();
  for (const cat of Object.values(ANOMALY_CATEGORIES)) {
    const box = doc.createElement('div');
    box.className = 'tax-item';
    const strong = doc.createElement('strong');
    strong.style.color = cat.color;
    strong.textContent = `${cat.short} · ${cat.label}`;
    const span = doc.createElement('span');
    span.textContent = cat.tip;
    box.append(strong, span);
    taxonomy.appendChild(box);
  }

  function getThumbCanvas(plate) {
    if (thumbCache.has(plate.id)) return thumbCache.get(plate.id);
    const off = doc.createElement('canvas');
    off.width = PLATE_WIDTH;
    off.height = PLATE_HEIGHT;
    plate.render(off.getContext('2d'), PLATE_WIDTH, PLATE_HEIGHT, 'original');
    thumbCache.set(plate.id, off);
    return off;
  }

  function open(activePlateId, recordsByPlate) {
    const scope = getScopeSummary();
    const solvedCount = PLATES.filter((p) => recordsByPlate[p.id]?.completed).length;
    subtitle.textContent = `${scope.plateCount} Full-Bleed Plates · ${scope.totalAnomalies} Total Anomalies · ${scope.sets} Escalating Sets · ${solvedCount}/${scope.plateCount} Solved`;

    grid.replaceChildren();
    for (const plate of PLATES) {
      const rec = recordsByPlate[plate.id];
      const card = doc.createElement('button');
      card.type = 'button';
      card.className = `atlas-card${plate.id === activePlateId ? ' active' : ''}`;

      const thumbWrap = doc.createElement('div');
      thumbWrap.className = 'atlas-thumb-wrap';
      const c = doc.createElement('canvas');
      c.width = 250;
      c.height = 140;
      const cctx = c.getContext('2d');
      cctx.drawImage(getThumbCanvas(plate), 0, 20, PLATE_WIDTH, 490, 0, 0, 250, 140);

      const diffTag = doc.createElement('span');
      diffTag.className = 'atlas-diff';
      diffTag.textContent = `${plate.set.toUpperCase()} · ${plate.difficulty.toUpperCase()}`;

      const starsTag = doc.createElement('span');
      starsTag.className = 'atlas-stars';
      const starCount = rec?.stars ?? 0;
      starsTag.textContent = '★'.repeat(starCount) + '☆'.repeat(3 - starCount);

      thumbWrap.append(c, diffTag, starsTag);

      const title = doc.createElement('div');
      title.className = 'atlas-card-title';
      title.textContent = plate.title;

      const meta = doc.createElement('div');
      meta.className = 'atlas-card-meta';
      const left = doc.createElement('span');
      left.textContent = `${plate.curatedCount ?? plate.anomalies.length}/${plate.anomalies.length} Clues · ${formatClock(plate.timeLimitSec)}`;
      const right = doc.createElement('span');
      right.textContent = rec?.bestScore ? `Best: ${rec.bestScore} pts` : 'Unverified';
      meta.append(left, right);

      card.append(thumbWrap, title, meta);
      card.addEventListener('click', () => {
        dialog.close();
        onSelectPlate(plate.id);
      });
      grid.appendChild(card);
    }

    if (!dialog.open) dialog.showModal();
  }

  function close() { if (dialog.open) dialog.close(); }
  return { open, close, isOpen: () => dialog.open };
}
