// Casebook Atlas modal showing live rendered previews of all 6 diorama plates and category taxonomy.

import { ANOMALY_CATEGORIES, PLATE_HEIGHT, PLATE_WIDTH } from '../config.js';
import { PLATES, getScopeSummary } from '../scenes/sceneRegistry.js';
import { formatClock } from './hudController.js';

export function createCasebookAtlas(doc, onSelectPlate) {
  const dialog = doc.getElementById('atlas-dialog');
  const grid = doc.getElementById('atlas-grid');
  const taxonomy = doc.getElementById('atlas-taxonomy');
  const subtitle = doc.getElementById('atlas-subtitle');
  const thumbCache = new Map();

  // Light-dismiss fallback when closedby="any" is unsupported
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }

  // Build static 4-category taxonomy footer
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
    const ctx = off.getContext('2d');
    plate.render(ctx, PLATE_WIDTH, PLATE_HEIGHT, 'original');
    thumbCache.set(plate.id, off);
    return off;
  }

  function open(activePlateId, recordsByPlate) {
    const scope = getScopeSummary();
    const solvedCount = PLATES.filter((p) => recordsByPlate[p.id]?.completed).length;
    subtitle.textContent = `${scope.plateCount} Handcrafted Diorama Plates · ${scope.totalAnomalies} Total Anomalies · ${solvedCount}/${scope.plateCount} Solved`;

    grid.replaceChildren();
    for (const plate of PLATES) {
      const rec = recordsByPlate[plate.id];
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = `atlas-card${plate.id === activePlateId ? ' active' : ''}`;

      const thumbWrap = doc.createElement('div');
      thumbWrap.className = 'atlas-thumb-wrap';
      const thumbCanvas = doc.createElement('canvas');
      thumbCanvas.width = 260;
      thumbCanvas.height = 140;
      const tctx = thumbCanvas.getContext('2d');
      tctx.drawImage(getThumbCanvas(plate), 0, 20, PLATE_WIDTH, 320, 0, 0, 260, 140);

      const diffBadge = doc.createElement('span');
      diffBadge.className = 'atlas-diff';
      diffBadge.textContent = `${plate.index}. ${plate.difficulty.toUpperCase()}`;

      const starsBadge = doc.createElement('span');
      starsBadge.className = 'atlas-stars';
      const stars = rec?.stars ?? 0;
      starsBadge.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);

      thumbWrap.append(thumbCanvas, diffBadge, starsBadge);

      const title = doc.createElement('div');
      title.className = 'atlas-card-title';
      title.textContent = plate.title;

      const meta = doc.createElement('div');
      meta.className = 'atlas-card-meta';
      const leftMeta = doc.createElement('span');
      leftMeta.textContent = `${plate.anomalies.length} Clues · ${formatClock(plate.timeLimitSec)}`;
      const rightMeta = doc.createElement('span');
      rightMeta.textContent = rec?.completed ? `Best: ${rec.bestScore} pts` : 'Unverified';
      meta.append(leftMeta, rightMeta);

      btn.append(thumbWrap, title, meta);
      btn.addEventListener('click', () => {
        dialog.close();
        onSelectPlate(plate.id);
      });
      grid.appendChild(btn);
    }

    if (!dialog.open) dialog.showModal();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  return { open, close, isOpen: () => dialog.open };
}
