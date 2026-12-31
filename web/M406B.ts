/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M406B Compressor/Limiter (1969|2) in the COMPRESSOR rack: THRESHOLD +8 … −12 dBm (decibels relative to 1 milliwatt), COMPRESSION 2,
 * 3, 5, 10:1 and L, RECOVERY ¼ … 5 seconds, DE-ESS 0 … 8 decibels at 6 kilohertz, the INSERT key and its lamp.
 *
 * The DSP (Digital Signal Processing) is the crate of the module repository (MODULES.DYNAMICS.M406B-Compressor-Limiter/SOFTWARE/plugin), which is also
 * its VST3 / CLAP (CLever Audio Plug-in) plugin. The face follows the 1969 data sheet photograph, from top to bottom. RECOVERY and DE-ESS are
 * concentric (user, 2026-12-07: "they do share a shaft"). They follow the 400-series style guide, as on the M402B:
 * - COMPRESSION is a winged ring.
 * - RECOVERY is a winged ring with its legends above it. DE-ESS is the small knob on it, with its legends below.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelKnob } from '../../src/modules/insert-rack';

/** The legends of the switches, as the panel prints them. Why: the panel and the step lists show the same positions. */
export const THRESHOLD = ['+8', '6', '4', '2', '0', '2', '4', '6', '8', '10', '−12'];
export const SLOPE = ['2', '3', '5', '10', 'L'];
export const RECOVERY = ['1', '2', '3', '4', '5'];
export const SIBILANCE = ['0', '2', '4', '6', '8'];
/** The readouts of the switches, with signs and units. Why: the panel legends have no units. */
const SAY_THRESHOLD = ['+8', '+6', '+4', '+2', '0', '−2', '−4', '−6', '−8', '−10', '−12'];
const SAY_SLOPE = ['2:1', '3:1', '5:1', '10:1', 'LIMIT'];
const SAY_RECOVERY = ['¼ s', '½ s', '1 s', '3 s', '5 s'];

/** Makes a step switch over its legends, with the readout `say`. Why: each control of the M406B is a switch. */
const stepSwitch = (key: string, label: string, legends: string[], say: string[], at: [number, number], diameter: number, more: Partial<PanelKnob> = {}): PanelKnob => ({
  kind: 'knob', key, label, at, diameter: diameter, minimum: 0, maximum: legends.length - 1, step: 1, ticks: legends.length,
  scale: legends.map((legend, position): [number, string] => [position, legend]), fmt: (value) => say[Math.round(value)] ?? '', ...more,
});
/**
 * The place, the size (13 millimetres) and the legend radius of the RECOVERY ring. RECOVERY uses the top half of the dial and
 * DE-ESS uses the bottom half, on the same radius. Each turns clockwise, with a gap on each side.
 * Why: the user asked for a split dial (user, 2026-12-07: "this should be split").
 */
const RECOVERY_AT: [number, number] = [20.35, 69], RECOVERY_DIAMETER = 13, RECOVERY_LEGEND_RADIUS = +(1.5 * RECOVERY_DIAMETER / 2 + 1).toFixed(2);

/** The M406B panel: 1.58 inches wide (40.7 millimetres, as the narrow modules of the FILTERS rack), measured up from the bottom. Why: the face copies the 1969 data sheet. */
const M406B_PANEL: Panel = {
  width: 40.7, top: 172, bottom: 18,
  items: [
    { kind: 'text', at: [20.35, 165], text: 'THRESHOLD', size: 2.6 },
    stepSwitch('threshold', 'THRESHOLD dBm', THRESHOLD, SAY_THRESHOLD.map((legend) => `${legend} dBm`), [20.35, 146], 15),
    { kind: 'text', at: [20.35, 126], text: 'COMPRESSION', size: 2.6 },
    stepSwitch('slope', 'COMPRESSION', SLOPE, SAY_SLOPE, [20.35, 108], 15, { wing: true }),
    // The VU (Volume Unit) / `GR` key is on the M406M, the meter that it switches (user, 2026-12-09: the VU / gain reduction button moves to the M406M).
    { kind: 'text', at: [20.35, +(RECOVERY_AT[1] + RECOVERY_LEGEND_RADIUS + 4).toFixed(2)], text: 'RECOVERY', size: 2.6 },
    stepSwitch('recovery', 'RECOVERY', RECOVERY, SAY_RECOVERY, RECOVERY_AT, RECOVERY_DIAMETER, { wing: true, arc: [-66, 66], scaleRadius: RECOVERY_LEGEND_RADIUS }),
    stepSwitch('de_ess', 'DE-ESS dB', SIBILANCE, SIBILANCE.map((legend) => `${legend} dB`), RECOVERY_AT, +(0.523 * RECOVERY_DIAMETER).toFixed(2), { onRing: true, arc: [114, 246], scaleRadius: RECOVERY_LEGEND_RADIUS }),
    { kind: 'text', at: [20.35, +(RECOVERY_AT[1] - RECOVERY_LEGEND_RADIUS - 4).toFixed(2)], text: 'DE-ESS', size: 2.6 },
    // The lamp left, the key right, as on the module (its photograph); above the tape of the M406M, which spans the seam.
    { kind: 'led', label: 'INSERT', at: [10, 43], colour: 'red', meter: 'lamp', when: ['insert'] },
    { kind: 'wire', from: [10, 43], to: [29, 43] },
    { kind: 'push', key: 'insert', label: 'INSERT', at: [29, 43], diameter: 10, colour: 'white' },
  ],
};

/** The M406B face. Why: index.ts puts one at the end of racks 1 and 2, with its M406M. */
export const M406B: InsertFace = {
  id: 'M406B', label: 'Comp / De-ess', panel: M406B_PANEL,
  groups: [
    { title: 'THRESHOLD', controls: [{ kind: 'steps', key: 'threshold', label: 'dBm', legends: SAY_THRESHOLD }] },
    { title: 'COMPRESSION', controls: [
      { kind: 'steps', key: 'slope', label: 'ratio', legends: SAY_SLOPE },
    ] },
    { title: 'RECOVERY', controls: [
      { kind: 'steps', key: 'recovery', label: 's', legends: SAY_RECOVERY },
      { kind: 'steps', key: 'de_ess', label: 'DE-ESS', legends: SIBILANCE },
    ] },
    { title: 'INSERT', controls: [{ kind: 'key', key: 'insert', label: 'IN' }] },
  ],
};
