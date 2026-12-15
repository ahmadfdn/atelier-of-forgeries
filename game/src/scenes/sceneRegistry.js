// Registry of all 8 3D isometric diorama plates across 4 escalating sets (96 clues, 6 types).
import { ANOMALY_CATEGORIES } from '../config.js';
import { plateConservatory } from './plateConservatory.js';
import { plateBelltower } from './plateBelltower.js';
import { plateHarborPier } from './plateHarborPier.js';
import { plateWindmill } from './plateWindmill.js';
import { plateAlpineStation } from './plateAlpineStation.js';
import { plateTeaPavilion } from './plateTeaPavilion.js';
import { plateObservatory } from './plateObservatory.js';
import { plateVenetianCanal } from './plateVenetianCanal.js';

export const PLATES = [
  plateConservatory,
  plateBelltower,
  plateHarborPier,
  plateWindmill,
  plateAlpineStation,
  plateTeaPavilion,
  plateObservatory,
  plateVenetianCanal,
];

export function getPlateById(plateId) {
  return PLATES.find((p) => p.id === plateId) ?? PLATES[0];
}

export function getScopeSummary() {
  const totalAnomalies = PLATES.reduce((sum, p) => sum + p.anomalies.length, 0);
  const sets = new Set(PLATES.map((p) => p.set)).size;
  return {
    plateCount: PLATES.length,
    totalAnomalies,
    categories: Object.keys(ANOMALY_CATEGORIES).length,
    sets,
  };
}
