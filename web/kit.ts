/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The panel kit of the COMPRESSOR rack: the parts that the module faces share.
 *
 * The panels are as their repositories draw them. Each hole is where MECHANICAL/<Mxxx>.model.json puts it (millimetres, the first
 * coordinate across from the left edge, the second up from the bottom). The legends and caps come from the front-panel drawing and the photos
 * (PHOTOS/). The M466 trace does not have the `LIM` and `COMP` keys. They are below their lamps, as on the R002 drawing.
 *
 * Why a separate file: the M466, the M467 and the M466S (Filters) use `across`.
 *
 * Used by: M466.ts, M467.ts, and src/modules/insert-kit.ts (the shell's re-export for the M466S).
 */

import type { PanelItem } from '../../src/modules/insert-rack';

/** Moves each part of a panel across by `distance` millimetres. Why: the M466 and M467 parts move onto the centre line of the module (user, 2026-12-04). */
export const across = (items: PanelItem[], distance: number): PanelItem[] => items.map((item) => {
  const moved = (point: [number, number]): [number, number] => [+(point[0] + distance).toFixed(2), point[1]];
  return item.kind === 'wire' ? { ...item, from: moved(item.from), to: moved(item.to) } : { ...item, at: moved(item.at) };
});
