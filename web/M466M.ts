/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M466M Meter in the COMPRESSOR rack (the meter module of the M466, 1976|9).
 *
 * It is the face of the M467 with no gate parts (user, 2026-12-06: "an M467 be stripped of all the gate stuff and be
 * duplicated as the M466 Meter and bus selector"). It has the edgewise VU (Volume Unit) of the M467 and six interlocked keys. The
 * keys select the bus that the meter reads:
 * - OUT: the output (0 VU = −20 decibels relative to full scale).
 * - IN: the input.
 * - `GR`: the gain reduction of the compressor and the limiter together (0 = none, down while it works).
 * - VU: as the `GR` / VU key of the M466 sets it.
 * - GATE: the gate in (the input after GAIN and `SENS`).
 * - KEY: the key in.
 *
 * It has no DSP (Digital Signal Processing). It is next to its M466 and reads it (InsertFace.follows). This browser keeps the keys.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts, src/modules/insert-faces.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { maskingTape, tapeStore, type TapeStore } from '../../src/modules/masking-tape';

/** The masking tapes of the meters, by module id. Why: each meter carries a name. The M466M of a sub-group writes on the name of the sub-group instead. */
const meterTapes = tapeStore('xtm.meters');

/** Gives the loudest channel in decibels relative to full scale, or −120 when there is none. Why: the VU shows one value for all channels. */
const loudest = (channelDecibels: number[] | undefined) => (channelDecibels?.length ? Math.max(...channelDecibels) : -120);

/** The six BUS keys, top to bottom: [value, legend, what it reads]. Why: user, 2026-12-06: the gain reduction, input and output and VU and gate in and key in as switched inputs. */
const BUS: [number, string, string][] = [
  [2, 'OUT', 'the output (0 VU = −20 dBFS)'],
  [1, 'IN', 'the input'],
  [0, 'GR', 'gain reduction (compressor + limiter)'],
  [3, 'VU', "as the M466's own GR / VU key says"],
  [4, 'GATE', 'the gate in: what the dynamics hear, after GAIN and SENS'],
  [5, 'KEY', 'the key in: the KEY flow (rests when the module has none)'],
];

/** The M466M panel. Why: it copies the M467 panel. */
const M466M_PANEL: Panel = {
  width: 55.49, top: 196, bottom: 20,
  items: [
    // The VU is where the M467 has it (user, 2026-12-06: "should not have been scaled so big"). The six keys are next to it.
    { kind: 'vu', at: [17.2, 152], width: 22, height: 80, meter: 'vu' },
    { kind: 'text', at: [35.7, 186], text: 'BUS', size: 2.3 },
    ...BUS.flatMap(([value, legend, what], row): Panel['items'] => [
      { kind: 'push', key: 'bus', label: `BUS: ${what}`, at: [35.7, 179 - row * 10.4], diameter: 7.4, colour: 'white', value },
      { kind: 'text', at: [46.6, 179 - row * 10.4], text: legend, size: 2 },
    ]),
    { kind: 'led', label: 'GR (reducing 1 dB or more)', at: [17.2, 100], colour: 'red', meter: 'gr' },
    // A piece of masking tape four rows tall (user, 2026-12-10: "The M466M needs a piece of masking tape that is 4 rows tall").
    // It is below the `RLS` (release) of the M466 next to it, near the bottom screw (user, 2026-12-11: below the release knob, closer to the screw).
    { kind: 'html', key: 'tape', at: [27.75, 29], width: 46 },
  ],
};

/**
 * Makes the M466M for M466 `of` (M466 → M466M, M466.2 → M466M.2). `tape` is the name that it carries: the store, the
 * id and the words to show when nothing is written (default: its own tape, blank).
 *
 * Why: index.ts puts one next to each M466 in rack 1. Other racks (Faders, COMS) use it for their sub-groups.
 */
export const makeCompressorMeterFace = (of: string, tape?: { store: TapeStore; id: string; fallback: () => string; colour?: () => string | undefined }): InsertFace => ({
  id: of.replace('M466', 'M466M'), label: 'Meter', groups: [], panel: M466M_PANEL, follows: of, local: { bus: 0 },
  tapes: tape?.store ?? meterTapes, tapeMaximum: 48,
  html: () => ({ tape: maskingTape(tape?.store ?? meterTapes, tape?.id ?? of.replace('M466', 'M466M'), tape?.fallback() ?? '', { className: 'ir-tape ir-tape-4', colour: tape?.colour?.() }) }),
  meters: (live, local) => {
    const settings = live?.settings ?? {};
    const gainReduction = ((live?.meters.comp_gr_db as number) || 0) + ((live?.meters.lim_gr_db as number) || 0);
    const output = loudest(live?.out_dbfs) + 20, input = loudest(live?.in_dbfs) + 20;
    const vu = [
      () => -gainReduction,                                                             // gain reduction
      () => input,                                                                      // IN
      () => output,                                                                     // OUT
      () => (settings.meter_vu ? output : -gainReduction),                              // VU: the M466's key
      () => input + ((settings.pre_gain_db as number) || 0) + ((settings.sens_db as number) || 0), // GATE IN
      () => loudest(live?.key_dbfs) + 20,                                               // KEY IN
    ][Number(local.bus) || 0]?.() ?? -30;
    return { vu, gr: gainReduction >= 1 };
  },
});
