/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The faces of the M466C, M466L and M466D: the M466 divided into three new modules (user, 2026-12-09: "explode the
 * M466 into some sub modules M466L just the limiter and VU (Volume Unit) meter needs makeup gain knob M466D is just the de esser",
 * "M466C is just the compression circuit", "they are all new modules that did not exist", "the DSP (Digital Signal Processing) is the same as the
 * M466 just split UI (User Interface)").
 *
 * Each uses the DSP of the M466 with only its own circuit in (Ward-Beck-Plugin-Core inserts m466parts.rs). The knobs
 * and keys are as on the M466.
 *
 * Why a separate file: the three faces share one layout. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';
import { inRowHeight } from '../../src/modules/insert-kit';

/**
 * The layout of the three panels, on the panel of the M467 (user, 2026-12-09: "the 466 L C D need the meter in the
 * same location as the M467 and the knobs below it", the in key like the compressor key, compressor then limiter then
 * de-esser, "this should be across the board the same location and styling"):
 * - The VU is where the M467 has it (top left). Its keys are to the right of it.
 * - The knobs are below, in the two columns of the M467 (16.5 and 39 millimetres).
 * - At the bottom is the key of the module: its name letter over letter, the red key, a wire, and the lamp (on while
 *   it works).
 */
const WIDTH = 55.49, LEFT = 16.5, RIGHT = 39;
const PANEL_EDGES = { top: 196, bottom: 20 };
const FOOT = inRowHeight(PANEL_EDGES);
/** The VU, where the M467 has it. Why: all three panels show it in the same place. */
const vu: PanelItem = { kind: 'vu', at: [17.2, 152], width: 22, height: 80, meter: 'vu' };
/** Makes the bottom row: the name, the red key, a wire and lamp `lamp`. Why: all three panels have it. */
const foot = (name: string, lamp: string): PanelItem[] => [
  { kind: 'text', at: [8, FOOT], text: name, size: 2.3, down: true },
  { kind: 'wire', from: [LEFT, FOOT], to: [RIGHT, FOOT] },
  { kind: 'push', key: 'insert', label: `${name} (in / out)`, at: [LEFT, FOOT], diameter: 8.8, colour: 'red' },
  { kind: 'led', label: name, at: [RIGHT, FOOT], colour: 'red', meter: lamp, when: ['insert'] },
];
/** Gives knob `knobItem` with its label below it, clear of the figures of its scale. Why: each knob has a label below it. */
const knob = (knobItem: PanelItem, label: string): PanelItem[] => { const place = (knobItem as { at: [number, number] }).at, diameter = (knobItem as { diameter?: number }).diameter ?? 11; return [knobItem, { kind: 'text', at: [place[0], +(place[1] - diameter - (diameter > 11 ? -1.4 : 1)).toFixed(2)], text: label, size: 2.3 }]; };
/** Makes the MAKEUP knob (0 … 20 decibels). Why: the M466 has no MAKEUP; each part needs one (user, 2026-12-09: "needs makeup gain knob"). */
const makeup = (at: [number, number]): PanelItem[] =>
  knob({ kind: 'knob', key: 'makeup_db', label: 'MAKEUP', at, diameter: 11, minimum: 0, maximum: 20, step: 0.5, unit: 'dB', scale: [[0, '0'], [10, '10'], [20, '+20']] }, 'MAKEUP');
/** Makes the SENS knob (−8 … +10 decibels), as on the M466. Why: all three panels have it. */
const sens = (at: [number, number]): PanelItem[] =>
  knob({ kind: 'knob', key: 'sens_db', label: 'SENS', at, diameter: 11, cap: 'white', minimum: -8, maximum: 10, step: 0.5, unit: 'dB', scale: [[-8, '-8'], [-4, '-4'], [0, '0'], [4, '+4'], [10, '+10']] }, 'SENS');

/**
 * The places of the knobs. To the right of the VU, all three have SENS at the top, then their own key or lamps,
 * then MAKEUP.
 *
 * Each knob is where the M466 has it (M466.ts), moved across 5 millimetres as on the M466 (user, 2026-12-09: "the position of
 * the knobs on these M466 to be just 1:1 to where they are on the M466", "the SENS needs to be 1:1 from the 466").
 * The two `LIM` knobs are lower, where the `COMP` knobs are, because the VU is where they were (but lower in the case
 * of the limiter). MAKEUP is between SENS and the knobs, in the same place on all three.
 */
const SHIFT = 5, at = (across: number, up: number): [number, number] => [+(across + SHIFT).toFixed(2), up];
const SENS_AT = at(33.53, 181.17), MAKEUP_AT: [number, number] = [RIGHT, 140];
const THRESHOLD_AT = at(11.64, 73.35), SLOPE_AT = at(33.77, 85.85), RELEASE_AT = at(34, 51.93), DEESSER_FREQUENCY_AT = at(33.77, 115.04);

/** Makes a small TRUE PEAK knob (diameter 9) with its label below, lower than `knob` puts it for its size, so that it is clear of the scale figures. Why: the five TRUE PEAK controls share the free places. */
const truePeakKnob = (key: string, label: string, legend: string, place: [number, number], lowest: number, highest: number, step: number, unit: string, scale: [number, string][], log = false): PanelItem[] =>
  [{ kind: 'knob', key, label, at: place, diameter: 9, cap: 'white', minimum: lowest, maximum: highest, step, unit, log, small: true, scale } as PanelItem, { kind: 'text', at: [place[0], +(place[1] - 10.5).toFixed(2)], text: legend, size: 2.3 }];

/**
 * The M466L panel: the limiter, its VU on the output, and the LIMIT 12 / 6 lamps.
 *
 * TRUE PEAK (the retired M466P Peak Limiter, consolidated into the M466L; user, 2026-12-13: "this limiter should be
 * retired and consolidated with the M466L"): the white `TP` key, lit = the look-ahead limiter on the true peak instead
 * of the M466's (Ward-Beck-Plugin-Core truepeak.rs). Its CEILING (−12 … 0 decibels true peak, yellow), AHEAD (0.5 … 5 milliseconds, the
 * latency), DRIVE (0 … +20 decibels), `RLS` milliseconds (10 … 1000) and the LINK key sit in the free places of the panel, white caps
 * as the `TP` key. Out (the default) the M466L is as it always was.
 */
const M466L_PANEL: Panel = {
  width: WIDTH, ...PANEL_EDGES,
  items: [
    vu,
    ...sens(SENS_AT),
    { kind: 'led', label: 'LIMIT 12 dB', at: [RIGHT - 4, 164], colour: 'amber', meter: 'led12' },
    { kind: 'text', at: [RIGHT + 4, 164], text: '12' },
    { kind: 'led', label: 'LIMIT 6 dB', at: [RIGHT - 4, 158], colour: 'green', meter: 'led6' },
    { kind: 'text', at: [RIGHT + 4, 158], text: '6' },
    { kind: 'text', at: [RIGHT, 152.5], text: 'LIMIT', size: 2.3 },
    ...makeup(MAKEUP_AT),
    ...knob({ kind: 'knob', key: 'lim_thld_db', label: 'LIMIT THLD', at: THRESHOLD_AT, diameter: 11, cap: 'yellow', minimum: 0, maximum: 20, step: 0.5, unit: 'dB', scale: [[0, '0'], [4, '4'], [8, '8'], [12, '12'], [16, '16'], [20, '+20']] }, 'LIMIT THLD'),
    ...knob({ kind: 'knob', key: 'lim_rls_s', label: 'RLS', at: RELEASE_AT, diameter: 11, cap: 'yellow', minimum: 0.1, maximum: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] }, 'RLS'),
    // TRUE PEAK: the key and its lamp under MAKEUP, CEILING below them; AHEAD and LINK under the VU; DRIVE and `RLS` milliseconds
    { kind: 'push', key: 'tp', label: 'TRUE PEAK (lit: the look-ahead limiter on the true peak)', at: [RIGHT - 5, 117], diameter: 7, colour: 'white' },
    { kind: 'wire', from: [RIGHT - 5, 117], to: [RIGHT + 5, 117] },
    { kind: 'led', label: 'TRUE PEAK', at: [RIGHT + 5, 117], colour: 'green', when: ['tp', 'insert'] },
    { kind: 'text', at: [RIGHT, 111], text: 'TRUE PEAK', size: 2 },
    ...knob({ kind: 'knob', key: 'ceiling_dbtp', label: 'CEILING', at: [RIGHT, 97], diameter: 11, cap: 'yellow', minimum: -12, maximum: 0, step: 0.1, unit: 'dBTP', scale: [[-12, '-12'], [-6, '-6'], [-1, '-1'], [0, '0']] }, 'CEILING'),
    ...truePeakKnob('lookahead_ms', 'LOOK-AHEAD', 'AHEAD ms', [LEFT, 102], 0.5, 5, 0.1, 'ms', [[0.5, '.5'], [5, '5']]),
    { kind: 'push', key: 'link', label: 'LINK (lit: the channels limited together)', at: [LEFT - 4, 86], diameter: 6, colour: 'white' },
    { kind: 'text', at: [LEFT + 5, 86], text: 'LINK', size: 2 },
    ...truePeakKnob('drive_db', 'DRIVE', 'DRIVE dB', [RIGHT, 74], 0, 20, 0.5, 'dB', [[0, '0'], [20, '20']]),
    ...truePeakKnob('release_ms', 'RELEASE', 'RLS ms', [LEFT, 47], 10, 1000, 1, 'ms', [[10, '10'], [1000, '1k']], true),
    ...foot('LIM', 'lim_led'),
  ],
};

