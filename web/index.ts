/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The COMPRESSOR rack: the Ward-Beck dynamics modules as inserts on the inputs of the router.
 *
 * Each module runs its own Rust DSP (Digital Signal Processing): the crate of its MODULES.DYNAMICS.<Mxxx> repository, which is also its VST3 / CLAP (CLever Audio Plug-in)
 * plugin. In the chain of an input, they come after the modules of the FILTERS rack.
 *
 *   M466   Compressor - Limiter (1976): compressor, 50:1 limiter and de-esser; LIMIT 12 / 6, `LIM` and `COMP` lamps
 *   M406B  Compressor/Limiter (1969): THRESHOLD, 2 … 10:1 and limit, RECOVERY, DE-ESS, the INSERT lamp
 *   M466M  Meter (beside its M466): a tall VU (Volume Unit) and the BUS keys OUT / IN / `GR` (gain reduction)
 *   M406M  Meter, invented (beside its M406B): a tall VU reading as the M406B's VU / `GR` key, the `COMP` lamp
 *   M467   Noise Gate (1976): `THLD`, `ATTEN`, `RLS`, `COMP TIE`, the GATE lamp and the edgewise VU
 *   M466C / M466L / M466D  the M466 exploded (2026, new): its compressor, its limiter (VU, MAKEUP), its de-esser
 *   M406K  McCURDY COMPRESSOR (2026, new): the homage to the McCurdy CP159; INPUT SENS, COMP/L 3 · 4 · 6 · 12 · L, ATTACK,
 *          RELEASE, OUTPUT and the red `GR` bar
 *
 * Each module has its own file (M466.ts, M467.ts, M406B.ts …). The panel parts that they share are in kit.ts.
 *
 * Why: the user asked for compressors on the inputs of the router (PROCESSING → COMPRESSOR).
 *
 * Used by: src/app.ts (CompressorView), src/views/data-stream-view.ts (COMPRESSOR_FACES).
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { M466 } from './M466';
import { M467 } from './M467';
import { M406B } from './M406B';
import { makeCompressorMeterFace } from './M466M';
import { meterBesideCompressor } from './M406M';
import { M466L, M466D, M466C } from './M466parts';

/**
 * Gives the id of copy `copyNumber` of module `id` (M466, M466.2 …).
 *
 * Why: the racks hold many copies of the same module (user, 2026-12-06: "the compressors needs 2 racks of 4 so 8
 * modules each rack").
 */
const copyId = (id: string, copyNumber: number) => (copyNumber === 1 ? id : `${id}.${copyNumber}`);
/**
 * Rack 1: four M466, each with its M466M meter next to it (user, 2026-12-06: "an M467 stripped of all the gate stuff
 * … duplicated as the M466 Meter and bus selector"). Why: racks of ten (user, 2026-12-06).
 */
const rack1 = [1, 2, 3, 4].flatMap((copyNumber): InsertFace[] => [{ ...M466, id: copyId('M466', copyNumber) }, makeCompressorMeterFace(copyId('M466', copyNumber))]);
/** Rack 2: four M466, each with its M467 gate. Why: racks of ten (user, 2026-12-06). */
const rack2 = [5, 6, 7, 8].flatMap((copyNumber): InsertFace[] => [{ ...M466, id: copyId('M466', copyNumber), rackBreak: copyNumber === 5 }, { ...M467, id: copyId('M467', copyNumber) }]);
/** Gives M406B copy `copyNumber` and its M406M meter. Why: racks 1 and 2 end with this pair (user, 2026-12-06: "a M406M meter that goes right beside the M406B"). */
const compressorAndMeter = (copyNumber: number): InsertFace[] => [{ ...M406B, id: copyId('M406B', copyNumber) }, meterBesideCompressor(copyId('M406B', copyNumber))];
/** Rack 3: the parts of the M466 (user, 2026-12-09): four M466C compressors, three M466L limiters, three M466D de-essers. Why: see M466parts.ts. */
const rack3: InsertFace[] = [
  ...[1, 2, 3, 4].map((copyNumber) => ({ ...M466C, id: copyId('M466C', copyNumber), rackBreak: copyNumber === 1 })),
  ...[1, 2, 3].map((copyNumber) => ({ ...M466L, id: copyId('M466L', copyNumber) })),
  ...[1, 2, 3].map((copyNumber) => ({ ...M466D, id: copyId('M466D', copyNumber) })),
];
/**
 * Rack 4: four McCurdy compressors (M406K; build plan section 5, 2026-12-20: "the McCurdy compressor as a working module").
 * Here only their ids: M406K.ts (the face, its look) loads when the rack is drawn (CompressorView.build). Why: this file is
 * in the launch script (the DATA view lists the rack's ids), and the launch script has a size limit.
 */
const rack4: InsertFace[] = [1, 2, 3, 4].map((copyNumber) => ({ id: copyId('M406K', copyNumber), label: 'McCURDY COMPRESSOR', groups: [], rackBreak: copyNumber === 1 }));
/** All the faces of the COMPRESSOR rack, in rack order. Why: the rack and the DATA view show the same modules. */
export const COMPRESSOR_FACES: InsertFace[] = [...rack1, ...compressorAndMeter(1), ...rack2, ...compressorAndMeter(2), ...rack3, ...rack4];

/** The COMPRESSOR view. Why: src/app.ts builds each footer view through one class with `build()`. */
export class CompressorView {
  constructor(private element: HTMLElement) {}
  /**
   * Draws the rack of COMPRESSOR_FACES in the view's element, once the M406K faces have loaded (each id of rack 4 gets
   * the full face). Why: InsertRack draws and controls the modules; the McCurdy face is not in the launch script.
   */
  build(): this {
    void import('./M406K').then(({ M406K }) => {
      const faces = COMPRESSOR_FACES.map((face) => (face.id.startsWith('M406K') ? { ...M406K, id: face.id, rackBreak: face.rackBreak } : face));
      new InsertRack(this.element, faces, 'DYN').build();
    });
    return this;
  }
}
