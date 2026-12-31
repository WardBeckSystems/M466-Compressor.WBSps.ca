/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M466 Compressor - Limiter (1976|9) in the COMPRESSOR rack: compressor, 50:1 limiter and de-esser;
 * LIMIT 12 / 6, `LIM` and `COMP` lamps.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts, src/modules/insert-faces.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { across } from './kit';

/**
 * The M466 panel. Its two columns move 5 millimetres across onto the columns of the M467 (16 and 39 millimetres), one on each side of
 * the centre line. Why: user, 2026-12-04: "the m466 needs to have the centerline moved rightwards".
 */
const M466_PANEL: Panel = {
  width: 57, top: 199, bottom: 20,
  items: across([
    // The LIMIT 12 / 6 lamps.
    { kind: 'led', label: 'LIMIT 12 dB', at: [10.94, 192.58], colour: 'amber', meter: 'led12' },
    { kind: 'text', at: [4.2, 192.58], text: '12' },
    { kind: 'text', at: [11, 186.9], text: 'LIMIT', size: 2.3 },
    { kind: 'led', label: 'LIMIT 6 dB', at: [10.87, 181.17], colour: 'green', meter: 'led6' },
    { kind: 'text', at: [4.2, 181.17], text: '6' },
    // Limiter: `LIMIT THLD` (yellow), the lamp above the red `LIM` key, `RLS` (yellow).
    { kind: 'knob', key: 'lim_thld_db', label: 'LIMIT THLD', at: [11.95, 165.11], diameter: 11, cap: 'yellow', minimum: 0, maximum: 20, step: 0.5, unit: 'dB',
      scale: [[0, '0'], [4, '4'], [8, '8'], [12, '12'], [16, '16'], [20, '+20']] },
    { kind: 'text', at: [12, 153.6], text: 'LIMIT THLD', size: 2.3 },
    { kind: 'led', label: 'LIM', at: [10.94, 146.24], colour: 'red', meter: 'lim_led', when: ['lim', 'insert'] },
    { kind: 'wire', from: [10.94, 146.24], to: [10.94, 133] },
    { kind: 'push', key: 'lim', label: 'LIM', at: [10.94, 133], diameter: 9.2, colour: 'red' },
    { kind: 'text', at: [3, 133], text: 'LIM', size: 2.3, down: true },
    { kind: 'knob', key: 'lim_rls_s', label: 'RLS', at: [34.08, 144.69], diameter: 11, cap: 'yellow', minimum: 0.1, maximum: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [34, 133.2], text: 'RLS' },
    // `SENS` (sensitivity, white).
    { kind: 'knob', key: 'sens_db', label: 'SENS', at: [33.53, 181.17], diameter: 11, cap: 'white', minimum: -8, maximum: 10, step: 0.5, unit: 'dB',
      scale: [[-8, '-8'], [-4, '-4'], [0, '0'], [4, '+4'], [10, '+10']] },
    { kind: 'text', at: [34, 169.4], text: 'SENS' },
    // DS key (black), `GR` / VU (Volume Unit) key (white), the DS-NG frequency (the large black knob).
    { kind: 'push', key: 'de_ess', label: 'DS (de-esser)', at: [10.79, 115.58], diameter: 9.2, colour: 'black' },
    { kind: 'text', at: [3, 115.58], text: 'DS', size: 2.3, down: true },
    { kind: 'push', key: 'meter_vu', label: 'GR / VU (the M466M meter)', at: [10.87, 99.51], diameter: 9.2, colour: 'white' },
    { kind: 'text', at: [4.2, 92.3], text: 'GR', size: 2.2 },
    { kind: 'text', at: [17.6, 92.3], text: 'VU', size: 2.2 },
    { kind: 'knob', key: 'ds_hz', label: 'DS-NG', at: [33.77, 115.04], diameter: 14, elma: true, minimum: 1000, maximum: 8000, log: true, unit: 'Hz', ticks: 13, scale: [[1000, '1kHz'], [8000, '8kHz']] },
    { kind: 'text', at: [34, 101.2], text: 'DS-NG' },
    // Compressor: `COMP THLD` (black), the lamp above the red `COMP` key, SLOPE and `RLS` (green), `INS` (white).
    { kind: 'knob', key: 'comp_thld_db', label: 'COMP THLD', at: [11.64, 73.35], diameter: 11, minimum: -20, maximum: 0, step: 0.5, unit: 'dB',
      scale: [[-20, '-20'], [-16, '16'], [-12, '12'], [-8, '8'], [-4, '4'], [0, '0']] },
    { kind: 'text', at: [12, 61.9], text: 'COMP THLD', size: 2.3 },
    { kind: 'knob', key: 'slope', label: 'SLOPE', at: [33.77, 85.85], diameter: 11, cap: 'green', minimum: 1.5, maximum: 10, log: true, reverse: true, step: 0.1, fmt: (ratio) => `${ratio.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] },
    { kind: 'text', at: [34, 74.1], text: 'SLOPE' },
    { kind: 'led', label: 'COMP', at: [11.18, 56.82], colour: 'red', meter: 'comp_led', when: ['comp', 'insert'] },
    { kind: 'wire', from: [11.18, 56.82], to: [11.18, 45] },
    { kind: 'push', key: 'comp', label: 'COMP', at: [11.18, 45], diameter: 9.2, colour: 'red' },
    { kind: 'text', at: [3, 45], text: 'COMP', size: 2.3, down: true },
    { kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: [34, 51.93], diameter: 11, cap: 'green', minimum: 0.1, maximum: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [34, 40.8], text: 'RLS' },
    { kind: 'push', key: 'insert', label: 'INS (in / out)', at: [11.33, 28.41], diameter: 10, colour: 'white' },
    { kind: 'text', at: [3, 28.41], text: 'INS', size: 2.3, down: true },
  ], 5),
};

/** The M466 face. Why: index.ts puts four in rack 1 and four in rack 2; other racks get it through the shell. */
/**
 * The M466 takes a KEY (XTM (Ward-Beck XTM console) issue 133): a second receiver above the module, the flow its detector hears (default:
 * itself). Why: a music bed compressed by the presenter's voice, a compressor keyed from a clean feed.
 */
export const M466: InsertFace = { id: 'M466', label: 'Comp / Limiter', groups: [], panel: M466_PANEL, keyed: true };
