window.LAB_DATA = {
  "hero_kpis": [
    "<strong>Winner:</strong> IndexTTS-2 (Zero 电音 · +0.120 CAM++ Sim)",
    "<strong>Runner-Up:</strong> VoxCPM2 (Zero 电音 · 1.93 GiB RAM)",
    "<strong>8 GiB RAM Pod Proof:</strong> 2,498 MiB (30.5%) · 0 OOM",
    "<strong>Turn-0 Opening TTFA:</strong> ~10–12s (4.7–5.8s TTS)",
    "<strong>Native Stack:</strong> transformers==4.57.3 (Zero Conflict)"
  ],
  "verdicts": [
    {
      "title": "Root Cause Confirmed (Qwen3-TTS-12Hz)",
      "badge": "ARCHITECTURAL",
      "cls": "warn",
      "bcls": "bad",
      "body": "Tested 7 Qwen3 ablations (FP32 decoder, subtalker greedy/0.35/0.90, single-ref HPF, 0.8× x-vec) + 3 FFmpeg DSP chains. None eliminated the buzz: the metallic 电音 is intrinsic to Qwen3's 12.5 Hz discrete RVQ codec quantizing dense low-F0 (80–115 Hz) baritone harmonics."
    },
    {
      "title": "Seed-VC v2 Permanently Ruled Out",
      "badge": "CHOKING @ CFG 0.0–0.7",
      "cls": "warn",
      "bcls": "bad",
      "body": "Even at CFG=0.0 and 0.20, non-F0 Whisper-content Seed-VC produces pinched/choking throat timbre and explodes CER to 27.2%. Keep ENABLE_SEED_VC=0."
    },
    {
      "title": "v1.4 Winner: IndexTTS-2 (Hardened)",
      "badge": "BEST AUDIO + IDENTITY",
      "cls": "win",
      "bcls": "good",
      "body": "Conformer + Flow-Matching CFM + BigVGAN-v2 eliminates deep-voice 电音 completely while lifting 8-speaker CAM++ voice similarity from <strong>0.626 → 0.746</strong> (+0.120, Bill 0.855, Ege 0.880, Roman 0.658). Fits 8 GiB RAM (2,498 MiB, 41.6 GB VRAM, native transformers 4.57.3). Hardened with year pre-norm (一九七九年), num_beams=1, and check_pcm_quality() retry."
    },
    {
      "title": "v1.4 Runner-Up: VoxCPM2 (48 kHz)",
      "badge": "LIGHTEST FOOTPRINT",
      "cls": "",
      "bcls": "",
      "body": "Tokenizer-free 48 kHz latent diffusion also removes 电音 cleanly (0.30% bench CER, 99pi 2.40% CER, only 4.7 GB weights, 7.3s load, 1,929 MiB 6-model RAM). Best fallback if you prefer minimal Ceph footprint over IndexTTS-2's stronger timbre match (+0.07–0.09 higher CAM++)."
    }
  ],
  "speakers": [
    {
      "id": "roman",
      "name": "Roman Mars",
      "role": "Deep Radio Baritone",
      "ref_meta": "Original English podcast clip (24 kHz)",
      "ref_mp3": "assets/bench/ref_roman.mp3",
      "text": "那是1979年6月，华盛顿正值初夏，天气暖和舒服，但远没到热的地步。美国第39任总统吉米·卡特站在白宫西翼的屋顶上，身后32块太阳能板在阳光下闪闪发亮。",
      "clips": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Conformer + CFM + BigVGAN-v2)",
          "badge": "WINNER · ZERO 电音",
          "cls": "winner",
          "bcls": "good",
          "mp3": "assets/bench/idx2_roman.mp3",
          "metrics": [
            "CAM++ Sim 0.665 (other 0.343)",
            "CER 2.9%",
            "RTF 1.25"
          ],
          "note": "ZERO 电音! Lush, velvety deep NPR radio baritone closely matching Roman Mars (CAM++ 0.665 vs 0.564)."
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion)",
          "badge": "CLEAN · ZERO 电音",
          "cls": "runner",
          "bcls": "",
          "mp3": "assets/bench/vcpm2_roman.mp3",
          "metrics": [
            "CAM++ Sim 0.553 (other 0.346)",
            "CER 0.0%",
            "RTF 2.18"
          ],
          "note": "ZERO 电音! Smooth 48kHz continuous latent voice (0.0% CER), slightly softer timbre match than IndexTTS-2 (0.553)."
        },
        {
          "label": "v1.3 Baseline · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0)",
          "badge": "HAS 电音 (DEEP)",
          "cls": "fail",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_roman.mp3",
          "metrics": [
            "CAM++ Sim 0.510",
            "CER 0.0–1.5%",
            "12.5 Hz Discrete RVQ"
          ],
          "note": "Clear pronunciation, but obvious metallic 12Hz discrete-codec 电音 buzz on deep vowels (六月/华盛顿/舒服/卡特)."
        },
        {
          "label": "Track A · Qwen3-TTS FP32 Decoder + Temp 0.90",
          "badge": "STILL 电音",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_fp32_roman.mp3",
          "metrics": [
            "CAM++ Sim 0.591",
            "CER 0.0%",
            "FP32 Snake Vocoder"
          ],
          "note": "Proves bfloat16 decoder is NOT the cause—metallic buzz is intrinsic to the 12.5 Hz discrete RVQ codec."
        },
        {
          "label": "Track B1 · Qwen3-TTS + FFmpeg De-Harsh & Studio Room DSP",
          "badge": "PARTIAL (~15%)",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/dsp_roman.mp3",
          "metrics": [
            "2.8/4.8 kHz -3.5 dB",
            "Subtle Early Reflection"
          ],
          "note": "Softens upper glare slightly, but underlying 12Hz low-F0 vocoder buzz remains clearly audible."
        },
        {
          "label": "Track B2 · Qwen3-TTS → Seed-VC v2 (Low CFG 0.20)",
          "badge": "REJECTED · CHOKING",
          "cls": "fail",
          "bcls": "bad",
          "mp3": "assets/bench/seedvc_roman.mp3",
          "metrics": [
            "CAM++ Sim 0.691",
            "CER 34.8%",
            "f0=None DiT"
          ],
          "note": "Even at CFG 0.0–0.20, non-F0 Whisper-content Seed-VC sounds strangled/choking and degrades intelligibility."
        }
      ]
    },
    {
      "id": "bill",
      "name": "Bill McKibben",
      "role": "Deep Gravelly Baritone",
      "ref_meta": "Original English podcast clip (24 kHz)",
      "ref_mp3": "assets/bench/ref_bill.mp3",
      "text": "太阳能技术其实最早就是在美国搞出来的，第一块现代太阳能电池，1954年在新泽西的贝尔实验室诞生。到了70年代，美国人自己捣鼓太阳能算是开路先锋。",
      "clips": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Conformer + CFM + BigVGAN-v2)",
          "badge": "WINNER · ZERO 电音",
          "cls": "winner",
          "bcls": "good",
          "mp3": "assets/bench/idx2_bill.mp3",
          "metrics": [
            "CAM++ Sim 0.860 (other 0.392)",
            "CER 0.0%",
            "RTF 1.04"
          ],
          "note": "ZERO 电音! Uncanny warm gravelly documentary timbre match (CAM++ 0.860 vs 0.728, 0.0% CER)."
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion)",
          "badge": "CLEAN · ZERO 电音",
          "cls": "runner",
          "bcls": "",
          "mp3": "assets/bench/vcpm2_bill.mp3",
          "metrics": [
            "CAM++ Sim 0.726 (other 0.305)",
            "CER 0.0%",
            "RTF 1.08"
          ],
          "note": "ZERO 电音! Very clean natural baritone (0.0% CER, CAM++ 0.726)."
        },
        {
          "label": "v1.3 Baseline · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0)",
          "badge": "HAS 电音 (DEEP)",
          "cls": "fail",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_bill.mp3",
          "metrics": [
            "CAM++ Sim 0.686",
            "CER 0.0–1.5%",
            "12.5 Hz Discrete RVQ"
          ],
          "note": "Strong buzzy vocoder shimmer on gravelly low baritone vowels (技术/美国/电池/实验室)."
        },
        {
          "label": "Track A · Qwen3-TTS FP32 Decoder + Temp 0.90",
          "badge": "STILL 电音",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_fp32_bill.mp3",
          "metrics": [
            "CAM++ Sim 0.727",
            "CER 0.0%",
            "FP32 Snake Vocoder"
          ],
          "note": "Proves bfloat16 decoder is NOT the cause—metallic buzz is intrinsic to the 12.5 Hz discrete RVQ codec."
        },
        {
          "label": "Track B1 · Qwen3-TTS + FFmpeg De-Harsh & Studio Room DSP",
          "badge": "PARTIAL (~15%)",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/dsp_bill.mp3",
          "metrics": [
            "2.8/4.8 kHz -3.5 dB",
            "Subtle Early Reflection"
          ],
          "note": "Softens upper glare slightly, but underlying 12Hz low-F0 vocoder buzz remains clearly audible."
        }
      ]
    },
    {
      "id": "nick",
      "name": "Nick Fountain",
      "role": "Warm Podcast Baritone",
      "ref_meta": "Original English podcast clip (24 kHz)",
      "ref_mp3": "assets/bench/ref_nick.mp3",
      "text": "没错，不过在聊第一笔交易之前，咱先交代点背景。小巴菲特打小就是个特别能折腾的人，他出生在大萧条时期的奥马哈，从小就满脑子想着怎么赚钱。",
      "clips": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Conformer + CFM + BigVGAN-v2)",
          "badge": "WINNER · ZERO 电音",
          "cls": "winner",
          "bcls": "good",
          "mp3": "assets/bench/idx2_nick.mp3",
          "metrics": [
            "CAM++ Sim 0.688 (other 0.404)",
            "CER 0.0%",
            "RTF 1.06"
          ],
          "note": "ZERO 电音! Vibrant, expressive radio-host cadence with warm chest resonance (CAM++ 0.688–0.714, 0.0% CER)."
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion)",
          "badge": "CLEAN · ZERO 电音",
          "cls": "runner",
          "bcls": "",
          "mp3": "assets/bench/vcpm2_nick.mp3",
          "metrics": [
            "CAM++ Sim 0.659 (other 0.342)",
            "CER 0.0%",
            "RTF 1.08"
          ],
          "note": "ZERO 电音! Clean warm voice (0.0% CER, CAM++ 0.659)."
        },
        {
          "label": "v1.3 Baseline · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0)",
          "badge": "HAS 电音 (DEEP)",
          "cls": "fail",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_nick.mp3",
          "metrics": [
            "CAM++ Sim 0.551",
            "CER 0.0–1.5%",
            "12.5 Hz Discrete RVQ"
          ],
          "note": "Open voice, mild glassy metallic buzz on deeper drops (背景/折腾/奥马哈)."
        },
        {
          "label": "Track A · Qwen3-TTS FP32 Decoder + Temp 0.90",
          "badge": "STILL 电音",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_fp32_nick.mp3",
          "metrics": [
            "CAM++ Sim 0.618",
            "CER 0.0%",
            "FP32 Snake Vocoder"
          ],
          "note": "Proves bfloat16 decoder is NOT the cause—metallic buzz is intrinsic to the 12.5 Hz discrete RVQ codec."
        },
        {
          "label": "Track B1 · Qwen3-TTS + FFmpeg De-Harsh & Studio Room DSP",
          "badge": "PARTIAL (~15%)",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/dsp_nick.mp3",
          "metrics": [
            "2.8/4.8 kHz -3.5 dB",
            "Subtle Early Reflection"
          ],
          "note": "Softens upper glare slightly, but underlying 12Hz low-F0 vocoder buzz remains clearly audible."
        },
        {
          "label": "Track B2 · Qwen3-TTS → Seed-VC v2 (Low CFG 0.20)",
          "badge": "REJECTED · CHOKING",
          "cls": "fail",
          "bcls": "bad",
          "mp3": "assets/bench/seedvc_nick.mp3",
          "metrics": [
            "CAM++ Sim 0.740",
            "CER 19.7%",
            "f0=None DiT"
          ],
          "note": "Even at CFG 0.0–0.20, non-F0 Whisper-content Seed-VC sounds strangled/choking and degrades intelligibility."
        }
      ]
    },
    {
      "id": "daniel",
      "name": "Daniel Kokotajlo",
      "role": "Deep Calm Baritone",
      "ref_meta": "Original English podcast clip (24 kHz)",
      "ref_mp3": "assets/bench/ref_daniel.mp3",
      "text": "首先我想说，我并不觉得过两年我们大概率就全完蛋了。我更想说的是，除非我们能大幅拖慢这些AI公司的脚步，否则过个两三年我们很可能就会失去控制。",
      "clips": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Conformer + CFM + BigVGAN-v2)",
          "badge": "WINNER · ZERO 电音",
          "cls": "winner",
          "bcls": "good",
          "mp3": "assets/bench/idx2_daniel.mp3",
          "metrics": [
            "CAM++ Sim 0.768 (other 0.357)",
            "CER 0.0%",
            "RTF 1.03"
          ],
          "note": "ZERO 电音! Calm, deeply natural conversational flow & breaths (CAM++ 0.768, 0.0% CER)."
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion)",
          "badge": "CLEAN · ZERO 电音",
          "cls": "runner",
          "bcls": "",
          "mp3": "assets/bench/vcpm2_daniel.mp3",
          "metrics": [
            "CAM++ Sim 0.695 (other 0.267)",
            "CER 0.0%",
            "RTF 1.09"
          ],
          "note": "ZERO 电音! Natural calm speech (0.0% CER, CAM++ 0.695)."
        },
        {
          "label": "v1.3 Baseline · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0)",
          "badge": "HAS 电音 (DEEP)",
          "cls": "fail",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_daniel.mp3",
          "metrics": [
            "CAM++ Sim 0.664",
            "CER 0.0–1.5%",
            "12.5 Hz Discrete RVQ"
          ],
          "note": "Calm tone, faint robotic buzz on low chest resonance."
        },
        {
          "label": "Track A · Qwen3-TTS FP32 Decoder + Temp 0.90",
          "badge": "STILL 电音",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/qwen3_fp32_daniel.mp3",
          "metrics": [
            "CAM++ Sim 0.684",
            "CER 0.0%",
            "FP32 Snake Vocoder"
          ],
          "note": "Proves bfloat16 decoder is NOT the cause—metallic buzz is intrinsic to the 12.5 Hz discrete RVQ codec."
        },
        {
          "label": "Track B1 · Qwen3-TTS + FFmpeg De-Harsh & Studio Room DSP",
          "badge": "PARTIAL (~15%)",
          "cls": "",
          "bcls": "mid",
          "mp3": "assets/bench/dsp_daniel.mp3",
          "metrics": [
            "2.8/4.8 kHz -3.5 dB",
            "Subtle Early Reflection"
          ],
          "note": "Softens upper glare slightly, but underlying 12Hz low-F0 vocoder buzz remains clearly audible."
        }
      ]
    },
    {
      "id": "dwarkesh",
      "name": "Dwarkesh Patel",
      "role": "Mid-Pitch Control",
      "ref_meta": "Original English podcast clip (24 kHz)",
      "ref_mp3": "assets/bench/ref_dwarkesh.mp3",
      "text": "今天请到了两位嘉宾，埃格·埃尔迪尔和丹尼尔·科科塔伊洛。埃格是谷歌DeepMind的研究员，丹尼尔是AI未来项目的负责人。",
      "clips": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Conformer + CFM + BigVGAN-v2)",
          "badge": "WINNER · ZERO 电音",
          "cls": "winner",
          "bcls": "good",
          "mp3": "assets/bench/idx2_dwarkesh.mp3",
          "metrics": [
            "CAM++ Sim 0.729 (other 0.507)",
            "CER 1.8%",
            "RTF 1.14"
          ],
          "note": "ZERO 电音! Crisp, expressive mid-pitch match (CAM++ 0.729 vs 0.656)."
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion)",
          "badge": "CLEAN · ZERO 电音",
          "cls": "runner",
          "bcls": "",
          "mp3": "assets/bench/vcpm2_dwarkesh.mp3",
          "metrics": [
            "CAM++ Sim 0.598 (other 0.391)",
            "CER 0.0%",
            "RTF 1.12"
          ],
          "note": "ZERO 电音! Clean mid-pitch speech (0.0% CER, CAM++ 0.598)."
        },
        {
          "label": "v1.3 Baseline · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0)",
          "badge": "CONTROL",
          "cls": "",
          "bcls": "",
          "mp3": "assets/bench/qwen3_dwarkesh.mp3",
          "metrics": [
            "CAM++ Sim 0.656",
            "CER 0.0–1.5%",
            "12.5 Hz Discrete RVQ"
          ],
          "note": "Mid-pitch control: clean & open, much less affected than deep baritones."
        }
      ]
    },
    {
      "id": "jeff",
      "name": "Jeff Guo",
      "role": "Bright Mid-Pitch Control",
      "ref_meta": "Original English podcast clip (24 kHz)",
      "ref_mp3": "assets/bench/ref_jeff.mp3",
      "text": "他首先就是个做交易的人。从他的这些交易里，你不仅能搞明白他为什么能富得流油，还能看懂资本主义和资本市场到底是怎么运转的。",
      "clips": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Conformer + CFM + BigVGAN-v2)",
          "badge": "WINNER · ZERO 电音",
          "cls": "winner",
          "bcls": "good",
          "mp3": "assets/bench/idx2_jeff.mp3",
          "metrics": [
            "CAM++ Sim 0.629 (other 0.396)",
            "CER 0.0%",
            "RTF 1.03"
          ],
          "note": "ZERO 电音! Lively banter & big voice-identity jump (CAM++ 0.629 vs 0.472, 0.0% CER)."
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion)",
          "badge": "CLEAN · ZERO 电音",
          "cls": "runner",
          "bcls": "",
          "mp3": "assets/bench/vcpm2_jeff.mp3",
          "metrics": [
            "CAM++ Sim 0.558 (other 0.309)",
            "CER 1.8%",
            "RTF 1.13"
          ],
          "note": "ZERO 电音! Clean & relaxed speech (CAM++ 0.558)."
        },
        {
          "label": "v1.3 Baseline · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0)",
          "badge": "CONTROL",
          "cls": "",
          "bcls": "",
          "mp3": "assets/bench/qwen3_jeff.mp3",
          "metrics": [
            "CAM++ Sim 0.472",
            "CER 0.0–1.5%",
            "12.5 Hz Discrete RVQ"
          ],
          "note": "Bright mid-pitch control: clean & natural, lower CAM++ similarity (0.472)."
        }
      ]
    }
  ],
  "episodes": [
    {
      "id": "03_99pi_design",
      "title": "99% Invisible — White House Solar Panels",
      "sub": "Deepest baritone showcase · 21 turns · Roman Mars, Bill McKibben, Jimmy Carter",
      "en_meta": "Original English (208.0s)",
      "en_mp3": "../assets/real3_showcase/03_99pi_design/initial_en.wav",
      "variants": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Hardened + Year Fix + HTDemucs BGM)",
          "badge": "RECOMMENDED",
          "cls": "winner",
          "bcls": "good",
          "dry_mp3": "assets/episodes/idx2_03_99pi_design_dry.mp3",
          "music_mp3": "assets/episodes/idx2_03_99pi_design_music.mp3",
          "metrics": [
            "Dur 188.36s",
            "RTF 1.08",
            "Turn CER 2.28%",
            "CAM++ Roman 0.658 / Bill 0.855 / Jimmy 0.675"
          ],
          "note": "Zero 电音 on deep/magnetic speakers, huge voice-identity gain (+0.120 mean CAM++), clean year pronunciation (一九七九年), zero EOS looping.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Roman Mars (一九七九年) (0s)"
            },
            {
              "t": 55.69,
              "label": "T6 Jimmy Carter (56s)"
            },
            {
              "t": 76.74,
              "label": "T10 Bill McKibben (一九五四年) (77s)"
            },
            {
              "t": 163.24,
              "label": "T21 Roman Finale (163s)"
            }
          ]
        },
        {
          "label": "v1.4 Runner-Up · VoxCPM2 (48kHz Continuous Diffusion + HTDemucs BGM)",
          "badge": "RUNNER-UP · CLEAN",
          "cls": "runner",
          "bcls": "",
          "dry_mp3": "assets/episodes/vcpm2_03_99pi_design_dry.mp3",
          "music_mp3": "assets/episodes/vcpm2_03_99pi_design_music.mp3",
          "metrics": [
            "Dur 176.18s",
            "RTF 1.10",
            "Turn CER 2.40%",
            "CAM++ Roman 0.592 / Bill 0.782 / Jimmy 0.634"
          ],
          "note": "Also eliminates deep-voice 电音 completely with tiny RAM footprint (1.93 GiB), though voice identity & vintage Carter realism trail IndexTTS-2 slightly.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Roman Mars (一九七九年) (0s)"
            },
            {
              "t": 51.79,
              "label": "T6 Jimmy Carter (52s)"
            },
            {
              "t": 75.19,
              "label": "T10 Bill McKibben (一九五四年) (75s)"
            },
            {
              "t": 149.33,
              "label": "T21 Roman Finale (149s)"
            }
          ]
        },
        {
          "label": "v1.3 Current · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0 + HTDemucs BGM)",
          "badge": "CURRENT BASELINE",
          "cls": "",
          "bcls": "mid",
          "dry_mp3": "../assets/real3_showcase/03_99pi_design/translated_zh_dry.mp3",
          "music_mp3": "../assets/real3_showcase/03_99pi_design/translated_zh.mp3",
          "metrics": [
            "Dur 184.77s",
            "Turn CER 1.08%",
            "CAM++ Roman 0.564 / Bill 0.728 / Jimmy 0.563"
          ],
          "note": "Clean intelligibility, but audible metallic 12Hz vocoder 电音 on Roman Mars, Bill McKibben, and Nick Fountain.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Roman Mars (一九七九年) (0s)"
            },
            {
              "t": 56.03,
              "label": "T6 Jimmy Carter (56s)"
            },
            {
              "t": 78.77,
              "label": "T10 Bill McKibben (一九五四年) (79s)"
            },
            {
              "t": 158.87,
              "label": "T21 Roman Finale (159s)"
            }
          ]
        }
      ]
    },
    {
      "id": "02_planet_money",
      "title": "NPR Planet Money — Buffett's Best Trades",
      "sub": "Co-host banter + funky guitar BGM · 8 turns · Jeff Guo & Nick Fountain",
      "en_meta": "Original English (164.8s)",
      "en_mp3": "../assets/real3_showcase/02_planet_money/initial_en.wav",
      "variants": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Hardened + Year Fix + HTDemucs BGM)",
          "badge": "RECOMMENDED",
          "cls": "winner",
          "bcls": "good",
          "dry_mp3": "assets/episodes/idx2_02_planet_money_dry.mp3",
          "music_mp3": "assets/episodes/idx2_02_planet_money_music.mp3",
          "metrics": [
            "Dur 155.65s",
            "RTF 0.99",
            "Turn CER 1.29%",
            "CAM++ Jeff 0.665 / Nick 0.733"
          ],
          "note": "Zero 电音 on deep/magnetic speakers, huge voice-identity gain (+0.120 mean CAM++), clean year pronunciation (一九七九年), zero EOS looping.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Intro + Music (0s)"
            },
            {
              "t": 53.5,
              "label": "T4 Nick Fountain (54s)"
            },
            {
              "t": 85.21,
              "label": "T6 Nick Baritone (85s)"
            },
            {
              "t": 124.71,
              "label": "T8 Finale (125s)"
            }
          ]
        },
        {
          "label": "v1.3 Current · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0 + HTDemucs BGM)",
          "badge": "CURRENT BASELINE",
          "cls": "",
          "bcls": "mid",
          "dry_mp3": "../assets/real3_showcase/02_planet_money/translated_zh_dry.mp3",
          "music_mp3": "../assets/real3_showcase/02_planet_money/translated_zh.mp3",
          "metrics": [
            "Dur 158.11s",
            "Turn CER 0.77%",
            "CAM++ Jeff 0.472 / Nick 0.601"
          ],
          "note": "Clean intelligibility, but audible metallic 12Hz vocoder 电音 on Roman Mars, Bill McKibben, and Nick Fountain.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Intro + Music (0s)"
            },
            {
              "t": 54.56,
              "label": "T4 Nick Fountain (55s)"
            },
            {
              "t": 87.6,
              "label": "T6 Nick Baritone (88s)"
            },
            {
              "t": 127.49,
              "label": "T8 Finale (127s)"
            }
          ]
        }
      ]
    },
    {
      "id": "01_dwarkesh_ai",
      "title": "Dwarkesh Podcast — AI Superintelligence Debate",
      "sub": "Long turns + English AI terms · 4 turns · Dwarkesh, Ege, Daniel",
      "en_meta": "Original English (188.0s)",
      "en_mp3": "../assets/real3_showcase/01_dwarkesh_ai/initial_en.wav",
      "variants": [
        {
          "label": "v1.4 Winner · IndexTTS-2 (Hardened + Year Fix + HTDemucs BGM)",
          "badge": "RECOMMENDED",
          "cls": "winner",
          "bcls": "good",
          "dry_mp3": "assets/episodes/idx2_01_dwarkesh_ai_dry.mp3",
          "music_mp3": null,
          "metrics": [
            "Dur 173.65s",
            "RTF 0.99",
            "Turn CER 2.41%",
            "CAM++ Dwarkesh 0.711 / Ege 0.880 / Daniel 0.782"
          ],
          "note": "Zero 电音 on deep/magnetic speakers, huge voice-identity gain (+0.120 mean CAM++), clean year pronunciation (一九七九年), zero EOS looping.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Dwarkesh (0s)"
            },
            {
              "t": 39.75,
              "label": "T2 Ege Erdil (40s)"
            },
            {
              "t": 98.54,
              "label": "T4 Daniel Kokotajlo (99s)"
            }
          ]
        },
        {
          "label": "v1.3 Current · Qwen3-TTS-12Hz (ENABLE_SEED_VC=0 + HTDemucs BGM)",
          "badge": "CURRENT BASELINE",
          "cls": "",
          "bcls": "mid",
          "dry_mp3": "../assets/real3_showcase/01_dwarkesh_ai/translated_zh.mp3",
          "music_mp3": null,
          "metrics": [
            "Dur 167.55s",
            "Turn CER 1.49%",
            "CAM++ Dwarkesh 0.656 / Ege 0.709 / Daniel 0.712"
          ],
          "note": "Clean intelligibility, but audible metallic 12Hz vocoder 电音 on Roman Mars, Bill McKibben, and Nick Fountain.",
          "jumps": [
            {
              "t": 0.0,
              "label": "T1 Dwarkesh (0s)"
            },
            {
              "t": 42.15,
              "label": "T2 Ege Erdil (42s)"
            },
            {
              "t": 104.33,
              "label": "T4 Daniel Kokotajlo (104s)"
            }
          ]
        }
      ]
    }
  ],
  "coresidency": [
    {
      "title": "Stack A: Full 6-Model Production Pod + IndexTTS-2 (Recommended)",
      "badge": "PASS · 2,498 MiB (30.5% of 8 GiB) · 0 OOM",
      "cls": "win",
      "bcls": "good",
      "stages": [
        {
          "stage": "boot",
          "dt_s": 0.1,
          "ram_mb": 322.1,
          "anon_mb": 309.0,
          "file_mb": 0.1,
          "oom": 0,
          "vram_gb": 0.0,
          "vram_peak_gb": 0.0
        },
        {
          "stage": "whisper_en",
          "dt_s": 1.76,
          "ram_mb": 382.4,
          "anon_mb": 356.6,
          "file_mb": 8.5,
          "oom": 0,
          "vram_gb": 0.0,
          "vram_peak_gb": 0.0
        },
        {
          "stage": "campplus",
          "dt_s": 0.48,
          "ram_mb": 445.8,
          "anon_mb": 393.9,
          "file_mb": 35.5,
          "oom": 0,
          "vram_gb": 0.0,
          "vram_peak_gb": 0.0
        },
        {
          "stage": "hy_mt2_7b",
          "dt_s": 19.41,
          "ram_mb": 551.4,
          "anon_mb": 523.6,
          "file_mb": 8.1,
          "oom": 0,
          "vram_gb": 15.01,
          "vram_peak_gb": 16.06
        },
        {
          "stage": "z_image",
          "dt_s": 38.41,
          "ram_mb": 649.0,
          "anon_mb": 610.4,
          "file_mb": 16.9,
          "oom": 0,
          "vram_gb": 35.64,
          "vram_peak_gb": 35.8
        },
        {
          "stage": "htdemucs",
          "dt_s": 2.3,
          "ram_mb": 1287.1,
          "anon_mb": 1242.9,
          "file_mb": 20.2,
          "oom": 0,
          "vram_gb": 35.83,
          "vram_peak_gb": 36.22
        },
        {
          "stage": "indextts2",
          "dt_s": 56.18,
          "ram_mb": 1625.9,
          "anon_mb": 1532.1,
          "file_mb": 62.8,
          "oom": 0,
          "vram_gb": 41.24,
          "vram_peak_gb": 41.47
        },
        {
          "stage": "infer_idx2",
          "dt_s": 9.31,
          "ram_mb": 2275.5,
          "anon_mb": 2179.7,
          "file_mb": 63.8,
          "oom": 0,
          "vram_gb": 41.59,
          "vram_peak_gb": 41.73
        },
        {
          "stage": "infer_mt",
          "dt_s": 0.93,
          "ram_mb": 2497.7,
          "anon_mb": 2401.9,
          "file_mb": 63.8,
          "oom": 0,
          "vram_gb": 41.59,
          "vram_peak_gb": 41.73
        }
      ]
    },
    {
      "title": "Stack B: Full 6-Model Production Pod + VoxCPM2 (Runner-Up)",
      "badge": "PASS · 1,929 MiB (23.5% of 8 GiB) · 0 OOM",
      "cls": "",
      "bcls": "",
      "stages": [
        {
          "stage": "boot",
          "dt_s": 0.1,
          "ram_mb": 322.3,
          "anon_mb": 308.9,
          "file_mb": 0.3,
          "oom": 0,
          "vram_gb": 0.0,
          "vram_peak_gb": 0.0
        },
        {
          "stage": "whisper_en",
          "dt_s": 1.94,
          "ram_mb": 381.8,
          "anon_mb": 356.5,
          "file_mb": 8.7,
          "oom": 0,
          "vram_gb": 0.0,
          "vram_peak_gb": 0.0
        },
        {
          "stage": "campplus",
          "dt_s": 0.52,
          "ram_mb": 446.9,
          "anon_mb": 394.8,
          "file_mb": 35.7,
          "oom": 0,
          "vram_gb": 0.0,
          "vram_peak_gb": 0.0
        },
        {
          "stage": "hy_mt2_7b",
          "dt_s": 22.71,
          "ram_mb": 577.8,
          "anon_mb": 523.7,
          "file_mb": 34.6,
          "oom": 0,
          "vram_gb": 15.01,
          "vram_peak_gb": 16.06
        },
        {
          "stage": "z_image",
          "dt_s": 55.46,
          "ram_mb": 666.9,
          "anon_mb": 610.2,
          "file_mb": 35.1,
          "oom": 0,
          "vram_gb": 35.64,
          "vram_peak_gb": 35.8
        },
        {
          "stage": "htdemucs",
          "dt_s": 2.71,
          "ram_mb": 1291.5,
          "anon_mb": 1229.4,
          "file_mb": 38.4,
          "oom": 0,
          "vram_gb": 35.83,
          "vram_peak_gb": 36.22
        },
        {
          "stage": "voxcpm2",
          "dt_s": 7.34,
          "ram_mb": 1376.3,
          "anon_mb": 1312.6,
          "file_mb": 38.4,
          "oom": 0,
          "vram_gb": 41.33,
          "vram_peak_gb": 45.91
        },
        {
          "stage": "infer_voxcpm2",
          "dt_s": 9.76,
          "ram_mb": 1825.2,
          "anon_mb": 1756.6,
          "file_mb": 41.5,
          "oom": 0,
          "vram_gb": 41.52,
          "vram_peak_gb": 45.91
        },
        {
          "stage": "infer_mt",
          "dt_s": 0.72,
          "ram_mb": 1929.2,
          "anon_mb": 1860.4,
          "file_mb": 41.5,
          "oom": 0,
          "vram_gb": 41.52,
          "vram_peak_gb": 45.91
        }
      ]
    }
  ],
  "track_table": [
    {
      "name": "v1.3 Qwen3-TTS-12Hz (Current)",
      "dianyin": "Noticeable on deep baritones",
      "sim": "0.626 (8-spk full)",
      "cer": "1.1–1.5%",
      "fit": "2.9 GiB / 41 GB VRAM",
      "verdict": "Baseline",
      "bcls": "mid"
    },
    {
      "name": "Track A: Qwen3 FP32 / Subtalker / HPF / Scale",
      "dianyin": "Unchanged (greedy worse)",
      "sim": "0.48–0.73",
      "cer": "0.0%",
      "fit": "Same",
      "verdict": "No Fix",
      "bcls": "bad"
    },
    {
      "name": "Track B1: Qwen3 + FFmpeg DSP / Room",
      "dianyin": "Only ~15% softer glare",
      "sim": "Same",
      "cer": "Same",
      "fit": "CPU only",
      "verdict": "Insufficient",
      "bcls": "mid"
    },
    {
      "name": "Track B2: Qwen3 → Seed-VC v2 (CFG 0.0–0.7)",
      "dianyin": "Choking / strangled throat",
      "sim": "0.65–0.78",
      "cer": "27.2% @ CFG 0.2",
      "fit": "3.1 GiB",
      "verdict": "Reject",
      "bcls": "bad"
    },
    {
      "name": "Track C1: IndexTTS-2 (Hardened, v1.4 Winner)",
      "dianyin": "ZERO 电音 · Lush studio voice",
      "sim": "0.746 (8-spk full, +0.120)",
      "cer": "0.79% bench / 1.3–2.4% full",
      "fit": "2.50 GiB / 41.6 GB VRAM / ~10-12s TTFA",
      "verdict": "RECOMMENDED",
      "bcls": "good"
    },
    {
      "name": "Track C2: VoxCPM2 (48 kHz Diffusion)",
      "dianyin": "ZERO 电音 · Very clean",
      "sim": "0.669 (99pi full)",
      "cer": "0.30% bench / 2.40% full",
      "fit": "1.93 GiB / 41.5 GB VRAM / 7.3s load",
      "verdict": "Strong Runner-Up",
      "bcls": ""
    }
  ],
  "morning_rec": "Listen to <strong>Roman Mars</strong>, <strong>Bill McKibben</strong>, and <strong>99% Invisible (With Music)</strong> above. If you agree <strong>IndexTTS-2</strong> is the clear winner (zero 电音 + uncanny baritone identity), reply to green-light <code>v1.4</code>: we will integrate hardened <code>tts_indextts2.py</code> (with the 10-line <code>transformers 4.57.3</code> shim, pre-cached wetext FSTs, Chinese year pre-normalizer, <code>num_beams=1</code>, and <code>check_pcm_quality()</code> retry), stage <code>IndexTeam__IndexTTS-2</code> (11 GB) on Ceph, combine with any findings from today's Darvin <code>v1.3</code> evaluation log, and build/verify <code>:v1.4</code> under <code>--memory=8g</code>."
};
