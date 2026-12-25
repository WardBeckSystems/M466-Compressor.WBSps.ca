# M466-Compressor.WBSps.ca: the COMPRESSOR bucket

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M466 Compressor - Limiter** | COMPRESSOR, LIMITER AND DE-ESSER | [#compressor](https://xtm.wbsps.ca/#compressor) | [M466](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module) | [wbs-m466](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module/tree/main/SOFTWARE/plugin/src) |
| **M466M Compressor Meter** | METER AND BUS KEYS FOR THE M466 | [#compressor](https://xtm.wbsps.ca/#compressor) | [M466M](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466M-Compressor-Meter-Module) | [web](https://github.com/WardBeckSystems/M466-Compressor.WBSps.ca/tree/main/web) |
| **M467 Noise Gate** | CLOSES THE SOUND IN PAUSES | [#compressor-2](https://xtm.wbsps.ca/#compressor-2) | [M467](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M467-Noise-Gate-and-Meter-Module) | [wbs-m467](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M467-Noise-Gate-and-Meter-Module/tree/main/SOFTWARE/plugin/src) |
| **M406B Compressor/Limiter** | COMPRESSOR AND DE-ESSER | [#compressor](https://xtm.wbsps.ca/#compressor) | [M406B](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M406B-Compressor-Limiter) | [wbs-m406b](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M406B-Compressor-Limiter/tree/main/SOFTWARE/plugin/src) |
| **M406M Compressor Meter** | METER FOR THE M406B | [#compressor](https://xtm.wbsps.ca/#compressor) | [M406M](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M406M-Compressor) | [web](https://github.com/WardBeckSystems/M466-Compressor.WBSps.ca/tree/main/web) |
| **M466C Compressor** | THE COMPRESSOR OF THE M466 | [#compressor-3](https://xtm.wbsps.ca/#compressor-3) | new; from [M466](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M466L Limiter** | LIMITER, WITH TRUE PEAK | [#compressor-3](https://xtm.wbsps.ca/#compressor-3) | new; from [M466](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M466D De-esser** | THE DE-ESSER OF THE M466 | [#compressor-3](https://xtm.wbsps.ca/#compressor-3) | new; from [M466](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M406K McCURDY COMPRESSOR** | COMPRESSOR AND LIMITER, THE McCURDY CP159 HOMAGE | [#compressor](https://xtm.wbsps.ca/#compressor) | new module | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
<!-- /made:top -->

**About the number M466C.** The archive also holds a real Ward-Beck module numbered
[M466C](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466C-Limiter-Compressor-Module) (1976, limiter and compressor).
The **M466C Compressor** below is not that module: it is a new face with the compressor section of the
[M466](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module) alone.

The COMPRESSOR bucket of the Ward-Beck XTM. It holds the Ward-Beck dynamics modules as inserts on the inputs of the
router. In the chain of an input, they come after the modules of the FILTERS bucket.

- The XTM shows it under **PROCESSING → COMPRESSOR**.
- The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) runs the DSP
  (`apps/racks`, `/api/racks`).

| Module | Name | Face |
|---|---|---|
| **M466** | Compressor - Limiter (1976\|9) | LIMIT 12 / 6 lamps, LIMIT THLD, LIM key below its lamp, RLS, SENS, DS key, GR / VU key, DS-NG frequency, COMP THLD, SLOPE, COMP key below its lamp, RLS, INS |
| **M466M** | Meter (next to its M466) | Edgewise VU, six BUS keys (OUT, IN, GR, VU, GATE, KEY), GR lamp, masking tape. No DSP: it reads its M466. |
| **M467** | Noise Gate (1976\|9) | Edgewise VU, COMP TIE 2 / 1 / OFF, KEY level, GATE lamp, ATTEN (50 … 0), THLD, RLS, red NNG key with a wire to its lamp |
| **M406B** | Compressor/Limiter (1969\|2) | THRESHOLD +8 … −12 dBm, COMPRESSION 2, 3, 5, 10:1 and L, RECOVERY ¼ … 5 s with DE-ESS 0 … 8 dB on the same shaft, INSERT key and lamp |
| **M406M** | Meter (next to its M406B) | Vertical VU, yellow CP ON lamp key (in: gain reduction, out: the output), VU CAL and GR SCALE trims, masking tape. No DSP: it reads its M406B. |
| **M466C** | The compressor of the M466 | VU with GR / VU key, SENS, MAKEUP, COMP THLD, SLOPE, RLS, COMP key |
| **M466L** | The limiter of the M466 | VU on the output, LIMIT 12 / 6 lamps, SENS, MAKEUP, LIMIT THLD, RLS, LIM key; TRUE PEAK key (out by default): the look-ahead limiter on the true peak, CEILING −12 … 0 dBTP, AHEAD 0.5 … 5 ms (the latency), DRIVE, RLS ms, LINK. The retired M466P Peak Limiter (2026-12-13\|59), consolidated into it; ten stand in the LEVEL bucket (M466L.11 … .20, in TRUE PEAK) |
| **M466D** | The de-esser of the M466 | VU (what it takes off), SENS, MAKEUP, DS-NG, THLD, RANGE, RLS, DEESS key |
| **M406K** | McCurdy compressor (homage to the McCurdy CP159) | INPUT SENS 0 … 30 dB, COMP/L 3, 4, 6, 12:1 and L, ATTACK 0.5 … 50 ms, RELEASE 50 … 3000 ms, OUTPUT 0 … +20 dB, red GR (gain reduction) bar, IN / OUT key |

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M466 Compressor - Limiter" height="420">
<img src="docs/front-m466m.png" alt="The front of the M466M Compressor Meter" height="420">
<img src="docs/front-m467.png" alt="The front of the M467 Noise Gate" height="420">
<img src="docs/front-m406b.png" alt="The front of the M406B Compressor/Limiter" height="420">
<img src="docs/front-m406m.png" alt="The front of the M406M Compressor Meter" height="420">
<img src="docs/front-m466c.png" alt="The front of the M466C Compressor" height="420">
<img src="docs/front-m466l.png" alt="The front of the M466L Limiter" height="420">
<img src="docs/front-m466d.png" alt="The front of the M466D De-esser" height="420">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: COMPRESSOR in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number M466 for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#compressor](https://xtm.wbsps.ca/#compressor), [#compressor-2](https://xtm.wbsps.ca/#compressor-2) and [#compressor-3](https://xtm.wbsps.ca/#compressor-3). The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) must run on the same computer.

**M466 Compressor - Limiter**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET INS in.
5. SET COMP in.
6. TURN COMP THLD toward −20 for more.
7. WATCH the needle of the M466M drop.

**M466M Compressor Meter**

1. PICK the source on the module at left.
2. PUSH OUT to see the output.
3. PUSH IN to see the input.
4. PUSH GR to see the gain reduction.
5. WATCH the needle drop on gain reduction.

**M467 Noise Gate**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH the red key until its lamp lights.
5. TURN THLD up until the pauses close.
6. TURN ATTEN for how much it takes.
7. WATCH GATE. It lights when sound passes.

**M406B Compressor/Limiter**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET the white key in.
5. TURN THRESHOLD toward −12 for more compression.
6. TURN COMPRESSION to pick the ratio.
7. WATCH the meter on the right. It drops.

**M406M Compressor Meter**

1. PICK the source on the module at left.
2. SET CP ON in for gain reduction.
3. SET CP ON out for the output.
4. TURN the top knob to set the zero.
5. WATCH CP ON. It lights on compression.

**M466C Compressor**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET COMP in.
5. TURN COMP THLD toward −20 for more.
6. TURN SLOPE to pick the ratio.
7. WATCH the needle drop on gain reduction.

**M466L Limiter**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET LIM in.
5. TURN CEILING for the highest output level.
6. TURN DRIVE for more limiting.
7. WATCH the LIM lamp. It lights on limiting.

**M466D De-esser**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. SET DEESS in.
5. TURN DS-NG to the harsh frequency.
6. TURN THLD toward −20 for more.
7. WATCH the DEESS lamp. It lights on S.

**M406K McCURDY COMPRESSOR**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH the clear key until it lights.
5. TURN INPUT SENS toward MAX for more.
6. TURN COMP/L to pick the ratio.
7. WATCH the red GR bar grow.
<!-- /made:use -->

## Controls

| Control | What it does |
|---|---|
| RECEIVER | Below each module. Picks the MXL flow that the module takes (1 … 64 channels). The output of another module makes a chain. |
| Output | The module transmits a new flow: `<source>.Compressed` (M466), `<source>.Gated` (M467) or `<source>.Limited` (M466L). |
| KEY (M467) | A second receiver: the flow that opens the gate (by default, the input). The KEY knob sets its level (−20 … +20 dB). |
| Bars | One bar for each channel, in and out. |
| Keys | Latch (wink switches). |
| Knobs | Turn with a drag, the wheel or the arrow keys. A double-click sets the default. |
| Lamps, VU | Follow the meters of the module. |
| Model number | Hold it (0.6 s): the module moves to the first place of the bucket. Its deep settings fill the rest: IN VU, PREAMP (GAIN, DRIVE, OUTPUT), the in → out transfer at 1 kHz (WebAssembly, Ward-Beck-Plugin-Core `web-dsp`), SETTINGS, OUT VU. Hold it again, push CLOSE or push Escape to go back. |

Rest the pointer on a control to see its `/api/racks` call. Without the Tap, the modules show idle, with a note that
they need the Tap. The meter modules (M466M, M406M) keep their keys in this browser.

## Ins and outs

<!-- made:io -->
| Module |  | Flow | Channels | Rate |
|---|---|---|---|---|
| M466 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M466 | key | any MXL flow (KEY); none: its own input | 1 … 64 | the rate of the flow |
| M466 | out | `wbs-rack-m466`, named `<source>.Compressed` | as the input | as the input |
| M467 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M467 | key | any MXL flow (KEY); none: its own input | 1 … 64 | the rate of the flow |
| M467 | out | `wbs-rack-m467`, named `<source>.Gated` | as the input | as the input |
| M406B | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M406B | out | `wbs-rack-m406b`, named `<source>.Compressed` | as the input | as the input |
| M466C | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M466C | key | any MXL flow (KEY); none: its own input | 1 … 64 | the rate of the flow |
| M466C | out | `wbs-rack-m466c`, named `<source>.Compressed` | as the input | as the input |
| M466L | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M466L | key | any MXL flow (KEY); none: its own input | 1 … 64 | the rate of the flow |
| M466L | out | `wbs-rack-m466l`, named `<source>.Limited` | as the input | as the input |
| M466D | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| M466D | out | `wbs-rack-m466d`, named `<source>.DeEssed` | as the input | as the input |

Control by a protocol: each line of [Parameters](#parameters) has the same path in NMOS IS-12, NMOS IS-07 (a tally), Ember+ and SMPTE ST 2138. By RPC, `racks/m466/sens_db` is `GetRacksM466SensDb` and `SetRacksM466SensDb`; by OSC, the address `/racks/m466/sens_db`.
<!-- /made:io -->

## API

<!-- made:api -->
The Tap answers on `http://localhost:8467`. The inserts of this repo (`M466`, `M467`, `M406B`, `M466C`, `M466L` and `M466D`) share one route; the example is the M466.

**`GET /api/racks`** gives each insert that runs: `{ "modules": […], "racks": { "<id>": { … } }, "max_channels": 64 }`. One entry of `racks`:

```json
{
  "id": "M466",
  "module": "M466",
  "on": true,
  "source": "wbs-flow-ref-tone",
  "source_label": "Ward-Beck POD-33 Precision Tone Flow (Float32 5.1)",
  "keyed": true,
  "key": "",
  "key_label": "",
  "key_dbfs": [],
  "key_db": 0,
  "channels": 6,
  "rate": 48000,
  "settings": {
    "insert": true,
    "comp": true,
    "lim": true,
    "de_ess": false,
    "meter_vu": false,
    "sens_db": 0,
    "comp_thld_db": -10,
    "slope": 2,
    "…": "10 more keys"
  },
  "…": "7 more keys",
  "in_dbfs": ["…"],
  "out_dbfs": ["…"]
}
```

**`POST /api/racks`** changes one module. The answer is its entry of `racks`.

```sh
curl -s localhost:8467/api/racks -d '{"id":"M466","source":"wbs-flow-ref-tone"}'   # the source
curl -s localhost:8467/api/racks -d '{"id":"M466","settings":{"sens_db":0}}'
curl -s localhost:8467/api/racks -d '{"id":"M466","on":false}'   # out: straight through
```
<!-- /made:api -->

The XTM's `src/modules/insert-rack.ts` sends the calls. This repo holds only the faces.

```
GET  /api/racks    {modules, racks}
POST /api/racks    the settings of one module (see src/audio/engine/racks.ts in the XTM)
```

## Parameters

<!-- made:params -->
<details>
<summary>M466: 19 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m466/on` | M466 · IN | bool | true, false | – | – | get, set |
| `racks/m466/insert` | M466 · INSERT | bool | true, false | – | – | get, set |
| `racks/m466/comp` | M466 · COMP | bool | true, false | – | – | get, set |
| `racks/m466/lim` | M466 · LIM | bool | true, false | – | – | get, set |
| `racks/m466/de_ess` | M466 · DE ESS | bool | true, false | – | – | get, set |
| `racks/m466/meter_vu` | M466 · METER VU | bool | true, false | – | – | get, set |
| `racks/m466/sens_db` | M466 · SENS DB | number | −8 … 10 | – | – | get, set |
| `racks/m466/comp_thld_db` | M466 · COMP THLD DB | number | −20 … 0 | – | – | get, set |
| `racks/m466/slope` | M466 · SLOPE | number | 1.5 … 10 | – | – | get, set |
| `racks/m466/comp_rls_s` | M466 · COMP RLS S | number | 0.1 … 5 | – | – | get, set |
| `racks/m466/lim_thld_db` | M466 · LIM THLD DB | number | 0 … 20 | – | – | get, set |
| `racks/m466/lim_rls_s` | M466 · LIM RLS S | number | 0.1 … 5 | – | – | get, set |
| `racks/m466/ds_hz` | M466 · DS HZ | number | 1000 … 8000 | – | – | get, set |
| `racks/m466/comp_att_ms` | M466 · COMP ATT MS | number | – | – | – | get, set |
| `racks/m466/knee_db` | M466 · KNEE DB | number | – | – | – | get, set |
| `racks/m466/pre_gain_db` | M466 · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m466/pre_drive` | M466 · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466/out_drive` | M466 · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466/out_db` | M466 · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M467: 13 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m467/on` | M467 · IN | bool | true, false | – | – | get, set |
| `racks/m467/gate` | M467 · GATE | bool | true, false | – | – | get, set |
| `racks/m467/thld_db` | M467 · THLD DB | number | −50 … 0 | – | – | get, set |
| `racks/m467/atten_db` | M467 · ATTEN DB | number | 0 … 50 | – | – | get, set |
| `racks/m467/rls_s` | M467 · RLS S | number | 0.1 … 5 | – | – | get, set |
| `racks/m467/fast` | M467 · FAST | bool | true, false | – | – | get, set |
| `racks/m467/comp_tie` | M467 · COMP TIE | number | – | – | – | get, set |
| `racks/m467/attack_ms` | M467 · ATTACK MS | number | – | – | – | get, set |
| `racks/m467/hold_ms` | M467 · HOLD MS | number | – | – | – | get, set |
| `racks/m467/pre_gain_db` | M467 · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m467/pre_drive` | M467 · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m467/out_drive` | M467 · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m467/out_db` | M467 · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M406B: 15 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m406b/on` | M406B · IN | bool | true, false | – | – | get, set |
| `racks/m406b/insert` | M406B · INSERT | bool | true, false | – | – | get, set |
| `racks/m406b/threshold` | M406B · THRESHOLD | number | 0 … 10 | – | – | get, set |
| `racks/m406b/slope` | M406B · SLOPE | number | 0 … 4 | – | – | get, set |
| `racks/m406b/meter_vu` | M406B · METER VU | bool | true, false | – | – | get, set |
| `racks/m406b/recovery` | M406B · RECOVERY | number | 0 … 4 | – | – | get, set |
| `racks/m406b/de_ess` | M406B · DE ESS | number | 0 … 4 | – | – | get, set |
| `racks/m406b/threshold_dbm` | M406B · THRESHOLD DBM | number | – | – | – | get, set |
| `racks/m406b/ratio` | M406B · RATIO | number | – | – | – | get, set |
| `racks/m406b/recovery_s` | M406B · RECOVERY S | number | – | – | – | get, set |
| `racks/m406b/de_ess_db` | M406B · DE ESS DB | number | – | – | – | get, set |
| `racks/m406b/pre_gain_db` | M406B · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m406b/pre_drive` | M406B · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m406b/out_drive` | M406B · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m406b/out_db` | M406B · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M466C: 14 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m466c/on` | M466C · IN | bool | true, false | – | – | get, set |
| `racks/m466c/insert` | M466C · INSERT | bool | true, false | – | – | get, set |
| `racks/m466c/sens_db` | M466C · SENS DB | number | −8 … 10 | – | – | get, set |
| `racks/m466c/comp_thld_db` | M466C · COMP THLD DB | number | −20 … 0 | – | – | get, set |
| `racks/m466c/slope` | M466C · SLOPE | number | 1.5 … 10 | – | – | get, set |
| `racks/m466c/comp_rls_s` | M466C · COMP RLS S | number | 0.1 … 5 | – | – | get, set |
| `racks/m466c/comp_att_ms` | M466C · COMP ATT MS | number | – | – | – | get, set |
| `racks/m466c/knee_db` | M466C · KNEE DB | number | – | – | – | get, set |
| `racks/m466c/meter_vu` | M466C · METER VU | bool | true, false | – | – | get, set |
| `racks/m466c/makeup_db` | M466C · MAKEUP DB | number | 0 … 20 | – | – | get, set |
| `racks/m466c/pre_gain_db` | M466C · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m466c/pre_drive` | M466C · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466c/out_drive` | M466C · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466c/out_db` | M466C · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M466L: 16 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m466l/on` | M466L · IN | bool | true, false | – | – | get, set |
| `racks/m466l/insert` | M466L · INSERT | bool | true, false | – | – | get, set |
| `racks/m466l/sens_db` | M466L · SENS DB | number | −8 … 10 | – | – | get, set |
| `racks/m466l/lim_thld_db` | M466L · LIM THLD DB | number | 0 … 20 | – | – | get, set |
| `racks/m466l/lim_rls_s` | M466L · LIM RLS S | number | 0.1 … 5 | – | – | get, set |
| `racks/m466l/makeup_db` | M466L · MAKEUP DB | number | 0 … 20 | – | – | get, set |
| `racks/m466l/tp` | M466L · TRUE PEAK | bool | true, false | – | – | get, set |
| `racks/m466l/ceiling_dbtp` | M466L · CEILING | number | −12 … 0 | dBTP | 0.1 | get, set |
| `racks/m466l/lookahead_ms` | M466L · LOOK-AHEAD | number | 0.5 … 5 | ms | 0.1 | get, set |
| `racks/m466l/release_ms` | M466L · RELEASE | number | 10 … 1000 | ms | 1 | get, set |
| `racks/m466l/drive_db` | M466L · DRIVE | number | 0 … 20 | dB | 0.5 | get, set |
| `racks/m466l/link` | M466L · LINK | bool | true, false | – | – | get, set |
| `racks/m466l/pre_gain_db` | M466L · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m466l/pre_drive` | M466L · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466l/out_drive` | M466L · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466l/out_db` | M466L · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>M466D: 12 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/m466d/on` | M466D · IN | bool | true, false | – | – | get, set |
| `racks/m466d/insert` | M466D · INSERT | bool | true, false | – | – | get, set |
| `racks/m466d/sens_db` | M466D · SENS DB | number | −8 … 10 | – | – | get, set |
| `racks/m466d/ds_hz` | M466D · DS HZ | number | 1000 … 8000 | – | – | get, set |
| `racks/m466d/comp_thld_db` | M466D · COMP THLD DB | number | −20 … 0 | – | – | get, set |
| `racks/m466d/slope` | M466D · SLOPE | number | 1.5 … 10 | – | – | get, set |
| `racks/m466d/comp_rls_s` | M466D · COMP RLS S | number | 0.1 … 5 | – | – | get, set |
| `racks/m466d/makeup_db` | M466D · MAKEUP DB | number | 0 … 20 | – | – | get, set |
| `racks/m466d/pre_gain_db` | M466D · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/m466d/pre_drive` | M466D · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466d/out_drive` | M466D · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/m466d/out_db` | M466D · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

The same names, without `racks/<id>/`, are the keys of `settings` in `POST /api/racks` (`on` is beside them). A range that is not here is not stated by the registry; the DSP refuses a value that is out of its range and says why.

All of them, with their values now: `GET /api/params`.
<!-- /made:params -->

## Hooks and handles

<!-- made:hooks -->
### DSP and engine

Crate [`wbs-m466`](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `struct Settings` (`dsp`) | Every control on the front panel. |
| `struct Meters` (`dsp`) | What the panel shows: the LEDs and the meter. |
| `struct M466` (`dsp`) | The M466 itself. |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M466`) | – |
| `fn set_sample_rate(&mut self, sample_rate: f32)` (`dsp`, `M466`) | – |
| `fn reset(&mut self)` (`dsp`, `M466`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M466`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M466`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M466`) | Process planar channels in place (all channels share one detector, as the module's stereo link). |
| `fn process_keyed(&mut self, chans: &mut [&mut [f32]], key: &[&[f32]])` (`dsp`, `M466`) | Process planar channels in place with a KEY: the detector hears the KEY's channels (linked, the loudest), the gain element works on `chans`. |

Crate [`wbs-m467`](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M467-Noise-Gate-and-Meter-Module/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `struct Settings` (`dsp`) | Every control on the front panel. |
| `struct Meters` (`dsp`) | – |
| `struct M467` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M467`) | – |
| `fn set_sample_rate(&mut self, sample_rate: f32)` (`dsp`, `M467`) | – |
| `fn reset(&mut self)` (`dsp`, `M467`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M467`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M467`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M467`) | – |
| `fn process_keyed(&mut self, chans: &mut [&mut [f32]], key: &[&[f32]])` (`dsp`, `M467`) | Gate `chans` opened by `key` (planar; empty: each channel keys itself). |

Crate [`wbs-m406b`](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M406B-Compressor-Limiter/tree/main/SOFTWARE/plugin/src). The code states no latency.

| Public item | What it does |
|---|---|
| `const THRESHOLD_DBM: [f32; 11] = [8.0, 6.0, 4.0, 2.0, 0.0, -2.0, -4.0, -6.0 …` (`dsp`) | THRESHOLD, dBm, by switch position (clockwise: +8 … −12) |
| `const SLOPES: [f32; 5] = [2.0, 3.0, 5.0, 10.0, 20.0]` (`dsp`) | COMPRESSION slopes; the last is L (limit) |
| `const RECOVERY_S: [f32; 5] = [0.25, 0.5, 1.0, 3.0, 5.0]` (`dsp`) | RECOVERY, seconds, positions 1 … 5 |
| `const DE_ESS_DB: [f32; 5] = [0.0, 2.0, 4.0, 6.0, 8.0]` (`dsp`) | DE-ESS, dB of extra 6 kHz detector gain |
| `const LIMIT: usize = 4` (`dsp`) | – |
| `const RANGE_DB: f32 = 25.0` (`dsp`) | – |
| `struct Settings` (`dsp`) | Every control on the front panel (switch positions as indexes into the tables above). |
| `fn clamped(self) -> Self` (`dsp`, `Settings`) | – |
| `struct Meters` (`dsp`) | What the panel shows: the compression lamp and the external GR / VU meter. |
| `struct M406B` (`dsp`) | – |
| `fn new(sample_rate: f32) -> Self` (`dsp`, `M406B`) | – |
| `fn set_sample_rate(&mut self, sample_rate: f32)` (`dsp`, `M406B`) | – |
| `fn reset(&mut self)` (`dsp`, `M406B`) | – |
| `fn settings(&self) -> Settings` (`dsp`, `M406B`) | – |
| `fn set(&mut self, s: Settings)` (`dsp`, `M406B`) | – |
| `fn process(&mut self, chans: &mut [&mut [f32]])` (`dsp`, `M406B`) | Process planar channels in place (all channels share one detector). |

Crate [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src). The code states no latency.

<details>
<summary>65 public items</summary>

| Public item | What it does |
|---|---|
| `trait Dsp: Send` | One module's DSP behind a common face. |
| `struct ModuleDef` | A module that can be inserted. |
| `const MODULES: &[ModuleDef]` | – |
| `const RETIRED: &[(&str, &str)] = &[("M807", "redundant with the AUTOFADER (P1 …` | Modules that were retired with nothing in their place: a saved one loads as nothing (the audio passes) and says so. |
| `fn modules_json() -> Value` | – |
| `struct Insert` | – |
| `fn new(module: &str) -> Option<Insert>` (`Insert`) | – |
| `fn json(&self, meters: bool) -> Value` (`Insert`) | – |
| `struct Chains` | Chains of inserts by slot name. |
| `type Change = String` | What a `Chains::post` did, for a host's log. |
| `fn new(slots: &[&str]) -> Chains` (`Chains`) | – |
| `fn active(&self, slot: &str) -> bool` (`Chains`) | – |
| `fn process(&mut self, slot: &str, sample_rate: u32, chans: &mut [&mut [f32]])` (`Chains`) | – |
| `fn status(&self) -> Value` (`Chains`) | Every slot's chain, with meters, and the modules on offer. |
| `fn meters(&self) -> Value` (`Chains`) | Every slot's meters only (cheap to poll). |
| `fn save(&self) -> Value` (`Chains`) | The chains without meters: what a host saves. |
| `fn load(&mut self, saved: &Value)` (`Chains`) | Chains as `Chains::save` wrote them; unknown modules and bad settings are skipped, a retired one (RETIRED) with a line on stderr. |
| `fn post(&mut self, d: &Map<String, Value>) -> Result<Change, String>` (`Chains`) | Applies one command (the grammar above). |
| `struct Pre` | The preamp in front of every module and the trim after it: GAIN into the module, DRIVE IN a soft clip (tanh(k·x) / tanh(k), k = 10 × drive: none at 0, its … |
| `fn new(inner: Box<dyn Dsp>) -> Pre` (`Pre`) | – |
| `const C: f64 = 343.2` (`xtc`) | The speed of sound the Python uses, m/s. |
| `const THRESHOLD_DB: f64 = -70.0` (`xtc`) | `recursive_cancel`'s stop: a copy's peak under this, dB from the channel's peak. |
| `struct Geometry` (`xtc`) | Where the speakers and the listener are, metres (the Python's -s, -l, -e). |
| `const PYTHON: Geometry = Geometry` (`xtc`, `Geometry`) | The Python's defaults: laptop speakers a foot apart, 22 in away, a 21.5 cm head. |
| `struct Paths` (`xtc`) | What the geometry gives (`compute_geometry` and `cancel_crosstalk`'s first lines). |
| `fn delta_d(&self) -> f64` (`xtc`, `Paths`) | Δd, the extra path round the head, m |
| `fn delay_s(&self) -> f64` (`xtc`, `Paths`) | the crosstalk's delay, s |
| `fn attenuation(&self) -> f64` (`xtc`, `Paths`) | the crosstalk's level (inverse distance), as a gain |
| `fn geometry(g: Geometry) -> Paths` (`xtc`) | The Python's `compute_geometry`. |
| `fn headshadow(azimuth: f64, r: f64, sr: f64) -> (f64, f64, f64)` (`xtc`) | The Python's `headshadow_filter_coefficients` (Zölzer, DAFX 2011, pp. |
| `struct SpatialIntercom` (`xtc`) | Spatial Intercom's per-user XTC settings (`XTCSettings`, Admin › Users › user › XTC), centimetres. |
| `fn to_geometry(&self) -> Geometry` (`xtc`, `SpatialIntercom`) | – |
| `const ROOMS: [(&str, &str); 5] = [("A", "red"), ("B", "blue"), ("C", "green") …` (`xtc`) | The rooms, as Spatial Intercom names them, and their badge colours (its `roomcolors`). |
| `struct Room` (`xtc`) | One of Spatial Intercom's rooms (`RoomData`, Admin › Rooms › ROOM A … E; `rooms_defs.ts` `defaultRoom`). |
| `const WALLS: [&str; 6] = ["front", "back", "left", "right", "ceiling", "f …` (`xtc`) | The attenuation keys, in `Room::attn`'s order. |
| `fn new(letter: &str) -> Option<Room>` (`xtc`, `Room`) | `defaultRoom(letter)`; None for a letter that is not A … E. |
| `fn colour(&self) -> &'static str` (`xtc`, `Room`) | The badge colour (A red, B blue, C green, D pink, E amber). |
| `fn to_json(&self) -> serde_json::Value` (`xtc`, `Room`) | As Spatial Intercom sends it (`node.rooms`, `-rooms.modify`). |
| `fn set_json(&mut self, v: &serde_json::Value) -> Result<(), String>` (`xtc`, `Room`) | Changes from a Spatial Intercom `RoomData` (whole or in part), each value checked against its slider's range. |
| `fn filtfilt(b0: f64, b1: f64, a1: f64, x: &[f64]) -> Vec<f64>` (`xtc`) | scipy `filtfilt(b, a, x)` for a first-order filter: odd padding of 3 × max(len a, len b) = 6 samples, the steady-state start (`lfilter_zi`) scaled by the edge … |
| `fn cancel_crosstalk(signal: &[f64], p: Paths, hs: (f64, f64, f64), sr: f64) -> (Vec<f64>, Vec<f64>, usize)` (`xtc`) | `cancel_crosstalk`: (near-ear copies summed, far-ear copies summed) for one channel, and how many passes it took. |
| `fn cancel_file(left: &[f64], right: &[f64], sr: f64, g: Geometry) -> [Vec<f64>; 2]` (`xtc`) | The whole of the Python's `process_file` between reading and writing: a binaural pair in, the speaker feeds out (longer than the input by the cancelling tail … |
| `const HEAT_LIT: f32 = -60.0` (`sonic`) | dBFS of the distortion mixed in over which the HEAT lamp lights |
| `struct Sonic` (`sonic`) | – |
| `fn new() -> Sonic` (`sonic`, `Sonic`) | – |
| `fn set_magic(&mut self, m: f32)` (`sonic`, `Sonic`) | MAGIC, 0 … 1 (clamped) |
| `fn set_insert(&mut self, on: bool)` (`sonic`, `Sonic`) | – |
| `fn heat(&self) -> f32` (`sonic`, `Sonic`) | the distortion mixed in, dBFS (−120: none) |
| `fn heat_lit(insert: bool, heat: f32) -> bool` (`sonic`, `Sonic`) | the HEAT lamp: IN, and the distortion mixed in above HEAT_LIT dBFS (the plugin panel and the XTM face alike) |
| `const COEF: [[f32; 12]; 4]` (`truepeak`) | The 48 coefficients: `COEF[p][k]` = phase p, tap k (tap k multiplies the sample k back). |
| `const SPAN: usize = 12` (`truepeak`) | The span of one true peak, in samples: the samples n − SPAN + 1 … n make the peak found at n. |
| `struct TruePeak` (`truepeak`) | The interpolator of one channel: the last 12 samples, written twice so a window is always contiguous. |
| `fn step(&mut self, x: f32) -> f32` (`truepeak`, `TruePeak`) | Pushes one sample and gives its true peak magnitude (linear). |
| `fn dbtp(x: &[f32]) -> f64` (`truepeak`) | The true peak of a whole signal in dBTP (−200 at silence). |
| `const CEILING_DBTP: (f32, f32) = (-12.0, 0.0)` (`truepeak`) | The ranges of the controls. |
| `const LOOKAHEAD_MS: (f32, f32) = (0.5, 5.0)` (`truepeak`) | – |
| `const RELEASE_MS: (f32, f32) = (10.0, 1000.0)` (`truepeak`) | – |
| `const DRIVE_DB: (f32, f32) = (0.0, 20.0)` (`truepeak`) | – |
| `struct TpLimiter` (`truepeak`) | The true-peak look-ahead limiter of the M466L (TP in): its controls, the delay line, the detectors and the meters. |
| `fn new() -> TpLimiter` (`truepeak`, `TpLimiter`) | In, CEILING −1 dBTP (the usual delivery rule), LOOK-AHEAD 1.5 ms, RELEASE 100 ms, DRIVE 0, LINK in. |
| `fn lookahead_samples(&self, rate: u32) -> usize` (`truepeak`, `TpLimiter`) | The look-ahead in samples at `rate`: LOOK-AHEAD to the sample, at least one true peak's span. |
| `fn process(&mut self, sample_rate: u32, chans: &mut [&mut [f32]])` (`truepeak`, `TpLimiter`) | Limits `chans` in place (planar). |
| `fn settings(&self) -> Value` (`truepeak`, `TpLimiter`) | The controls as JSON. |
| `fn set(&mut self, c: &Map<String, Value>) -> Result<(), String>` (`truepeak`, `TpLimiter`) | Changes the controls named in `c`, each checked; nothing changes when one is wrong. |
| `fn meters(&self) -> Value` (`truepeak`, `TpLimiter`) | The meters: IN lamp, gain reduction (held, falling 20 dB/s), LIM (1 dB or more), the output's true peak, and the latency (the look-ahead, to the sample; 0 when out). |

</details>

Insert id: `M466`, `M467`, `M406B`, `M466C`, `M466L` and `M466D`, in the list `MODULES` of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). Each one has the same hooks there (`Dsp`): `process`, `settings`, `set`, `meters`.

### Face

| Export | File | What it is |
|---|---|---|
| `const THRESHOLD` | [web/M406B.ts](web/M406B.ts) | The legends of the switches, as the panel prints them. |
| `const SLOPE` | [web/M406B.ts](web/M406B.ts) | – |
| `const RECOVERY` | [web/M406B.ts](web/M406B.ts) | – |
| `const SIBILANCE` | [web/M406B.ts](web/M406B.ts) | – |
| `const M406B` | [web/M406B.ts](web/M406B.ts) | The M406B face. |
| `installLook()` | [web/M406K-look.ts](web/M406K-look.ts) | Puts the drawings into the page, one time. |
| `const M406K` | [web/M406K.ts](web/M406K.ts) | The M406K face. |
| `const meterBesideCompressor` | [web/M406M.ts](web/M406M.ts) | Makes the M406M for M406B `of` (M406B → M406M, M406B.2 → M406M.2). |
| `const M466` | [web/M466.ts](web/M466.ts) | The M466 takes a KEY (XTM (Ward-Beck XTM console) issue 133): a second receiver above the module, the flow its detector hears (default: itself). |
| `const makeCompressorMeterFace` | [web/M466M.ts](web/M466M.ts) | Makes the M466M for M466 `of` (M466 → M466M, M466.2 → M466M.2). |
| `const M466L` | [web/M466parts.ts](web/M466parts.ts) | The limiter and the compressor take the M466's KEY (XTM (Ward-Beck XTM console) issue 133); the de-esser hears its own sibilance only. |
| `const M466D` | [web/M466parts.ts](web/M466parts.ts) | – |
| `const M466C` | [web/M466parts.ts](web/M466parts.ts) | – |
| `const M467` | [web/M467.ts](web/M467.ts) | The M467 face. |
| `const COMPRESSOR_FACES` | [web/index.ts](web/index.ts) | All the faces of the COMPRESSOR bucket, in bucket order. |
| `class CompressorView` | [web/index.ts](web/index.ts) | The COMPRESSOR view. |
| `const across` | [web/kit.ts](web/kit.ts) | Moves each part of a panel across by `distance` millimetres. |

The bucket shell of the XTM (`src/modules/insert-rack.ts`) draws the panel and puts `data-ir-mod="<id>"` and `data-ir-key="<setting>"` on each control. The settings on this face: `lim_thld_db`, `lim`, `lim_rls_s`, `sens_db`, `de_ess`, `meter_vu`, `ds_hz`, `comp_thld_db`, `slope`, `comp`, `comp_rls_s`, `insert`, `bus`, `comp_tie`, `key_db`, `atten_db`, `thld_db`, `rls_s`, `gate`, `threshold`, `recovery`, `cp_on`, `cal`, `gr_scale`, `makeup_db`, `tp`, `ceiling_dbtp`, `lookahead_ms`, `link`, `drive_db`, `release_ms`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
In `Cargo.toml`:

```toml
[dependencies]
wbs-m466 = { git = "https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module", default-features = false }
```

The example [docs/example.rs](docs/example.rs):

```rust
// The M466 on one second of a loud tone, in stereo.
use wbs_m466::dsp::{Settings, M466};

fn main() {
    let mut compressor = M466::new(48000.0);
    compressor.set(Settings { comp_thld_db: -10.0, slope: 3.0, ..Settings::default() });
    let mut left: Vec<f32> = (0..48000).map(|sample_index| 0.5 * (sample_index as f32 * 0.1309).sin()).collect();
    let mut right = left.clone();
    for (left_block, right_block) in left.chunks_mut(256).zip(right.chunks_mut(256)) {
        compressor.process(&mut [left_block, right_block]); // planar blocks, changed in place
    }
    println!("compressor {:.1} dB, limiter {:.1} dB", compressor.meters.comp_gr_db, compressor.meters.lim_gr_db);
}
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a crate**: the DSP is [`wbs-m466`](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module/tree/main/SOFTWARE/plugin/src), [`wbs-m467`](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M467-Noise-Gate-and-Meter-Module/tree/main/SOFTWARE/plugin/src), [`wbs-m406b`](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M406B-Compressor-Limiter/tree/main/SOFTWARE/plugin/src) and [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src), in repos of their own.
- **As an insert**: `M466`, `M467`, `M406B`, `M466C`, `M466L` and `M466D` are ids of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). The Audio Tap runs it on any flow (`/api/racks`), and the same DSP runs in a browser as WebAssembly ([`web-dsp`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/web-dsp)).
- **As a plugin**: `M466C`, `M466L` and `M466D` are in the bundle `wbs-modules` (VST3, CLAP): `cargo xtask bundle wbs-modules --release` in [Ward-Beck-Plugin-Core](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core).
- **As a plugin** (VST3, CLAP, standalone): [MODULES.DYNAMICS.M466-Limiter-Compressor-Module](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module/releases/latest), [MODULES.DYNAMICS.M467-Noise-Gate-and-Meter-Module](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M467-Noise-Gate-and-Meter-Module/releases/latest), [MODULES.DYNAMICS.M406B-Compressor-Limiter](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M406B-Compressor-Limiter/releases/latest).
- **As a face**: the XTM mounts this repo as `Compressor.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app.ts`):

  ```ts
  mountLazy(compressorStageElement, () => import('../Compressor.WBSps.ca/web'), (loaded, element) => new loaded.CompressorView(element).build());
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs Compressor.WBSps.ca
```
<!-- /made:test -->

## MIDI 2.0

The draft profile is in [`midi/README.md`](midi/README.md) and `midi/profile.json` (plugin `racks`). The file lists the parameters of all the inserts of this plugin,
not only of this repository.
Both files are generated: do not edit them by hand.

## Install

There is no separate install step for the face: the build of the XTM includes it. The DSP (digital signal processing)
is part of the Audio Tap. To get a new module of this repository, build and install the Audio Tap and the XTM.

## Buckets

| Bucket | Modules |
|---|---|
| 1 | Four pairs M466 + M466M, then M406B + M406M |
| 2 | Four pairs M466 + M467 (M466.5 … M466.8), then M406B.2 + M406M.2 |
| 3 | Four M466C, three M466L, three M466D |
| 4 | Four M406K |

## Which one to use

| You want to | Use |
|---|---|
| Even out a voice or a mix, and stop its peaks | M466 |
| Only one job of the M466, with MAKEUP and a VU | M466C (compressor), M466L (limiter), M466D (de-esser) |
| Never pass a set true peak level | M466L with TRUE PEAK in. LIMIT THLD, SENS and MAKEUP then do nothing: DRIVE is the gain into it, CEILING is the top |
| Close a microphone in the pauses | M467 |
| Compress with switches, so that a setting is easy to repeat | M406B |
| Compress with the McCurdy controls | M406K |
| See what an M466 or M406B does | M466M or M406M, at its right |

Make a chain: pick the output of one module at the RECEIVER of the next. The sound then goes from left to right.

## The faces

The faces are the panels of the modules. Each part is where `MECHANICAL/<Mxxx>.model.json` of the module repo puts
it. The legends and caps come from the front-panel drawing and the photos. The columns are on each side of the centre
line of the module.

## Files

| File | Job |
|---|---|
| `web/index.ts` | The four buckets (`COMPRESSOR_FACES`) and `CompressorView` |
| `web/kit.ts` | `across`: moves the parts of a panel across |
| `web/M466.ts` | The M466 face |
| `web/M466M.ts` | The M466M meter face (`makeCompressorMeterFace`) |
| `web/M467.ts` | The M467 face |
| `web/M406B.ts` | The M406B face |
| `web/M406M.ts` | The M406M meter face (`meterBesideCompressor`) |
| `web/M466parts.ts` | The M466C, M466L and M466D faces |
| `web/M406K.ts` | The M406K face |
| `web/M406K-look.ts`, `web/M406K.css` | The drawings and styles of the M406K |
| `docs/example.rs` | The M466 in your own Rust program |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` checks |

The XTM's `src/modules/insert-rack.ts` draws and controls the faces. `src/modules/deep-panel.ts` draws the deep
settings. `web/M466parts.ts` gets `inRowHeight` from the shell (`src/modules/insert-kit.ts`). Other buckets get the M466,
M466M and M467 from the shell (`src/modules/insert-faces.ts`).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