/** The M466D panel: the de-esser (the detector of the compressor through the DS-NG band), with red knobs. Its VU shows what it takes off. */
const M466D_PANEL: Panel = {
  width: WIDTH, ...PANEL_EDGES,
  items: [
    vu,
    ...sens(SENS_AT),
    ...makeup(MAKEUP_AT),
    ...knob({ kind: 'knob', key: 'ds_hz', label: 'DS-NG', at: DEESSER_FREQUENCY_AT, diameter: 15, cap: 'red', minimum: 1000, maximum: 8000, log: true, unit: 'Hz', ticks: 13, scale: [[1000, '1kHz'], [8000, '8kHz']] }, 'DS-NG'),
    ...knob({ kind: 'knob', key: 'comp_thld_db', label: 'THLD', at: THRESHOLD_AT, diameter: 11, cap: 'red', minimum: -20, maximum: 0, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [-16, '16'], [-12, '12'], [-8, '8'], [-4, '4'], [0, '0']] }, 'THLD'),
    ...knob({ kind: 'knob', key: 'slope', label: 'RANGE', at: SLOPE_AT, diameter: 11, cap: 'red', minimum: 1.5, maximum: 10, log: true, reverse: true, step: 0.1, fmt: (ratio) => `${ratio.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] }, 'RANGE'),
    ...knob({ kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: RELEASE_AT, diameter: 11, cap: 'red', minimum: 0.1, maximum: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] }, 'RLS'),
    ...foot('DEESS', 'comp_led'),
  ],
};

/** The M466C panel: the compressor. Its VU has the `GR` / VU key (out: gain reduction, in: the output). SLOPE and `RLS` (release) are side by side. */
const M466C_PANEL: Panel = {
  width: WIDTH, ...PANEL_EDGES,
  items: [
    vu,
    ...sens(SENS_AT),
    { kind: 'push', key: 'meter_vu', label: 'GR / VU (out: gain reduction, in: the output)', at: at(10.87, 99.51), diameter: 9.2, colour: 'white' },
    { kind: 'text', at: at(4.2, 92.3), text: 'GR', size: 2.2 },
    { kind: 'text', at: at(17.6, 92.3), text: 'VU', size: 2.2 },
    ...makeup(MAKEUP_AT),
    ...knob({ kind: 'knob', key: 'comp_thld_db', label: 'COMP THLD', at: THRESHOLD_AT, diameter: 11, minimum: -20, maximum: 0, step: 0.5, unit: 'dB', scale: [[-20, '-20'], [-16, '16'], [-12, '12'], [-8, '8'], [-4, '4'], [0, '0']] }, 'COMP THLD'),
    ...knob({ kind: 'knob', key: 'slope', label: 'SLOPE', at: SLOPE_AT, diameter: 11, cap: 'green', minimum: 1.5, maximum: 10, log: true, reverse: true, step: 0.1, fmt: (ratio) => `${ratio.toFixed(1)}:1`,
      scale: [[10, '10'], [5, '5'], [3, '3'], [2, '2'], [1.5, '1.5']] }, 'SLOPE'),
    ...knob({ kind: 'knob', key: 'comp_rls_s', label: 'RLS', at: RELEASE_AT, diameter: 11, cap: 'green', minimum: 0.1, maximum: 5, log: true, unit: 's', scale: [[0.1, '0.1'], [5, '5']] }, 'RLS'),
    ...foot('COMP', 'comp_led'),
  ],
};

/** The M466L, M466D and M466C faces. Why: index.ts fills rack 3 with them. */
/** The limiter and the compressor take the M466's KEY (XTM (Ward-Beck XTM console) issue 133); the de-esser hears its own sibilance only. */
export const M466L: InsertFace = { id: 'M466L', label: 'LIMITER', groups: [], panel: M466L_PANEL, keyed: true };
export const M466D: InsertFace = { id: 'M466D', label: 'DE-ESSER', groups: [], panel: M466D_PANEL };
export const M466C: InsertFace = { id: 'M466C', label: 'COMP', groups: [], panel: M466C_PANEL, keyed: true };
