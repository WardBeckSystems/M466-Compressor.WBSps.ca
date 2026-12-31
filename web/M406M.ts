/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M406M Meter in the COMPRESSOR rack. It is next to the M406B (user, 2026-12-06).
 *
 * It copies the module on the bench (user, 2026-12-12: "this module here should be the template for the M406M
 * meter"; photo in PHOTOS/ of the M406M repository):
 * - The vertical VU (Volume Unit) in a black recessed bezel.
 * - The yellow CP ON lamp key below it. In: the VU shows the gain reduction of the M406B (0 = none, down while it
 *   compresses). Out: the VU shows the output (0 VU = the level, in decibels relative to full scale, of the CAL knob). The key lights while the
 *   gain reduction is 1 decibel or more.
 * - Two small black knobs.
 *
 * It has no DSP (Digital Signal Processing). It reads the M406B next to it (InsertFace.follows).
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelKnob } from '../../src/modules/insert-rack';
import { maskingTape, tapeStore } from '../../src/modules/masking-tape';

/** The masking tapes of the meters, by module id. Why: the M406M uses the same store as the M466M. */
const meterTapes = tapeStore('xtm.meters');

/** The width of the panel and its centre line, millimetres. */
const WIDTH = 55.49, CENTRE = WIDTH / 2;
/** The size of the vertical VU on a 55.49 millimetres panel (insert-rack.ts vuSize). */
const [METER_WIDTH, METER_HEIGHT] = [22, 80];
/** Makes one of the two trims below the key: a small knurled knob with no legends. Why: the module has these trims. */
const trim = (key: string, label: string, at: [number, number], lowest: number, highest: number, fmt: (value: number) => string): PanelKnob => ({
  kind: 'knob', key, label, at, diameter: 8.5, minimum: lowest, maximum: highest, scale: [], fmt,
});

/** The M406M panel. Why: the face copies the module on the bench. */
const M406M_PANEL: Panel = {
  width: WIDTH, top: 196, bottom: 20,
  items: [
    { kind: 'vu', at: [CENTRE, 146], width: METER_WIDTH, height: METER_HEIGHT, meter: 'vu' },
    { kind: 'push', key: 'cp_on', label: 'CP ON (in: gain reduction, out: the output)', at: [CENTRE, 91], diameter: 16, colour: 'yellow', square: true, legend: ['CP', 'ON'], lamp: 'comp' },
    trim('cal', 'VU CAL (0 VU at dBFS)', [CENTRE, 71], -24, -14, (value) => `0 VU = ${value.toFixed(1)} dBFS`),
    trim('gr_scale', 'GR SCALE', [CENTRE, 55], 1, 2, (value) => `×${value.toFixed(2)}`),
    // Masking tape four rows tall, as on the M466M (user, 2026-12-12), near the bottom screw.
    { kind: 'html', key: 'tape', at: [CENTRE, 31], width: 46 },
  ],
};

/** Makes the M406M for M406B `of` (M406B → M406M, M406B.2 → M406M.2). Why: index.ts puts one next to each M406B. */
export const meterBesideCompressor = (of: string): InsertFace => ({
  id: of.replace('M406B', 'M406M'), label: 'CP ON', groups: [], panel: M406M_PANEL, follows: of, local: { cp_on: true, cal: -20, gr_scale: 1 },
  tapes: meterTapes, tapeMaximum: 48,
  html: () => ({ tape: maskingTape(meterTapes, of.replace('M406B', 'M406M'), '', { className: 'ir-tape ir-tape-4' }) }),
  meters: (live, local) => {
    const gainReduction = (live?.meters.gr_db as number) || 0;
    const output = (live?.meters.out_dbfs as number) ?? -120;
    return { vu: local.cp_on ? -gainReduction * +(local.gr_scale ?? 1) : output - +(local.cal ?? -20), comp: !!live?.meters.lamp && gainReduction >= 1 };
  },
});
