/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M467 Noise Gate (1976|9) in the COMPRESSOR rack: `THLD`, `ATTEN`, `RLS`, `COMP TIE`, the GATE lamp and the
 * edgewise VU (Volume Unit).
 *
 * Why a separate file: each module face has its own file. Used by: index.ts, src/modules/insert-faces.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { across } from './kit';
import { keyName } from '../../src/modules/insert-kit';

/**
 * The M467 panel. The parts go from 3 to 46 millimetres on the 55.5 millimetres panel, so all move 3 millimetres across to the centre.
 * Why: user, 2026-12-04: "center center that up".
 */
const M467_PANEL: Panel = {
  width: 55.49, top: 196, bottom: 20,
  items: across([
    // The edgewise VU on the output, and the `COMP TIE` keys (2 / 1 / OFF) next to it.
    { kind: 'vu', at: [14.2, 152], width: 22, height: 80, meter: 'vu' }, // Larger than on the panel, to fill the space (user, 2026-12-03).
    { kind: 'text', at: [32.7, 174.6], text: 'COMP TIE', size: 2.3 },
    { kind: 'push', key: 'comp_tie', label: 'COMP TIE 2', at: [32.66, 165.47], diameter: 8.6, colour: 'white', value: 2 },
    { kind: 'text', at: [43.5, 165.47], text: '2' },
    { kind: 'push', key: 'comp_tie', label: 'COMP TIE 1', at: [32.5, 153.42], diameter: 8.6, colour: 'white', value: 1 },
    { kind: 'text', at: [43.5, 153.42], text: '1' },
    { kind: 'push', key: 'comp_tie', label: 'COMP TIE OFF', at: [32.74, 142.07], diameter: 8.6, colour: 'white', value: 0 },
    { kind: 'text', at: [44, 142.07], text: 'OFF', size: 2.2, down: true },
    // Two columns, one on each side of the centre line: 16.5 and 39 millimetres of the 55.5 millimetres (user, 2026-12-04: "center all
    // that stuff to the center line of the module"). These horizontal positions are before the 3 millimetres `across` below.
    // The KEY level is above `ATTEN` (user, 2026-12-04: a KEY level above the attenuation knob): the level of the key, −20 … +20 decibels.
    { kind: 'knob', key: 'key_db', label: 'KEY', at: [36, 123], diameter: 10, minimum: -20, maximum: 20, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [0, '0'], [20, '+20']] },
    { kind: 'text', at: [36, 111.2], text: 'KEY' },
    // The GATE lamp, `ATTEN` (attenuation, 50 … 0), `THLD` (threshold) and `RLS` (release).
    { kind: 'led', label: 'GATE (open)', at: [13.5, 92], colour: 'green', meter: 'open', when: ['gate'] },
    { kind: 'text', at: [13.5, 85.6], text: 'GATE' },
    { kind: 'knob', key: 'atten_db', label: 'ATTEN', at: [36, 92], diameter: 12, minimum: 0, maximum: 50, step: 0.5, unit: 'dB', reverse: true, scale: [[50, '50'], [0, '0']] },
    { kind: 'text', at: [36, 80], text: 'ATTEN' },
    { kind: 'knob', key: 'thld_db', label: 'THLD', at: [13.5, 66], diameter: 12, minimum: -50, maximum: 0, step: 0.5, unit: 'dB', scale: [[-50, '-50'], [0, '0']] },
    { kind: 'text', at: [13.5, 53.2], text: 'THLD' },
    // `RLS` is a little higher than the hole on the drawing, off the line of the NG key (user, 2026-12-04: "the Release can move up a bit").
    { kind: 'knob', key: 'rls_s', label: 'RLS', at: [36, 52], diameter: 12, minimum: 0.1, maximum: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] },
    { kind: 'text', at: [36, 40.4], text: 'RLS' },
    // The red NG key, NNG letter over letter beside it (user, 2026-12-13: as the M466's `EQ` / `INS` and the M466L's `LIM`).
    // Its lamp is on while the gate is in.
    keyName('NNG', [13.5, 26.9]),
    { kind: 'push', key: 'gate', label: 'NG (in / out)', at: [13.5, 26.9], diameter: 8.8, colour: 'red' },
    { kind: 'wire', from: [13.5, 26.9], to: [36, 26.9] },
    { kind: 'led', label: 'NG in', at: [36, 26.9], colour: 'red', when: ['gate'] },
  ], 3),
};

/** The M467 face. Why: index.ts puts one with each M466 in rack 2; other racks get it through the shell. */
export const M467: InsertFace = { id: 'M467', label: 'Noise Gate', groups: [], panel: M467_PANEL, keyed: true };
