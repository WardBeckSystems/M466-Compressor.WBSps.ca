// Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
// Cargo: wbs-m466 = { git = "https://github.com/WardBeckSystems/MODULES.DYNAMICS.M466-Limiter-Compressor-Module", default-features = false }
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
