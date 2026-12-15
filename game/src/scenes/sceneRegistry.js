// Registry of all 6 handcrafted diorama plates and dynamic scope summary.

import { ANOMALY_CATEGORIES } from '../config.js';
import { plateGlasshouse } from './plateGlasshouse.js';
import { plateClockmaker } from './plateClockmaker.js';
import { plateBookshop } from './plateBookshop.js';
import { plateDiningCar } from './plateDiningCar.js';
import { plateObservatory } from './plateObservatory.js';
import { plateTeaPavilion } from './plateTeaPavilion.js';

export const PLATES = [
  plateGlasshouse,
  plateClockmaker,
  plateBookshop,
  plateDiningCar,
  plateObservatory,
  plateTeaPavilion,
];

export function getPlateById(plateId) {
  return PLATES.find((p) => p.id === plateId) ?? PLATES[0];
}

export function getScopeSummary() {
  const totalAnomalies = PLATES.reduce((sum, p) => sum + p.anomalies.length, 0);
  return {
    plateCount: PLATES.length,
    totalAnomalies,
    categories: Object.keys(ANOMALY_CATEGORIES).length,
  };
}
