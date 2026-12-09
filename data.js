window.DEMO_EPISODES = [
  {
    "id": "00_v12b_polish",
    "badge": "NEW v1.2c · Natural Breathing + Anti-翻译腔 + 35mm Cover",
    "domain": "太空探索 · v1.2c Natural Pacing A/B",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/telling-time-on-other-worlds/",
    "metrics": {
      "ttfa": "10–14s target (all-local Qwen3-TTS, 8 GiB RAM verified)",
      "turns": "5 turns (2 speakers · Dane Turner + Kevin Coggins)",
      "mode": "Intact Sentences (0 mid-clause splits) + Natural 0.3–0.75s Breaths + 35mm Film Cover",
      "notes": "Restores natural sentence/turn breathing (300/340/500ms) while keeping 0 mid-sentence halts and 0 >0.85s stalls"
    },
    "wav_note": "Initial 5 turns (0:00–1:58, 24 kHz mono WAV)",
    "full_mp3": null,
    "en_title": "Telling Time on Other Worlds (v1.2c Natural Pacing)",
    "zh_title": "v1.2c：在月球和火星上，我们怎么计时？",
    "speakers": [
      "Dane Turner",
      "Kevin Coggins"
    ],
    "cover": "assets/00_tts_bakeoff/v12b_cover_photo.png",
    "en_wav": "assets/00_tts_bakeoff/initial_en_5turns.wav",
    "zh_wav": "assets/00_tts_bakeoff/v12c_natural_pacing.mp3",
    "zh_mp3": "assets/00_tts_bakeoff/v12c_natural_pacing.mp3",
    "en_wav_dur": 118.0,
    "zh_wav_dur": 107.1,
    "zh_mp3_dur": 107.1,
    "ref_clips": [
      {
        "speaker": "Dane Turner (Host)",
        "meta": "Clean dry studio ref (20.0–28.5s + 2 clips)",
        "wav": "assets/00_tts_bakeoff/ref_dane_turner.wav"
      },
      {
        "speaker": "Kevin Coggins (Guest)",
        "meta": "Clean dry studio ref (106.3–114.4s + 2 clips)",
        "wav": "assets/00_tts_bakeoff/ref_kevin_coggins.wav"
      }
    ],
    "variants": [
      {
        "name": "v1.2c NEW: Natural Breathing Pacing + Intact Sentences (0 mid-splits)",
        "badge": "v1.2c Natural Breaths (0.20% CER)",
        "badge_cls": "teal",
        "style": "highlight",
        "audio": "assets/00_tts_bakeoff/v12c_natural_pacing.mp3",
        "stats": "CER 0.20% · Natural pauses (0.3–0.75s): 42 · Stalls >0.85s: 0 · MaxPause 0.72s · 107s"
      },
      {
        "name": "v1.2b Multi-Ref (Over-compressed: no pauses / stressful)",
        "badge": "v1.2b Too Fast",
        "badge_cls": "warn",
        "style": "",
        "audio": "assets/00_tts_bakeoff/v12b_warm_multi.mp3",
        "stats": "CER 0.40% · Sim 0.61 · MaxPause 0.42s (≥450ms: 0) · RTF 0.98 · 96s"
      },
      {
        "name": "Previous v1.2 (46/60): Cold 0.55 Temp + Mid-Sentence Split at [0:48]",
        "badge": "Round 2 Best (46/60)",
        "badge_cls": "",
        "style": "",
        "audio": "assets/00_tts_bakeoff/v12_qwen3_multiref.mp3",
        "stats": "Had 1.18s stall + mid-sentence split + cold subtalker 0.55"
      },
      {
        "name": "Round 1 Sample E (42–52/60): Original Fixed Qwen3-TTS",
        "badge": "Round 1 Winner",
        "badge_cls": "",
        "style": "",
        "audio": "assets/00_tts_bakeoff/qwen3_xvec_fixed.mp3",
        "stats": "CER 1.19% · Sim 0.59 · SNR 47 dB · RTF 1.00 · 112s"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Dane Turner",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center. Episode 419: Telling Time on Other Worlds. I’m Dane Turner, and I’ll be your host today. On this podcast, we bring in the experts, scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Days, hours, minutes. Time is so ubiquitous to our everyday lives that we often just think of it as numbers on a clock face. We forget that these numbers are tied to the motion of our planet. But what do we do when we aren’t on Earth? How do we tell time in a place where maybe morning, afternoon, and evening don’t necessarily align with our typical Earthly 24 hour day, or even seconds themselves may tick faster on the Moon? On this episode, we have Kevin Coggins, Deputy Associate Administrator for NASA’s Space Communication and Navigation or SCaN program, to help us understand how NASA plans to keep time on other planetary bodies, and why accurate time keeping is so important to space flight. Let’s get started.",
        "zh": "休斯敦航天播客。欢迎收听NASA约翰逊航天中心的官方播客。第419期：在其他星球上怎么计时。我是戴恩·特纳，今天由我来主持。这档播客会请来专家、科学家、工程师和宇航员，带大家了解载人航天以及更广阔的太空世界里正在发生的事。一天、一小时、一分钟，时间在我们生活里到处都是，大家早就习以为常，觉得它不过是表盘上的几个数字。可我们常常忘了，这些数字其实一直跟着地球的运动在走。那要是人不在地球上呢？如果到了一个地方，那里的早晨、下午、晚上不一定能对上我们习惯的24小时，甚至秒本身在月球上都会走得快一点，我们又该怎么计时？今天这期节目，我们请到了凯文·科金斯，他是NASA太空通信与导航项目，也就是SCaN的副助理局长，来帮我们弄清楚NASA打算怎么在其他星球上计时，以及为什么精准计时对太空飞行这么重要。咱们开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Dane Turner",
        "en": "Hi, Kevin. Thank you so much for coming on Houston We Have a Podcast today.",
        "zh": "凯文你好，特别感谢你今天能来上休斯敦航天播客。"
      },
      {
        "idx": 3,
        "speaker": "Kevin Coggins",
        "en": "Hey, thanks for having me.",
        "zh": "嗨，谢谢你们请我来。"
      },
      {
        "idx": 4,
        "speaker": "Dane Turner",
        "en": "Can you tell us a little bit about your background and how you got started at NASA?",
        "zh": "能不能先给我们简单介绍一下你的背景，还有你是怎么来到NASA工作的？"
      },
      {
        "idx": 5,
        "speaker": "Kevin Coggins",
        "en": "Yeah. So let’s see it’s a strange background. It’s a strange loop that got me to NASA. Joined the Marine Corps at 17. I’m an electrical engineer. Worked in the defense and aerospace industry for many years. Found myself doing position navigation and timing for the Department of War, and then, lo and behold, I found myself doing Space Communications and Navigation at NASA.",
        "zh": "是啊，怎么说呢，我的背景挺特别的，绕了个挺奇怪的弯才来到NASA。我17岁就加入了海军陆战队，本身是电气工程师出身，在国防和航空航天行业干了很多年。后来发现自己一直在给国防部做定位、导航和授时相关的工作，再然后，嘿，一转眼我就到了NASA，做起了太空通信与导航。"
      }
    ]
  },
  {
    "id": "00_v12_candidate",
    "badge": "NEW v1.2 Candidate · Multi-Ref + New Cover",
    "domain": "太空探索 · v1.2 A/B Polish",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/telling-time-on-other-worlds/",
    "metrics": {
      "ttfa": "10–14s target (all-local Qwen3-TTS)",
      "turns": "5 turns (2 speakers · Dane Turner + Kevin Coggins)",
      "mode": "3-Clip x-vec Centroid + 105/360ms Flow + DeepSeek-V4-Pro + NotoBold Editorial Cover",
      "notes": "Addresses human feedback: 休斯敦航天播客 / 计时 / tone fix / multi-clip identity / NotoBold cover"
    },
    "wav_note": "Initial 5 turns (0:00–1:58, 24 kHz mono WAV)",
    "full_mp3": null,
    "en_title": "Telling Time on Other Worlds (v1.2 Upgrade A/B)",
    "zh_title": "v1.2 升级版：在其他世界计时",
    "speakers": [
      "Dane Turner",
      "Kevin Coggins"
    ],
    "cover": "assets/00_tts_bakeoff/v12_cover.png",
    "en_wav": "assets/00_tts_bakeoff/initial_en_5turns.wav",
    "zh_wav": "assets/00_tts_bakeoff/v12_qwen3_multiref.mp3",
    "zh_mp3": "assets/00_tts_bakeoff/v12_qwen3_multiref.mp3",
    "en_wav_dur": 118.0,
    "zh_wav_dur": 113.41,
    "zh_mp3_dur": 113.41,
    "ref_clips": [
      {
        "speaker": "Dane Turner (Host)",
        "meta": "3-clip centroid (20.9–26.4s + 2 clean clips)",
        "wav": "assets/00_tts_bakeoff/ref_dane_turner.wav"
      },
      {
        "speaker": "Kevin Coggins (Guest)",
        "meta": "3-clip centroid (106.3–114.4s + 2 clean clips)",
        "wav": "assets/00_tts_bakeoff/ref_kevin_coggins.wav"
      }
    ],
    "variants": [
      {
        "name": "v1.2 NEW: Qwen3-TTS Multi-Ref Centroid + Tighter Flow + Fixed Script",
        "badge": "v1.2 Candidate (3-Clip x-vec)",
        "badge_cls": "teal",
        "style": "highlight",
        "audio": "assets/00_tts_bakeoff/v12_qwen3_multiref.mp3",
        "stats": "CER 0.00% · Sim 0.62 · SNR 46 dB · T0 intra-cos 0.93–0.94 · RTF 0.99 · 113s"
      },
      {
        "name": "Round 1 Winner (52/60): Qwen3-TTS Fixed Single-Ref (Sample E)",
        "badge": "Previous Best (52/60)",
        "badge_cls": "",
        "style": "",
        "audio": "assets/00_tts_bakeoff/qwen3_xvec_fixed.mp3",
        "stats": "CER 1.19% · Sim 0.59 · SNR 47 dB · RTF 1.00 · 112s"
      },
      {
        "name": "Old v1.0 Baseline (0/60): Broken Music-Bumper Ref + HY-MT2-7B",
        "badge": "Original Demo 1",
        "badge_cls": "warn",
        "style": "warn",
        "audio": "assets/00_tts_bakeoff/old_v10_broken.mp3",
        "stats": "Before fixes (music bumper ref -> voice switches & noise)"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Dane Turner",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center. Episode 419: Telling Time on Other Worlds. I’m Dane Turner, and I’ll be your host today. On this podcast, we bring in the experts, scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Days, hours, minutes. Time is so ubiquitous to our everyday lives that we often just think of it as numbers on a clock face. We forget that these numbers are tied to the motion of our planet. But what do we do when we aren’t on Earth? How do we tell time in a place where maybe morning, afternoon, and evening don’t necessarily align with our typical Earthly 24 hour day, or even seconds themselves may tick faster on the Moon? On this episode, we have Kevin Coggins, Deputy Associate Administrator for NASA’s Space Communication and Navigation or SCaN program, to help us understand how NASA plans to keep time on other planetary bodies, and why accurate time keeping is so important to space flight. Let’s get started.",
        "zh": "休斯敦航天播客。欢迎收听美国国家航空航天局约翰逊航天中心官方播客。第419集：在其他世界计时。我是戴恩·特纳，今天由我来主持。在这个播客里，我们会请来专家、科学家、工程师和宇航员，带大家了解载人航天以及更广阔领域里的最新动态。日、小时、分钟，时间在我们的日常生活中无处不在，我们常常只把它当作表盘上的数字。我们忘了这些数字其实和地球自身的运动紧密相连。可一旦离开地球，我们该怎么办？在一个清晨、午后、傍晚未必对得上我们熟悉的地球24小时周期的地方，我们怎么计时？甚至在月球上，连秒本身都可能走得更快。今天这一集，我们请到了凯文·科金斯，他是美国国家航空航天局空间通信与导航项目，也就是SCaN项目的副助理局长，来帮我们弄明白NASA打算怎么在其他行星天体上计时，以及为什么精准计时对航天飞行如此重要。我们开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Dane Turner",
        "en": "Hi, Kevin. Thank you so much for coming on Houston We Have a Podcast today.",
        "zh": "凯文你好，非常感谢你今天能来休斯敦航天播客做客。"
      },
      {
        "idx": 3,
        "speaker": "Kevin Coggins",
        "en": "Hey, thanks for having me.",
        "zh": "谢谢邀请，很高兴来聊聊。"
      },
      {
        "idx": 4,
        "speaker": "Dane Turner",
        "en": "Can you tell us a little bit about your background and how you got started at NASA?",
        "zh": "能先给我们简单介绍一下你的背景，以及你是怎么来到NASA工作的吗？"
      },
      {
        "idx": 5,
        "speaker": "Kevin Coggins",
        "en": "Yeah. So let’s see it’s a strange background. It’s a strange loop that got me to NASA. Joined the Marine Corps at 17. I’m an electrical engineer. Worked in the defense and aerospace industry for many years. Found myself doing position navigation and timing for the Department of War, and then, lo and behold, I found myself doing Space Communications and Navigation at NASA.",
        "zh": "好的，我的背景其实挺特别的，绕了一个挺有意思的圈子才来到NASA。我17岁就加入了海军陆战队，本身是电气工程师出身，在国防和航空航天领域干了很多年。后来发现自己一直在为国防部做定位、导航和计时相关的工作，再然后，你瞧，我就到了NASA，开始负责空间通信与导航这块了。"
      }
    ]
  },
  {
    "id": "00_tts_bakeoff",
    "badge": "v1.2 TTS & Translation Bake-Off",
    "domain": "Astrophysics & Timekeeping · Engine Comparison",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/telling-time-on-other-worlds/",
    "metrics": {
      "ttfa": "5.5s load (VoxCPM2)",
      "turns": "5 turns (2 speakers · Dane Turner + Kevin Coggins)",
      "mode": "Clean Ref + DeepSeek-V4-Pro + Multi-TTS A/B",
      "notes": "Compare VoxCPM2, IndexTTS-2, Fixed Qwen3-TTS, and Old v1.0 side by side"
    },
    "wav_note": "Initial 5 turns (0:00–1:58, 24 kHz mono WAV)",
    "full_mp3": null,
    "en_title": "Telling Time on Other Worlds (TTS Engine Bake-Off)",
    "zh_title": "TTS 引擎对比：在其他星球上计时（v1.2 听感评测）",
    "speakers": [
      "Dane Turner",
      "Kevin Coggins"
    ],
    "cover": "assets/00_tts_bakeoff/cover.png",
    "en_wav": "assets/00_tts_bakeoff/initial_en_5turns.wav",
    "zh_wav": "assets/00_tts_bakeoff/voxcpm2_tuned_15step.mp3",
    "zh_mp3": "assets/00_tts_bakeoff/voxcpm2_tuned_15step.mp3",
    "en_wav_dur": 118.0,
    "zh_wav_dur": 99.23,
    "zh_mp3_dur": 99.23,
    "ref_clips": [
      {
        "speaker": "Dane Turner (Host)",
        "meta": "20.0–28.5s · 40.5 dB SNR dry studio",
        "wav": "assets/00_tts_bakeoff/ref_dane_turner.wav"
      },
      {
        "speaker": "Kevin Coggins (Guest)",
        "meta": "106.3–114.4s · 34.6 dB SNR dry studio",
        "wav": "assets/00_tts_bakeoff/ref_kevin_coggins.wav"
      }
    ],
    "variants": [
      {
        "name": "A. IndexTTS-2 (Bilibili Conformer + BigVGAN2 · DeepSeek-V4-Pro)",
        "badge": "Top Speaker Sim (0.71) · 0.99% CER",
        "badge_cls": "teal",
        "style": "highlight",
        "audio": "assets/00_tts_bakeoff/indextts2_clone.mp3",
        "stats": "CER 0.99% · Sim 0.71 · SNR 32 dB · RTF 0.98 · 112s"
      },
      {
        "name": "B. VoxCPM2 Ultimate (48 kHz, Ref + EN Text · DeepSeek-V4-Pro)",
        "badge": "48 kHz · 629 MiB RAM · High Sim",
        "badge_cls": "teal",
        "style": "highlight",
        "audio": "assets/00_tts_bakeoff/voxcpm2_ultimate.mp3",
        "stats": "CER 3.77% · Sim 0.67 · SNR 47 dB · RTF 0.89 · 103s"
      },
      {
        "name": "C. VoxCPM2 Tuned (48 kHz, 15-step Ref-Only · DeepSeek-V4-Pro)",
        "badge": "0.79% CER · Cleanest Mandarin",
        "badge_cls": "teal",
        "style": "highlight",
        "audio": "assets/00_tts_bakeoff/voxcpm2_tuned_15step.mp3",
        "stats": "CER 0.79% · Sim 0.49 · SNR 36 dB · T0 intra-cos 0.70–0.81 · RTF 1.23 · 99s"
      },
      {
        "name": "D. VoxCPM2 Fast (48 kHz, 10-step Ref-Only · DeepSeek-V4-Pro)",
        "badge": "Fastest 48 kHz · RTF 0.88",
        "badge_cls": "teal",
        "style": "",
        "audio": "assets/00_tts_bakeoff/voxcpm2_refclone.mp3",
        "stats": "CER 2.38% · Sim 0.59 · SNR 43 dB · RTF 0.88 · 99s"
      },
      {
        "name": "E. Qwen3-TTS-1.7B (Fixed Ref + Chunker + Smooth Pipe · x-vector)",
        "badge": "Fixed Qwen3 x-vec",
        "badge_cls": "",
        "style": "",
        "audio": "assets/00_tts_bakeoff/qwen3_xvec_fixed.mp3",
        "stats": "CER 1.19% · Sim 0.59 · SNR 47 dB · RTF 1.00 · 112s"
      },
      {
        "name": "F. Qwen3-TTS-1.7B (Fixed Ref + ICL English Prompt)",
        "badge": "High Sim · EN Tail Leak",
        "badge_cls": "warn",
        "style": "",
        "audio": "assets/00_tts_bakeoff/qwen3_icl_fixed.mp3",
        "stats": "CER 10.32% · Sim 0.69 · SNR 31 dB · RTF 0.96 · 104s"
      },
      {
        "name": "G. Old v1.0 Baseline (Broken Music-Bumper Ref + HY-MT2-7B)",
        "badge": "Before Fix (Turns 0-3)",
        "badge_cls": "warn",
        "style": "warn",
        "audio": "assets/00_tts_bakeoff/old_v10_broken.mp3",
        "stats": "Old timed ref sliced 73.8..79.6s music bumper -> voice switches & noise"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Dane Turner",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center. Episode 419: Telling Time on Other Worlds. I’m Dane Turner, and I’ll be your host today. On this podcast, we bring in the experts, scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Days, hours, minutes. Time is so ubiquitous to our everyday lives that we often just think of it as numbers on a clock face. We forget that these numbers are tied to the motion of our planet. But what do we do when we aren’t on Earth? How do we tell time in a place where maybe morning, afternoon, and evening don’t necessarily align with our typical Earthly 24 hour day, or even seconds themselves may tick faster on the Moon? On this episode, we have Kevin Coggins, Deputy Associate Administrator for NASA’s Space Communication and Navigation or SCaN program, to help us understand how NASA plans to keep time on other planetary bodies, and why accurate time keeping is so important to space flight. Let’s get started.",
        "zh": "休斯顿，我们有播客。欢迎收听美国宇航局约翰逊航天中心的官方播客。第419期：在其他世界报时。我是戴恩·特纳，今天由我来主持。在这个播客里，我们会请来专家、科学家、工程师和宇航员，带大家了解载人航天以及更多领域的最新动态。天、小时、分钟，时间在我们的日常生活中无处不在，以至于我们常常只把它当作表盘上的数字。我们忘了这些数字其实和地球自身的运动紧密相连。可如果我们不在地球上，又该怎么办呢？在一个早晨、下午和晚上未必能对应地球上24小时昼夜的地方，我们怎么报时？甚至在月球上，连秒本身都可能走得更快。本期节目我们请到了凯文·科金斯，他是美国宇航局空间通信与导航项目，也就是SCaN的副助理局长，来帮我们理解NASA打算如何在其他行星天体上计时，以及为什么精确计时对太空飞行如此重要。让我们开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Dane Turner",
        "en": "Hi, Kevin. Thank you so much for coming on Houston We Have a Podcast today.",
        "zh": "你好，凯文。非常感谢你今天能来参加“休斯顿，我们有播客”。"
      },
      {
        "idx": 3,
        "speaker": "Kevin Coggins",
        "en": "Hey, thanks for having me.",
        "zh": "嘿，谢谢你们邀请我来。"
      },
      {
        "idx": 4,
        "speaker": "Dane Turner",
        "en": "Can you tell us a little bit about your background and how you got started at NASA?",
        "zh": "能先给我们简单介绍一下你的背景，以及你是怎么进入美国宇航局工作的吗？"
      },
      {
        "idx": 5,
        "speaker": "Kevin Coggins",
        "en": "Yeah. So let’s see it’s a strange background. It’s a strange loop that got me to NASA. Joined the Marine Corps at 17. I’m an electrical engineer. Worked in the defense and aerospace industry for many years. Found myself doing position navigation and timing for the Department of War, and then, lo and behold, I found myself doing Space Communications and Navigation at NASA.",
        "zh": "好的。这么说吧，我的背景挺特别的，能来到美国宇航局，走的是一条挺奇妙的弯路。我17岁就加入了海军陆战队，本身是电气工程师出身，在国防和航空航天行业干了很多年。后来发现自己一直在为国防部做定位、导航和授时相关的工作，再然后，你瞧，我就到了美国宇航局，开始负责空间通信与导航这块儿了。"
      }
    ]
  },
  {
    "id": "01_physics_time",
    "badge": "Unseen Holdout · Timed",
    "domain": "Astrophysics & Timekeeping",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/telling-time-on-other-worlds/",
    "metrics": {
      "ttfa": "7.22s",
      "turns": "4 turns (2 speakers)",
      "mode": "Timed",
      "notes": "Streaming CBR 128k MP3 + native 1024x1024 Z-Image cover"
    },
    "wav_note": "Full translated episode (24 kHz mono WAV)",
    "full_mp3": null,
    "en_title": "Telling Time on Other Worlds",
    "zh_title": "其他星球上的时间读取方式",
    "speakers": [
      "Dane Turner",
      "Kevin Coggins"
    ],
    "cover": "assets/01_physics_time/cover.png",
    "en_wav": "assets/01_physics_time/initial_en.wav",
    "zh_wav": "assets/01_physics_time/zh_podcast.wav",
    "zh_mp3": "assets/01_physics_time/zh_podcast.mp3",
    "en_wav_dur": 105.0,
    "zh_wav_dur": 88.4,
    "zh_mp3_dur": 88.4,
    "turns": [
      {
        "idx": 1,
        "speaker": "Dane Turner",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center. Episode 419: Telling Time on Other Worlds. I’m Dane Turner, and I’ll be your host today. On this podcast, we bring in the experts, scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Days, hours, minutes. Time is so ubiquitous to our everyday lives that we often just think of it as numbers on a clock face. We forget that these numbers are tied to the motion of our planet. But what do we do when we aren’t on Earth? How do we tell time in a place where maybe morning, afternoon, and evening don’t necessarily align with our typical Earthly 24 hour day, or even seconds themselves may tick faster on the Moon? On this episode, we have Kevin Coggins, Deputy Associate Administrator for NASA’s Space Communication and Navigation or SCaN program, to help us understand how NASA plans to keep time on other planetary bodies, and why accurate time keeping is so important to space flight. Let’s get started.",
        "zh": "休斯敦，我们有一期播客要播出了！欢迎收听美国国家航空航天局约翰逊航天中心的官方播客。第419集：在其它星球上计时。我是丹·特纳，今天由我为大家主持这期节目。在本次播客中，我们会邀请各类专家、科学家、工程师以及宇航员，带您了解人类航天领域的最新进展及相关知识。日子、小时、分钟——时间在我们的日常生活中无处不在，以至于我们常常只把它看作钟表上的数字。但我们往往忽略了，这些数字其实与地球的自转运动息息相关。那么，当我们不在地球上时该怎么办呢？在那些早晨、下午和傍晚的时间概念可能与地球标准的24小时制不一致，甚至在月球上秒针的走速都更快的地方，我们要如何计时呢？在这一集中，我们有NASA空间通信与导航项目SCaN的副主管凯文·科金斯前来为大家讲解，NASA究竟计划如何在其他行星体上保持时间同步，以及为何精确的计时对航天活动而言如此重要。现在，让我们开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Dane Turner",
        "en": "Hi, Kevin. Thank you so much for coming on Houston We Have a Podcast today.",
        "zh": "嗨，凯文。非常感谢你今天能来到《Houston We Have a Podcast》节目里。"
      },
      {
        "idx": 3,
        "speaker": "Kevin Coggins",
        "en": "Hey, thanks for having me.",
        "zh": "嗨，谢谢邀请我参加节目。"
      },
      {
        "idx": 4,
        "speaker": "Dane Turner",
        "en": "Can you tell us a little bit about your background and how you got started at NASA?",
        "zh": "你能简单讲讲你的背景，以及是怎么进入NASA工作的吗？"
      }
    ]
  },
  {
    "id": "02_ml_lunar_maps",
    "badge": "Unseen Holdout · Untimed",
    "domain": "Machine Learning & Space Science",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/",
    "metrics": {
      "ttfa": "12.80s",
      "turns": "4 turns (2 speakers)",
      "mode": "Untimed (Whisper+CAM++ aligned)",
      "notes": "Automatic reference extraction with zero source timestamps"
    },
    "wav_note": "Full translated episode (24 kHz mono WAV)",
    "full_mp3": null,
    "en_title": "How Machine Learning Helps Build Moon Maps",
    "zh_title": "机器学习如何助力绘制月球地图",
    "speakers": [
      "Reid Wiseman",
      "Jacob Pinter"
    ],
    "cover": "assets/02_ml_lunar_maps/cover.png",
    "en_wav": "assets/02_ml_lunar_maps/initial_en.wav",
    "zh_wav": "assets/02_ml_lunar_maps/zh_podcast.wav",
    "zh_mp3": "assets/02_ml_lunar_maps/zh_podcast.mp3",
    "en_wav_dur": 80.0,
    "zh_wav_dur": 67.8,
    "zh_mp3_dur": 67.8,
    "turns": [
      {
        "idx": 1,
        "speaker": "Reid Wiseman",
        "en": "OK, Reid is back in window three, Jeremy is in window two. I am the free-eye observer and Jeremy has the long lens.",
        "zh": "好了，雷德现在在第三个观测窗口，杰里米则在第二个窗口。我是用肉眼观测的人，而杰里米则拿着长焦镜头。"
      },
      {
        "idx": 2,
        "speaker": "Jacob Pinter",
        "en": "You are listening to NASA’s Curious Universe, I’m Jacob Pinter. And what you’re hearing right now is an audio file recorded by Reid Wiseman, the astronaut commander of NASA’s Artemis II mission. He’s floating with his crew — Victor Glover, Christina Koch and Jeremy Hansen — in their Orion spacecraft. He’s looking through the little window, down at a crater called Vavilov on the surface of the Moon.",
        "zh": "您正在收听NASA的《好奇宇宙》节目，我是雅各布·平特。您现在听到的是由NASA阿耳忒弥斯2号任务的宇航员指令长雷德·怀斯曼录制的音频文件。他正和队友维克托·格洛弗、克里斯蒂娜·科赫以及杰里米·汉森一起漂浮在“猎户座”飞船内，透过小小的观察窗俯视着月球表面一个名为瓦维洛夫的陨石坑。"
      },
      {
        "idx": 3,
        "speaker": "Reid Wiseman",
        "en": "I am looking straight down onto Vavilov. Straight down. Oh my God! I can’t freaking take this…",
        "zh": "我正直接往下看着瓦维洛夫陨石坑。就是直直往下看。天哪！我简直无法相信自己的眼睛……"
      },
      {
        "idx": 4,
        "speaker": "Jacob Pinter",
        "en": "Vavilov is a crater on the far side of the Moon — you can’t see it from here on Earth. But the Artemis II crew could, on day 6 of their lunar mission… as their spacecraft passed behind the Moon, about 4,000 miles above the grey, dusty surface.",
        "zh": "瓦维洛夫陨石坑位于月球的背面——从地球这边是看不到它的。不过在阿耳忒弥斯2号任务的第六天，当飞船飞到距离那片灰蒙蒙、布满尘埃的月表大约4000英里的地方，从月球背面经过时，任务乘组就能够看到它了。"
      }
    ]
  },
  {
    "id": "03_supercomputing",
    "badge": "Unseen Holdout · Long-Horizon Verified",
    "domain": "Supercomputing & HPC",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/",
    "metrics": {
      "ttfa": "12.94s",
      "turns": "4-turn preview + full 34-turn (16.3 min)",
      "mode": "Timed",
      "notes": "Full 16.3m run: 1.15% ASR CER, 0.9296 early-late voice consistency, 0 clips"
    },
    "wav_note": "Full 4-turn preview (24 kHz mono WAV)",
    "full_mp3": "assets/03_supercomputing/zh_full_16min.mp3",
    "en_title": "Episode 186: Supercomputing",
    "zh_title": "第186集：超级计算",
    "speakers": [
      "Andres Almeida",
      "Marian Nemec"
    ],
    "cover": "assets/03_supercomputing/cover.png",
    "en_wav": "assets/03_supercomputing/initial_en.wav",
    "zh_wav": "assets/03_supercomputing/zh_podcast.wav",
    "zh_mp3": "assets/03_supercomputing/zh_podcast.mp3",
    "en_wav_dur": 100.0,
    "zh_wav_dur": 82.6,
    "zh_mp3_dur": 82.6,
    "turns": [
      {
        "idx": 1,
        "speaker": "Andres Almeida",
        "en": "From predicting the quiet thump of a supersonic aircraft to helping NASA study potential hazards in space, supercomputers play a critical role in solving some of aerospace’s most complex challenges. On this episode of Small Steps, Giant Leaps, Dr. Marian Nemec, branch chief of computational physics at NASA Ames Research Center in Silicon Valley, California, takes us inside the world of NASA supercomputing. He explains how powerful computing systems help engineers simulate real-world conditions, refine spacecraft and aircraft designs, and make more informed decisions before hardware is ever built or tested.",
        "zh": "从预测超音速飞机的低沉轰鸣声，到协助NASA研究太空中的潜在危险，超级计算机在解决航空航天领域那些最为复杂的难题中发挥着至关重要的作用。在本期《小步快跑》节目中，来自加利福尼亚州硅谷的NASA艾姆斯研究中心计算物理部门主管玛丽安·内梅克博士，将带我们走进NASA超级计算技术的世界。他向我们讲解了强大的计算系统是如何帮助工程师模拟现实环境，优化航天器与飞机的设计，从而在硬件真正制造或测试之前就做出更明智的决策的。"
      },
      {
        "idx": 2,
        "speaker": "Marian Nemec",
        "en": "Thank you for inviting me. I look forward to this interview.",
        "zh": "非常感谢您的邀请，我也很期待这次访谈。"
      },
      {
        "idx": 3,
        "speaker": "Andres Almeida",
        "en": "Same here. Can you tell us a bit more about what you do? What is your role at NASA?",
        "zh": "我也有同感。您能再给我们讲讲您的工作内容吗？在NASA里您担任什么职务？"
      },
      {
        "idx": 4,
        "speaker": "Marian Nemec",
        "en": "Currently, I have two roles at NASA. One is, I’m a branch chief for computational physics. This is a branch that’s within the Advanced Supercomputing Division at NASA Ames. We’re out in Silicon Valley in California, and we do a lot of simulation work for all of the agency. My second role is the team lead for part of the X-59 program that has to do with prediction tool development and validation. And so, there we’re looking after all the simulations that have to do with noise predictions and performance of the X-59 for NASA.",
        "zh": "目前我在NASA身兼两个职务。其一，我是计算物理组的组长。这个组隶属于NASA艾姆斯研究中心的先进超级计算部门，我们位于加州的硅谷，负责为整个机构开展大量的模拟工作。我的第二个职务则是X-59项目某个团队的负责人，该团队负责预测工具的开发与验证工作。因此，我们需要为NASA处理所有与X-59的噪音预测及其性能相关的模拟任务。"
      }
    ]
  },
  {
    "id": "04_ai_at_nasa",
    "badge": "Cross-Gender Interview · 0.81% CER",
    "domain": "Artificial Intelligence",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/ai-at-nasa/",
    "metrics": {
      "ttfa": "9.67s",
      "turns": "6 turns (Female host + Male guest)",
      "mode": "Timed",
      "notes": "0.81% Mandarin ASR CER, 100% speaker ID accuracy, 0.9717 voice consistency"
    },
    "wav_note": "First 110s WAV excerpt (full 5m28s available in MP3)",
    "full_mp3": null,
    "en_title": "AI at NASA",
    "zh_title": "NASA的AI应用",
    "speakers": [
      "Nilufar Ramji",
      "Kevin Murphy"
    ],
    "cover": "assets/04_ai_at_nasa/cover.png",
    "en_wav": "assets/04_ai_at_nasa/initial_en.wav",
    "zh_wav": "assets/04_ai_at_nasa/zh_podcast.wav",
    "zh_mp3": "assets/04_ai_at_nasa/zh_podcast.mp3",
    "en_wav_dur": 110.0,
    "zh_wav_dur": 110.0,
    "zh_mp3_dur": 328.1,
    "turns": [
      {
        "idx": 1,
        "speaker": "Nilufar Ramji",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center, Episode 424: AI at NASA. I’m Nilufar Ramji, and I’ll be your host today. On this podcast we bring in the experts: scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Artificial Intelligence, or AI, continues to be a hot topic across several industries and communities of practice. As humanity continues to innovate, the technology follows. And for decades, and even centuries, that evolution has brought us to the next big leap- computing systems that can perform complex tasks normally done by humans, as it relates to human reasoning, decision making, and creation of content. At NASA, AI helps support missions and research projects, analyzes data to reveal trends and patterns, and develop systems capable of supporting spacecraft autonomously. With safety and security as a top priority, NASA researchers and scientists have been leveraging artificial intelligence for decades. Most recently, they are looking at emerging AI and how it can best serve missions. What this could mean is sifting through satellite imagery, developing technology for autonomous vehicles, and searching for planets outside of our solar system using our deep space telescopes to name some examples. The question remains though, how can NASA continue to adopt these emerging methodologies and work with industry to ensure that advancement continues safely and securely? Joining me today, we have Kevin Murphy, NASA’s Acting Chief Data and AI Officer to tell us about what that landscape looks like. Let’s get started.",
        "zh": "休斯敦，我们有一档播客啦！欢迎收听NASA约翰逊航天中心的官方播客，这是第424期——《NASA里的AI》。我是尼卢法尔·拉姆吉，今天将由我为大家主持这期节目。在本次播客中，我们会邀请多位专家前来分享——包括科学家、工程师以及宇航员，他们将带您了解人类航天领域的发展动态及更多相关内容。人工智能，也就是AI，至今仍在各个行业和专业领域里备受关注。随着人类不断推动创新，这项技术也在持续进步。经过数十年乃至数百年的发展，它已经让我们实现了新的重大突破：能够处理那些原本需要人类才能完成的复杂任务，比如人类式的推理、决策以及内容创作。在NASA，人工智能被用来为各项任务和研究项目提供支持，分析数据以找出其中的趋势和规律，同时还用于开发能够让航天器实现自主运行的系统。鉴于安全和保障是重中之重，NASA的科研人员几十年来一直在积极运用人工智能技术。最近，他们还在研究新兴的人工智能技术，以及如何更好地将其应用于各类航天任务中。这么说来，人工智能的应用场景可多了，比如筛选卫星图像、研发自动驾驶技术，还有利用深空望远镜寻找太阳系外的行星等等。不过问题依然存在：NASA要如何持续采用这些新兴的技术方法，并与相关行业携手合作，确保技术发展始终在安全可靠的前提下推进呢？今天和我一起探讨这个问题的，是NASA现任首席数据与人工智能官员凯文·墨菲，他将为我们介绍目前的现状。那我们就开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Nilufar Ramji",
        "en": "Kevin, thank you so much for joining us on Houston We Have a Podcast. Before we go ahead and get started, can you tell us a little bit about yourself and what you do here at NASA?",
        "zh": "凯文，非常感谢您来到我们的《Houston We Have a Podcast》节目。在正式开始之前，能请您简单介绍一下自己，以及您在NASA负责的工作吗？"
      },
      {
        "idx": 3,
        "speaker": "Kevin Murphy",
        "en": "Sure. Thanks. Really happy to be here and on the podcast. I have a couple of jobs currently, just like a lot of people across NASA, and really happy to do all of them. It’s really, really interesting work. My primary job right now is, I’m the Chief Science Data Officer for the Science Mission Directorate, and that job allows me to look across all of the wonderful scientific information that we have and try to use advanced techniques to understand that gold mine of scientific information. I’m also the Acting Chief AI officer and the Chief Data Officer for the agency, which has given me a really interesting perspective on not only how we use modern data science and AI techniques for our scientific data, but how that applies across engineering, how it applies the business processes, and how that applies just generally for our mission for discovery.",
        "zh": "当然可以，谢谢。能来到这里参加我们的播客，我真的很开心。和NASA里的很多同事一样，我现在身兼数职，能做这些工作我也感到非常愉快——毕竟都是非常有趣的工作。目前我的主要职责是担任科学任务局的首席科学数据官，这份工作让我能够梳理我们掌握的所有宝贵科学数据，运用先进技术去挖掘这些数据中的价值。同时我还是该机构的代理首席AI官以及首席数据官，这让我有机会从多个角度了解：我们是如何将现代数据科学和AI技术应用到科学数据处理中的，这些技术又如何被用到工程领域、业务流程中，以及对我们整个探索任务有着怎样的意义。"
      },
      {
        "idx": 4,
        "speaker": "Nilufar Ramji",
        "en": "So if you could break it down for us, in your own words, can you explain artificial intelligence to us and then take it a step further by explaining why it’s important for us to understand this as an agency.",
        "zh": "那您能用自己的话给我们简单讲讲吗？先给我们解释一下什么是人工智能，再进一步说说，作为NASA这样的机构，为什么理解它如此重要。"
      },
      {
        "idx": 5,
        "speaker": "Kevin Murphy",
        "en": "Sure, artificial intelligence is typically used as a pretty broad term. It means a lot of different things, depending on you know who you’re talking to, but at its basis, artificial intelligence is software that learns patterns from examples instead of following rules written by hand, like you don’t have expert logic, right? You feed it a lot of inputs. You give it text or images or sensor data, and it builds a mathematical model of what those patterns look like, so it can recognize or generate something that fits those models, right? So the intelligence isn’t reasoning or understanding. It’s a very sophisticated pattern of machine learning, things at scale. And there are a number of different types of artificial intelligence, because people are kind of experiencing it today in in one, one realm, which is basically through large language models. But if you go back to the 80s and 90s, we had expert systems where, like, you hand coded all of the rules by hand. And like, let’s say the machine or software went outside of those controls, it would sometimes misbehave or not do what you expect it to do. We kind of transitioned into machine learning models, deep learning models and finally, we’re kind of using these things called transformer architectures, which really power large language models today. And that’s what a lot of people, I think, are thinking about AI but, but we certainly have used a lot of those different AI. Techniques throughout the years at NASA. So you know, we need to use those techniques, because NASA generates enormous amount of information, but, but not only that, we have some of the hardest problems in the world to solve, right? How do we go explore a distant planet or, how do we develop systems to be resilient on the moon, keep astronauts safe yeah, we need to take a lot of that information together. We need to look for patterns that would be difficult to do through teams of people, even, and use that information to make decisions more quickly and more comprehensively.",
        "zh": "当然可以。其实“人工智能”这个术语的范围相当宽泛，具体含义会因对话对象的差异而有所不同。但从根本上来说，它指的是那种能够从示例中学习规律的软件，而非依靠人工编写的规则来运行——毕竟人类并不具备那种完美的逻辑思维，对吧？我们只需向这类系统输入大量数据，无论是文本、图片还是传感器采集的信息，它就会构建出描述这些规律的数学模型，进而识别或生成符合这些模型特征的内容。所以这里所说的“智能”并非指推理或理解能力，而是一种极为复杂的机器学习模式，而且是大规模运作的。目前人工智能其实有多种类型，因为如今人们主要是在某个特定领域体验它，那就是通过大型语言模型实现的。不过要是回溯到80年代和90年代，那时候还有专家系统，所有规则都得人工手动编写。要是机器或软件跑出了预设的控制范围，就可能会出现异常行为，做不出预期里的结果。后来我们逐渐过渡到了机器学习模型、深度学习模型，最后又开始使用所谓的Transformer架构，它才是如今驱动大型语言模型的核心技术。我想很多人对人工智能的理解也就仅限于此，但实际上NASA这些年来一直都在运用各种不同的人工智能技术。要知道，我们必须用这些技术，因为NASA会产生海量信息，不仅如此，我们还要解决世界上一些最棘手的难题，对吧？我们要如何去探索遥远的行星？又该如何开发出能在月球上稳定运行的系统来保障宇航员的安全？没错，我们得把海量信息整合起来。有些规律是即便依靠人类团队也很难发现的，我们必须找出这些规律，这样才能更快、更全面地做出决策。"
      },
      {
        "idx": 6,
        "speaker": "Nilufar Ramji",
        "en": "This is very helpful for me as well. Artificial Intelligence is like the buzzword that you hear everywhere, but you also hear some other terminology as well. So in addition to AI, we hear machine learning, we hear deep learning. So educate me a little bit. How are these different? And then how do they kind of come together and make what we know as AI?",
        "zh": "这对我来说也很有帮助。人工智能这个词现在到处都是，大家都在提，但除此之外还有其他一些相关的术语。除了AI之外，我们还经常会听到机器学习、深度学习这类说法。那能给我简单讲讲吗？它们之间有什么区别？又是如何结合在一起，最终形成我们通常所说的人工智能的呢？"
      }
    ]
  },
  {
    "id": "05_mars_chapea",
    "badge": "4-Speaker Panel · Untimed Holdout",
    "domain": "Space Health & Psychology",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/",
    "metrics": {
      "ttfa": "10.18s",
      "turns": "4 turns (4 distinct speakers)",
      "mode": "Untimed",
      "notes": "Multi-speaker untimed panel with CAM++ inter-speaker collision guard"
    },
    "wav_note": "First 110s WAV excerpt (full 5m49s available in MP3)",
    "full_mp3": null,
    "en_title": "CHAPEA 2: Audio Log 4",
    "zh_title": "CHAPEA 2：音频记录4",
    "speakers": [
      "Kenna Pell",
      "Ross Elder",
      "Matthew Montgomery",
      "James Spicer"
    ],
    "cover": "assets/05_mars_chapea/cover.png",
    "en_wav": "assets/05_mars_chapea/initial_en.wav",
    "zh_wav": "assets/05_mars_chapea/zh_podcast.wav",
    "zh_mp3": "assets/05_mars_chapea/zh_podcast.mp3",
    "en_wav_dur": 110.0,
    "zh_wav_dur": 110.0,
    "zh_mp3_dur": 348.9,
    "turns": [
      {
        "idx": 1,
        "speaker": "Kenna Pell",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center, episode 442: CHAPEA 2: Audio Log 4. I’m Kenna Pell, and I’ll be your host today. On this podcast, we bring in the experts, scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. We’re back with our final audio log from the CHAPEA crew. CHAPEA, or Crew Health and Performance Exploration Analog, is a year-long analog mission in a habitat right here on Earth that’s simulating very closely what it would be like to live on Mars. We’re lucky enough to have check-ins with the crew: Commander Ross Elder, Flight Engineer James Spicer, Medical Officer Ellen Ellis, and Science Officer Matthew Montgomery. Just to recap, this is the second analog mission for CHAPEA. This isn’t so much a technology demonstration or a dress rehearsal for a human Mars mission. The primary purpose of the study is human research, a deep study into the understanding of what life would be like if you had to be there for a full year. The crew entered the 3D printed habitat for their 378 day red planet mission last year at NASA’s Johnson Space Center in Houston on October 19, 2025. They will exit at the end of the month on October 31, 2026. Now, as much as we’d love to have live interviews with them, they are simulating what it would be like to be on Mars. So, video interviews, phone conversations, or really any form of communicating with Earth while on the red planet will be significantly delayed. Any information sent at the speed of light could take somewhere on the order of three to twenty-three minutes one way, depending on relative distance between Earth and Mars as they orbit the Sun. This makes a two-way conversation very, very difficult. So, to meet the needs of this analog, the crew is recording an audio log based on the questions that we have drafted for them. This audio log was recorded on day 321 for the crew, with only about two months remaining for their time in the habitat. We asked them to reflect on their time so far, and also what they’re looking forward to once they egress. On this episode, we’ll also be bringing on CHAPEA 2’s principal investigator, Grace Douglas, to learn more about her perspective as this second mission comes to a close. Let’s visit Mars Dune Alpha one last time.",
        "zh": "休斯顿，我们有一档播客啦！欢迎收听美国国家航空航天局约翰逊航天中心的官方播客，这是第442期——《CHAPEA 2：音频记录4》。我是肯娜·佩尔，今天将由我为大家主持这期节目。在每一期播客中，我们都会邀请专家、科学家、工程师以及宇航员们出镜，为大家介绍人类航天领域的最新进展及相关资讯。现在为大家带来的是CHAPEA任务组留下的最后一段音频记录。CHAPEA的全称是“乘组健康与表现模拟研究项目”，这是一项在地球上的栖息地中开展的为期一年的模拟任务，其环境设置与在火星上生活的情况高度相似。我们很幸运能够持续收到这些任务组成员的汇报，他们分别是指令长罗斯·埃尔德、飞行工程师詹姆斯·斯派塞、医疗官艾伦·埃利斯以及科学官马修·蒙哥马利。简单回顾一下，这是CHAPEA项目的第二次模拟任务，它并非旨在展示技术或为未来的人类火星任务做演练，这项研究的核心目的在于开展人类学研究，深入探索如果要在火星上生活一整年，生活状况会是怎样的。2025年10月19日，这些任务组成员就在休斯顿的美国国家航空航天局约翰逊航天中心，进入了这个3D打印而成的栖息地，开始了他们为期378天的红色星球任务。他们将在2026年10月31日，也就是这个月的最后一天离开火星。虽然我们很希望能和他们进行实时访谈，但他们目前正在进行在火星上的生活模拟实验，因此无论是视频采访、电话交流，还是任何形式的与地球的沟通，都会出现相当长的延迟。以光速传递的信息，根据地球和火星绕太阳公转时的相对距离不同，单程传输时间大概在3到23分钟之间，这样一来双向交流就变得极为困难。为了应对这种状况，任务组会根据我们为他们准备的问题录制音频日志。这段音频是在他们待在栖息地仅剩大约两个月时，也就是第321天录制的。我们请他们回顾至今的这段经历，同时也谈谈离开火星后最期待的事情。在这一期节目中，我们还将邀请“CHAPEA 2”项目的首席研究员格蕾丝·道格拉斯前来，让我们更深入地了解在这次任务即将结束时她的想法。最后，让我们再一起看看“火星沙丘阿尔法”吧。"
      },
      {
        "idx": 2,
        "speaker": "Ross Elder",
        "en": "Hello again, Houston We Have a Podcast. The CHAPEA 2 Crew of Four, tasked with living and working for over a year in a 3d printed habitat, simulating a stay on the red planet, has rallied together to provide another update on the mission. At the time of this recording, we have survived 321 out of 378 days in mission, leaving just under two months to go. Listeners haven’t heard from us in quite some time, but nonetheless, the crew has been rather busy.",
        "zh": "大家好，这里是《休斯顿，我们有播客》！负责在3D打印的栖息舱中生活和工作一年多、模拟在红色星球上生存条件的“CHAPEA 2”四人乘组又聚在一起，为大家带来这次任务的最新进展。截至这次录音时，我们已经度过了任务总时长378天中的321天，距离任务结束只剩下不到两个月的时间了。虽然已经有一段时间没有给大家更新消息，但事实上这组宇航员一直都非常忙碌。"
      },
      {
        "idx": 3,
        "speaker": "Matthew Montgomery",
        "en": "Yeah, just as a reminder, last time we checked in, it was right after we came out of the solar conjunction, so that was a big event for us. But since then, we’ve kind of been in the bulk of our mission, doing a lot of different tasks and just building up the data set. So we’ve participated in a lot of Mars walks, or officially called EVAs. That’s Extravehicular Activities. During those, we’ve been doing equipment builds, doing a lot of maintenance activities. We’ve also been doing science and experiment work, things like rock and core analysis, weather experiments, material analysis, some seed germination. We’ve been doing those both during the EVAs and inside the hab. And then as always, exercise. We have a mix: resistance workouts, cardio workouts, things that would all be countermeasures for bone or muscle loss. So just really staying busy through this kind of later portion of the mission. We’ve kind of been talking about throughout this journey and experience what things would surprise people if they they really had a good understanding of our lived experience and one that keeps coming up is just the amount of food that we have to consume like our caloric goals, yeah, are really high! It doesn’t seem like it but yeah we have to eat quite a bit, and that’s really due to the physical demands of the mission. That’s kind of both the exercise side and the EVA side. So we’re expending a lot of energy on all of these outputs, but the inputs of that are very important. So I feel like we’re consuming basically any time we’re not doing an activity, so even though we have three meal blocks, we’re all trying to get calories in in between. So we make jokes about hey, there’s a second breakfast or elevenses. We have to have pre dinner or post dinner in addition to those other meals. But yeah, it’s really you have to have a concerted effort to get the amount of calories in, and you know that’s part of the job to be able to perform. You gotta you gotta have the fuel inputs.",
        "zh": "没错，提醒一下大家，上次我们跟大家汇报情况，是在我们刚脱离日食阴影之后，那可真是件大事。但从那以后，我们就进入了任务的核心阶段，要完成各种各样的任务，不断积累数据。我们进行了很多次火星行走，正式名称叫EVA，也就是舱外活动。在这些活动中，我们要组装设备、进行大量的维护工作。同时也会开展科学实验，比如对岩石和岩芯进行分析、做天气实验、分析材料性质，还有种子发芽实验——这些工作既在舱外活动时做，也在生活舱里做。当然，锻炼也必不可少。我们会结合力量训练和有氧运动，这些都是为了防止骨骼和肌肉萎缩。总的来说，在任务后期，我们确实一直都忙个不停。在这段旅程中我们经常讨论，如果有人真正深入了解我们的实际生活状况，会有哪些事情让他们感到惊讶？其中最常被提及的，就是我们需要摄入的食物量，我们的热量摄入目标实在高得惊人！听起来可能没那么夸张，但实际上我们确实得吃很多东西，这完全是出于任务本身的高强度要求——无论是日常锻炼还是出舱活动，都需要消耗大量能量。所以我们在各种活动上耗费了大量精力，但相应的能量补充也同样至关重要。我感觉，只要不正在做某项活动，我们基本上都在不停地进食。虽然规定了三顿正餐时间，但我们都会努力在两餐之间也补充热量。于是我们就开玩笑说，要有“第二顿早餐”或者“上午十一点的加餐”，除了正餐之外还得再安排餐前或餐后的加餐。没错，真的得付出很大努力才能保证摄入足够的卡路里，而这也是完成任务所必需的——毕竟身体得有足够的能量支撑啊。"
      },
      {
        "idx": 4,
        "speaker": "James Spicer",
        "en": "And of course, just like everything else, we track our entire input. So every sip of water, every shake of the salt shaker goes to NASA, so they can see how what goes in affects our performance.",
        "zh": "当然了，和其他所有事情一样，我们也会记录下所有的摄入量。每一口喝的水、每一次摇盐罐的动作，都会被上报给NASA，这样他们就能了解这些摄入物究竟是如何影响我们工作表现的。"
      }
    ]
  }
];
