/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The look of the M406K McCURDY COMPRESSOR: its style sheet (M406K.css) and the drawings that its face uses by
 * reference (`<use href="#mc-cp-…">`): the McCurdy knob of each cap colour, the light on it, the badge and the `GR`
 * lamps. As the reference drawing (2027/McCurdy Radio/svg/McCurdy-Compressor.svg) draws them: the knob at radius 31.
 *
 * Why a separate file: the drawings and the style sheet apart from the panel's data. It loads with M406K.ts, on the
 * first drawing of the COMPRESSOR rack. Used by: M406K.ts.
 */

import './M406K.css';

/** The cap colours, as the photographs show them. */
const CAPS = { yellow: '#f2d21c', green: '#2f9a43', blue: '#2a9ac4', black: '#16181b' } as const;

/** Gives the turning part of the McCurdy knob with cap `colour`: the fluted grey skirt (24 corners, 12 flutes), the rim, the cap and the white pointer. */
function knobSymbol(name: string, colour: string): string {
  const outline = Array.from({ length: 24 }, (_, pointIndex) => {
    const angle = (pointIndex * Math.PI) / 12, reach = pointIndex % 2 ? 29.4 : 31;
    return `${(reach * Math.sin(angle)).toFixed(2)},${(-reach * Math.cos(angle)).toFixed(2)}`;
  }).join(' ');
  const flutes = Array.from({ length: 12 }, (_, fluteIndex) => {
    const angle = ((fluteIndex * 2 + 1) * Math.PI) / 12, sine = Math.sin(angle), negativeCosine = -Math.cos(angle);
    return `M${(23.6 * sine).toFixed(2)} ${(23.6 * negativeCosine).toFixed(2)}L${(28.6 * sine).toFixed(2)} ${(28.6 * negativeCosine).toFixed(2)}`;
  }).join('');
  return `<symbol id="mc-cp-knob-${name}" overflow="visible"><polygon points="${outline}" fill="#bdbcaa" stroke="#8f8e7e" stroke-width="1"/>`
    + `<path d="${flutes}" stroke="#8f8e7e" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.75"/>`
    + `<circle r="23.4" fill="#8f8e7e" opacity="0.6"/><circle r="22" fill="${colour}"/>`
    + '<line x1="0" y1="-4" x2="0" y2="-20" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/></symbol>';
}

/** The drawings, in one hidden SVG (Scalable Vector Graphics) at the end of the page. */
const DEFINITIONS = '<svg id="mc-cp-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
  + '<radialGradient id="mc-cp-gloss" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="0.45" stop-color="#ffffff" stop-opacity="0.08"/><stop offset="1" stop-color="#000000" stop-opacity="0.25"/></radialGradient>'
  + '<radialGradient id="mc-cp-shadow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'
  + '<pattern id="mc-cp-segments" width="3.2" height="1.3" patternUnits="userSpaceOnUse"><rect width="3.2" height="1" fill="#ff3b22"/></pattern>'
  + Object.entries(CAPS).map(([name, colour]) => knobSymbol(name, colour)).join('')
  // the light, which does not turn: the shadow below and right of the knob, the gloss on its cap
  + '<symbol id="mc-cp-knob-shadow" overflow="visible"><ellipse cx="3" cy="5" rx="34" ry="33" fill="url(#mc-cp-shadow)"/></symbol>'
  + '<symbol id="mc-cp-knob-gloss" overflow="visible"><circle r="22" fill="url(#mc-cp-gloss)"/></symbol>'
  + '<symbol id="mc-cp-badge" overflow="visible"><path d="M3 4 L97 4 L84 33 Q83 36 79 36 L21 36 Q17 36 16 33 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>'
  + '<text x="33" y="28" font-family="Georgia, \'Times New Roman\', serif" font-size="34" font-weight="700" fill="currentColor" text-anchor="middle" letter-spacing="-1">m</text>'
  + '<rect x="47" y="23" width="40" height="4.5" fill="currentColor"/>'
  + '<text x="68" y="19" font-family="Georgia, \'Times New Roman\', serif" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">CURDY</text></symbol>'
  + '</defs></svg>';

/** Puts the drawings into the page, one time. Why: every copy of the face uses them by reference. */
export function installLook(): void {
  if (!document.getElementById('mc-cp-defs')) document.body.insertAdjacentHTML('beforeend', DEFINITIONS);
}
