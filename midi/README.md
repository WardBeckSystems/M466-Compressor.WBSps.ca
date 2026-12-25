# MIDI 2.0 profile: Compressor.WBSps.ca

Draft, under the development manufacturer identifier 7D. Written by `tools/midi2_profiles.py`; do not edit by hand.

## Profile messages (universal System Exclusive sub-ID 2)

| Sub-ID | Message |
|---|---|
| `20` | Profile Inquiry |
| `21` | Reply to Profile Inquiry |
| `22` | Set Profile On |
| `23` | Set Profile Off |
| `24` | Profile Enabled Report |
| `25` | Profile Disabled Report |

## racks (bucket CONTROL, 19)

Profile `7D 00 00 13 01`. Resources: ResourceList, DeviceInfo, State.

| Parameter | Kind |
|---|---|
| `racks/m406b/de_ess` | number |
| `racks/m406b/de_ess_db` | number |
| `racks/m406b/insert` | bool |
| `racks/m406b/meter_vu` | bool |
| `racks/m406b/on` | bool |
| `racks/m406b/out_db` | number |
| `racks/m406b/out_drive` | number |
| `racks/m406b/pre_drive` | number |
| `racks/m406b/pre_gain_db` | number |
| `racks/m406b/ratio` | number |
| `racks/m406b/recovery` | number |
| `racks/m406b/recovery_s` | number |
| `racks/m406b/slope` | number |
| `racks/m406b/threshold` | number |
| `racks/m406b/threshold_dbm` | number |
| `racks/m406k/attack_ms` | number |
| `racks/m406k/comp_l` | number |
| `racks/m406k/insert` | bool |
| `racks/m406k/on` | bool |
| `racks/m406k/out_db` | number |
| `racks/m406k/out_drive` | number |
| `racks/m406k/output_db` | number |
| `racks/m406k/pre_drive` | number |
| `racks/m406k/pre_gain_db` | number |
| `racks/m406k/release_ms` | number |
| `racks/m406k/sens_db` | number |
| `racks/m406k/threshold_dbfs` | number |
| `racks/m466/comp` | bool |
| `racks/m466/comp_att_ms` | number |
| `racks/m466/comp_rls_s` | number |
| `racks/m466/comp_thld_db` | number |
| `racks/m466/de_ess` | bool |
| `racks/m466/ds_hz` | number |
| `racks/m466/insert` | bool |
| `racks/m466/knee_db` | number |
| `racks/m466/lim` | bool |
| `racks/m466/lim_rls_s` | number |
| `racks/m466/lim_thld_db` | number |
| `racks/m466/meter_vu` | bool |
| `racks/m466/on` | bool |
| `racks/m466/out_db` | number |
| `racks/m466/out_drive` | number |
| `racks/m466/pre_drive` | number |
| `racks/m466/pre_gain_db` | number |
| `racks/m466/sens_db` | number |
| `racks/m466/slope` | number |
| `racks/m466c/comp_att_ms` | number |
| `racks/m466c/comp_rls_s` | number |
| `racks/m466c/comp_thld_db` | number |
| `racks/m466c/insert` | bool |
| `racks/m466c/knee_db` | number |
| `racks/m466c/makeup_db` | number |
| `racks/m466c/meter_vu` | bool |
| `racks/m466c/on` | bool |
| `racks/m466c/out_db` | number |
| `racks/m466c/out_drive` | number |
| `racks/m466c/pre_drive` | number |
| `racks/m466c/pre_gain_db` | number |
| `racks/m466c/sens_db` | number |
| `racks/m466c/slope` | number |
| `racks/m466d/comp_rls_s` | number |
| `racks/m466d/comp_thld_db` | number |
| `racks/m466d/ds_hz` | number |
| `racks/m466d/insert` | bool |
| `racks/m466d/makeup_db` | number |
| `racks/m466d/on` | bool |
| `racks/m466d/out_db` | number |
| `racks/m466d/out_drive` | number |
| `racks/m466d/pre_drive` | number |
| `racks/m466d/pre_gain_db` | number |
| `racks/m466d/sens_db` | number |
| `racks/m466d/slope` | number |
| `racks/m466l/ceiling_dbtp` | number |
| `racks/m466l/drive_db` | number |
| `racks/m466l/insert` | bool |
| `racks/m466l/lim_rls_s` | number |
| `racks/m466l/lim_thld_db` | number |
| `racks/m466l/link` | bool |
| `racks/m466l/lookahead_ms` | number |
| `racks/m466l/makeup_db` | number |
| `racks/m466l/on` | bool |
| `racks/m466l/out_db` | number |
| `racks/m466l/out_drive` | number |
| `racks/m466l/pre_drive` | number |
| `racks/m466l/pre_gain_db` | number |
| `racks/m466l/release_ms` | number |
| `racks/m466l/sens_db` | number |
| `racks/m466l/tp` | bool |
| `racks/m466r/insert` | bool |
| `racks/m466r/on` | bool |
| `racks/m466r/out_db` | number |
| `racks/m466r/out_drive` | number |
| `racks/m466r/pre_drive` | number |
| `racks/m466r/pre_gain_db` | number |
| `racks/m466r/release_s` | number |
| `racks/m466r/thld_db` | number |
| `racks/m466r/window_s` | number |
| `racks/m466s/adapt` | bool |
| `racks/m466s/hum` | bool |
| `racks/m466s/hum60` | bool |
| `racks/m466s/insert` | bool |
| `racks/m466s/learn` | bool |
| `racks/m466s/nr` | bool |
| `racks/m466s/on` | bool |
| `racks/m466s/out_db` | number |
| `racks/m466s/out_drive` | number |
| `racks/m466s/pre_drive` | number |
| `racks/m466s/pre_gain_db` | number |
| `racks/m466s/reduction_db` | number |
| `racks/m466s/rls_ms` | number |
| `racks/m466s/smooth` | number |
| `racks/m466s/thld_db` | number |
| `racks/m467/attack_ms` | number |
| `racks/m467/atten_db` | number |
| `racks/m467/comp_tie` | number |
| `racks/m467/fast` | bool |
| `racks/m467/gate` | bool |
| `racks/m467/hold_ms` | number |
| `racks/m467/on` | bool |
| `racks/m467/out_db` | number |
| `racks/m467/out_drive` | number |
| `racks/m467/pre_drive` | number |
| `racks/m467/pre_gain_db` | number |
| `racks/m467/rls_s` | number |
| `racks/m467/thld_db` | number |
| `racks/m467e/attack_ms` | number |
| `racks/m467e/insert` | bool |
| `racks/m467e/link` | bool |
| `racks/m467e/on` | bool |
| `racks/m467e/out_db` | number |
| `racks/m467e/out_drive` | number |
| `racks/m467e/pre_drive` | number |
| `racks/m467e/pre_gain_db` | number |
| `racks/m467e/range_db` | number |
| `racks/m467e/ratio` | number |
| `racks/m467e/release_ms` | number |
| `racks/m467e/thld_db` | number |

A further copy of a rack module is `racks/<module>-<number>/...`, with the same parameters.
