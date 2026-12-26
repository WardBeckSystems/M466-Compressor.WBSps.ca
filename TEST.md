# Test: COMPRESSOR bucket

The M466 Compressor - Limiter, the M467 Noise Gate, the M406B, their meters (M466M, M406M), the M466C / M466L /
M466D and the M406K as inserts on the inputs of the router.

## Automated test

From a clone of this repository alone: `node test/run.mjs` (it fetches the shell that
[module-interface.json](module-interface.json) names and writes `test/results/`; the guide is "Test a module" in the XTM's
[docs/SDK.md](https://github.com/WardBeckSystems/XTM.WBSps.ca/blob/main/docs/SDK.md#test-a-module)).

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs Compressor.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| Links | Each link in the Markdown and HTML of this repo goes to a file that git tracks, and each `#anchor` goes to a heading. |
| The XTM, headless, on DYNAMICS → COMPRESSOR | Min. 10 modules. The M466, M466M, M406B, M406M and M467 show. No part is outside its module, but the M466M tape can go across the seam onto its M466. No script error. |
| `GET /api/racks` (only when the Tap answers on :8467) | Status 200, JSON with the keys `modules` and `racks` |

Exit 0: each check passed or was skipped. On a failure, the reason is below the summary table. The screenshot is in
the scratch folder.

## Test by hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Open DYNAMICS → COMPRESSOR. On the RECEIVER of an M466, pick an input of the router. Make sure that the IN bars
   move, and that the module transmits `<source>.Compressed`.
2. Lower LIMIT THLD and push LIM. Make sure that the LIMIT 12 / 6 lamps come on at loud peaks. Push GR / VU and
   make sure that the meter changes.
3. Push COMP, lower COMP THLD and change SLOPE. Make sure that the gain reduction on the meter increases.
4. On the M467, increase THLD. Make sure that the GATE lamp goes off in the quiet parts, and that ATTEN closes the
   gate. Pick a KEY flow. Make sure that the gate opens on it.
5. On an M466L push TRUE PEAK (the lamp lights). Set CEILING −1 and play a loud programme. Make sure the output never
   reads above −0.9 dBTP on a true peak meter, and the latency is AHEAD (1.5 ms: 72 samples at 48 kHz). The same in
   DYNAMICS → LEVEL, bucket 1 (M466L.11 … .20, in TRUE PEAK from the start). DSP: `cargo test -p wbs-inserts` in
   Ward-Beck-Plugin-Core (`m466parts::tests::true_peak_*`, `truepeak::tests`, `keyed::a_saved_m466p_loads_as_an_m466l_in_true_peak`).
6. Hold a model number for 0.6 s. Make sure that the deep settings (IN VU, PREAMP, the 1 kHz transfer, SETTINGS,
   OUT VU) show. Hold it again or push Escape to go back.

The automated test does not look at bucket 4 (M406K).

Last test by hand: not recorded.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, each pull request
and each week (two at a time; a 429 counts as a pass). To check outside links too, add `--external` to the command
above.
