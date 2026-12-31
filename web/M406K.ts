/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M406K McCURDY COMPRESSOR: an homage to the McCurdy Radio Industries CP159 Compressor/Limiter (the
 * 1977 price list), drawn from the photographs of the module and the reference drawing
 * (2027/McCurdy Radio/svg/McCurdy-Compressor.svg).
 *
 *   INPUT SENS (yellow cap)   0 … 30 decibels: the threshold is −6 decibels relative to full scale less it (the default 12: −18)
 *   COMP/L (green cap)        the ratio switch: 3, 4, 6, 12 to 1 and L (limit)
 *   ATTACK, RELEASE (blue)    0.5 … 50 milliseconds and 50 … 3000 milliseconds
 *   OUTPUT (black cap)        0 … +20 decibels after the compressor
 *   `GR` (gain reduction)       the red bar meter, 0 … 20 decibels, from the DSP's (Digital Signal Processing) `gr_db`
 *   the clear key             IN / OUT (`insert`), the clear lens at the end of the photographed panel
 *
 * The knobs are McCurdy's (grey fluted skirt, coloured cap, white pointer; the EQ155 knob style), not the Ward-Beck
 * knobs: the face draws them itself (the panel knob's `body`). The DSP is Ward-Beck-Plugin-Core inserts
 * mccurdy_compressor.rs, in the Tap's racks.
 *
 * The photograph of a unit sold as "8996 Compressor Limiter" (2019) shows the panel lying on its side, its lettering read
 * from the side: turned so that the lettering reads upright, `INPUT SENS.` is at the top and the `GR` bar runs down the
 * right, as here.
 *
 * Why a separate file: each module face has its own file. index.ts loads it (and its look, M406K.css and M406K-look.ts)
 * when the COMPRESSOR rack is first drawn, not with the page. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';
import { installLook } from './M406K-look';

/** The colours of the caps, as the photographs show them (their drawings are in M406K-look.ts). */
type McCurdyCap = 'yellow' | 'green' | 'blue' | 'black';

/**
 * Gives the McCurdy knob for radius `radius` (millimetres): the grey skirt with twelve flutes, the coloured cap and the
 * white pointer (drawn at radius 31 in M406K-look.ts, scaled here). The skirt, the cap and the pointer turn (class
 * ir-rot, `rotation`); the gloss and the shadow stay, as the light does.
 */
function mcCurdyKnob(cap: McCurdyCap): (radius: number, rotation: string) => string {
  return (radius, rotation) => {
    const scale = `transform="scale(${(radius / 31).toFixed(4)})"`;
    return `<use href="#mc-cp-knob-shadow" ${scale}/><g class="ir-rot" ${rotation}><use href="#mc-cp-knob-${cap}" ${scale}/></g><use href="#mc-cp-knob-gloss" ${scale} pointer-events="none"/>`;
  };
}

/** The panel's size: one module wide, the band below the INPUT keys. */
const WIDTH = 55.49, PANEL_EDGES = { top: 196, bottom: 20 };
/** The column of the knobs, and of the `GR` bar (millimetres across), as on the reference drawing. */
const KNOBS_ACROSS = 20.5, METER_ACROSS = 48.4;
/** The height of each knob (millimetres up), 33 apart, and their skirt diameter. */
const SENSITIVITY_UP = 180, RATIO_UP = 147, ATTACK_UP = 114, RELEASE_UP = 81, OUTPUT_UP = 48, KNOB_DIAMETER = 15;
/** The `GR` bar: its top and length in millimetres, and the decibels at its foot. */
const METER_TOP = 150, METER_LENGTH = 104, METER_FULL_SCALE = 20;

/** Gives a `MIN` … `MAX` knob over `key` with its name below it, as each continuous knob of the panel is. */
const continuous = (key: string, label: string, up: number, cap: McCurdyCap, lowest: number, highest: number, step: number, unit: string, log = false): PanelItem[] => [
  { kind: 'knob', key, label, at: [KNOBS_ACROSS, up], diameter: KNOB_DIAMETER, minimum: lowest, maximum: highest, step, unit, log, body: mcCurdyKnob(cap), scale: [[lowest, 'MIN'], [highest, 'MAX']] },
  { kind: 'text', at: [KNOBS_ACROSS, up - 14.2], text: label, size: 2.3 },
];

/** The `GR` bar meter: a slot with the red lamp strip, filled from the top as the gain comes down; its decibels beside it. */
const meterHtml = (): string => {
  const marks = [0, 5, 10, 15, 20].map((decibels) => {
    const down = ((decibels / METER_FULL_SCALE) * METER_LENGTH).toFixed(2);
    return `<line x1="-2.4" y1="${down}" x2="-1.2" y2="${down}"/><text x="-3.2" y="${down}">${decibels}</text>`;
  }).join('');
  return `<svg class="mc-gr" viewBox="-6 -1 10 ${METER_LENGTH + 2}" style="width:calc(var(--u) * 10);height:calc(var(--u) * ${METER_LENGTH + 2})" aria-label="GR (gain reduction), 0 … ${METER_FULL_SCALE} decibels">`
    + `<rect class="mc-gr-slot" x="-0.6" y="-0.6" width="3.2" height="${METER_LENGTH + 1.2}" rx="0.4"/>`
    + `<rect class="mc-gr-dark" x="0" y="0" width="2" height="${METER_LENGTH}"/>`
    + '<rect class="mc-gr-fill" x="0" y="0" width="2" height="0" fill="url(#mc-cp-segments)"/>'
    + `<g class="mc-gr-marks">${marks}</g></svg>`;
};

/** The McCurdy badge (the cast "m CURDY" plate at the foot of the reference drawing; its drawing is in M406K-look.ts). */
const badgeHtml = (): string => '<svg class="mc-badge" viewBox="0 0 100 40" style="width:100%" aria-label="McCurdy"><use href="#mc-cp-badge"/></svg>';

/** The panel. */
const M406K_PANEL: Panel = {
  width: WIDTH, ...PANEL_EDGES,
  items: [
    // INPUT SENS., its name above and right, as engraved
    ...continuous('sens_db', 'INPUT SENS.', SENSITIVITY_UP, 'yellow', 0, 30, 0.5, 'dB'),
    // COMP/L: five positions on the upper arc, 3 at ten o'clock to L at three
    { kind: 'knob', key: 'comp_l', label: 'COMP/L', at: [KNOBS_ACROSS, RATIO_UP], diameter: KNOB_DIAMETER, minimum: 0, maximum: 4, step: 1, ticks: 5, arc: [-45, 90], body: mcCurdyKnob('green'),
      fmt: (position) => ['3:1', '4:1', '6:1', '12:1', 'L (limit)'][Math.round(position)] ?? '', scale: [[0, '3'], [1, '4'], [2, '6'], [3, '12'], [4, 'L']] },
    { kind: 'text', at: [KNOBS_ACROSS, RATIO_UP - 14.2], text: 'COMP./L', size: 2.3 },
    ...continuous('attack_ms', 'ATTACK', ATTACK_UP, 'blue', 0.5, 50, 0.1, 'ms', true),
    ...continuous('release_ms', 'RELEASE', RELEASE_UP, 'blue', 50, 3000, 1, 'ms', true),
    ...continuous('output_db', 'OUTPUT', OUTPUT_UP, 'black', 0, 20, 0.5, 'dB'),
    // `GR`: its legend above the bar
    { kind: 'text', at: [METER_ACROSS, METER_TOP + 5.5], text: 'GR', size: 2.6 },
    { kind: 'html', key: 'gr', at: [METER_ACROSS - 2.1, METER_TOP - (METER_LENGTH + 2) / 2 + 1], width: 10 },
    // IN / OUT: the clear lens key below the bar
    { kind: 'push', key: 'insert', label: 'IN / OUT (lit: in)', at: [METER_ACROSS, 33], diameter: 6.4, colour: 'white' },
    { kind: 'text', at: [METER_ACROSS, 27], text: 'IN', size: 2.1 },
    // the McCurdy badge at the foot
    { kind: 'html', key: 'badge', at: [KNOBS_ACROSS, 26.5], width: 15 },
  ],
};

/** The drawings of the look are put into the page with the first drawing of the face. Why: they are shared by every copy. */
let lookLoaded = false;

/** The M406K face. Why: index.ts puts it in rack 4. */
export const M406K: InsertFace = {
  id: 'M406K',
  homage: 'CP159',
  label: 'McCURDY COMPRESSOR',
  groups: [],
  panel: M406K_PANEL,
  // the DSP's defaults, so the idle face shows them
  initial: { insert: true, sens_db: 12, comp_l: 1, attack_ms: 5, release_ms: 300, output_db: 0 },
  html: () => {
    if (!lookLoaded) { lookLoaded = true; installLook(); }
    return { gr: meterHtml(), badge: badgeHtml() };
  },
  // the `GR` bar: filled from the top, 0 … 20 decibels of gain reduction
  draw: (moduleElement, meters) => {
    const fill = moduleElement.querySelector('.mc-gr-fill');
    if (!fill) return;
    const reduction = typeof meters?.gr_db === 'number' ? meters.gr_db : 0;
    const height = ((Math.min(METER_FULL_SCALE, Math.max(0, reduction)) / METER_FULL_SCALE) * METER_LENGTH).toFixed(1);
    if (fill.getAttribute('height') !== height) fill.setAttribute('height', height);
  },
};
