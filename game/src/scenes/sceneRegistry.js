// Declarative registry of all 8 full-bleed illustrated plates (120 verified anomalies, 4 sets, 6 types).
import { ANOMALY_CATEGORIES } from '../config.js';
import { plateConservatory } from './plateConservatory.js';
import { plateClockshop } from './plateClockshop.js';
import { plateVenetianCafe } from './plateVenetianCafe.js';
import { plateHarborBookshop } from './plateHarborBookshop.js';
import { plateAlpineExpress } from './plateAlpineExpress.js';
import { plateKyotoTeahouse } from './plateKyotoTeahouse.js';
import { plateObservatory } from './plateObservatory.js';
import { platePatisserie } from './platePatisserie.js';

export const PLATES = [
  plateConservatory,
  plateClockshop,
  plateVenetianCafe,
  plateHarborBookshop,
  plateAlpineExpress,
  plateKyotoTeahouse,
  plateObservatory,
  platePatisserie,
];

export function getPlateById(id) {
  return PLATES.find((p) => p.id === id) ?? PLATES[0];
}

export function getScopeSummary() {
  const totalAnomalies = PLATES.reduce((sum, p) => sum + p.anomalies.length, 0);
  const curatedTotal = PLATES.reduce((sum, p) => sum + (p.curatedCount ?? p.anomalies.length), 0);
  const sets = new Set(PLATES.map((p) => p.set)).size;
  return {
    plateCount: PLATES.length,
    totalAnomalies,
    curatedTotal,
    sets,
    categories: Object.keys(ANOMALY_CATEGORIES).length,
  };
}
