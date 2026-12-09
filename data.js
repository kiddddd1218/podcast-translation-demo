window.DEMO_EPISODES = [
  {
    "id": "01_space_time",
    "badge": "太空探索 · Space Physics",
    "domain": "Astrophysics & Planetary Timekeeping (2 Male Speakers)",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/telling-time-on-other-worlds/",
    "metrics": {
      "ttfa": "10–14s target (8 GiB RAM verified)",
      "turns": "5 turns · Dane Turner (Host) & Kevin Coggins (Guest)",
      "mode": "v1.2c · DeepSeek-V4-Pro + Multi-Ref Qwen3-TTS + 35mm Cover",
      "notes": "CER 0.20% · 42 natural breaths · 0 stalls >0.85s · RTF 0.92"
    },
    "wav_note": "24 kHz mono uncompressed WAV (exact 5-turn match)",
    "full_mp3": null,
    "en_title": "Telling Time on Other Worlds",
    "zh_title": "在月球和火星上，我们怎么计时？",
    "speakers": [
      "Dane Turner",
      "Kevin Coggins"
    ],
    "cover": "assets/v12c_showcase/01_space_time/cover.png",
    "en_wav": "assets/v12c_showcase/01_space_time/initial_en.wav",
    "zh_wav": "assets/v12c_showcase/01_space_time/translated_zh.wav",
    "zh_mp3": "assets/v12c_showcase/01_space_time/translated_zh.mp3",
    "en_wav_dur": 118.0,
    "zh_wav_dur": 107.1,
    "zh_mp3_dur": 107.1,
    "ref_clips": [
      {
        "speaker": "Dane Turner (Host · 戴恩·特纳)",
        "meta": "20.0–28.5s · 40.5 dB SNR · 3-clip centroid",
        "wav": "assets/v12c_showcase/01_space_time/ref_dane_turner.wav"
      },
      {
        "speaker": "Kevin Coggins (Guest · 凯文·科金斯)",
        "meta": "106.3–114.4s · 34.6 dB SNR · 3-clip centroid",
        "wav": "assets/v12c_showcase/01_space_time/ref_kevin_coggins.wav"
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
    "id": "02_ai_nasa",
    "badge": "人工智能 · Artificial Intelligence",
    "domain": "AI & Science Data Strategy (Female Host + Male Guest)",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/ai-at-nasa/",
    "metrics": {
      "ttfa": "10–14s target (8 GiB RAM verified)",
      "turns": "4 turns · Nilufar Ramji & Kevin Murphy",
      "mode": "v1.2c · DeepSeek-V4-Pro + Multi-Ref Qwen3-TTS + 35mm Cover",
      "notes": "CER 0.50% · 50 natural breaths · 0 stalls >0.85s · RTF 1.03"
    },
    "wav_note": "24 kHz mono uncompressed WAV (exact 4-turn match)",
    "full_mp3": null,
    "en_title": "AI at NASA",
    "zh_title": "NASA如何驾驭人工智能：从科研到载人航天",
    "speakers": [
      "Nilufar Ramji",
      "Kevin Murphy"
    ],
    "cover": "assets/v12c_showcase/02_ai_nasa/cover.png",
    "en_wav": "assets/v12c_showcase/02_ai_nasa/initial_en.wav",
    "zh_wav": "assets/v12c_showcase/02_ai_nasa/translated_zh.wav",
    "zh_mp3": "assets/v12c_showcase/02_ai_nasa/translated_zh.mp3",
    "en_wav_dur": 203.1,
    "zh_wav_dur": 166.92,
    "zh_mp3_dur": 166.92,
    "ref_clips": [
      {
        "speaker": "Nilufar Ramji (尼卢法尔·拉姆吉)",
        "meta": "27.8–33.0s · 29.3 dB SNR · 3-clip ref",
        "wav": "assets/v12c_showcase/02_ai_nasa/ref_nilufar_ramji.wav"
      },
      {
        "speaker": "Kevin Murphy (凯文·墨菲)",
        "meta": "138.7–145.3s · 26.0 dB SNR · 3-clip ref",
        "wav": "assets/v12c_showcase/02_ai_nasa/ref_kevin_murphy.wav"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Nilufar Ramji",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center, Episode 424: AI at NASA. I’m Nilufar Ramji, and I’ll be your host today. On this podcast we bring in the experts: scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Artificial Intelligence, or AI, continues to be a hot topic across several industries and communities of practice. As humanity continues to innovate, the technology follows. And for decades, and even centuries, that evolution has brought us to the next big leap- computing systems that can perform complex tasks normally done by humans, as it relates to human reasoning, decision making, and creation of content. At NASA, AI helps support missions and research projects, analyzes data to reveal trends and patterns, and develop systems capable of supporting spacecraft autonomously. With safety and security as a top priority, NASA researchers and scientists have been leveraging artificial intelligence for decades. Most recently, they are looking at emerging AI and how it can best serve missions. What this could mean is sifting through satellite imagery, developing technology for autonomous vehicles, and searching for planets outside of our solar system using our deep space telescopes to name some examples. The question remains though, how can NASA continue to adopt these emerging methodologies and work with industry to ensure that advancement continues safely and securely? Joining me today, we have Kevin Murphy, NASA’s Acting Chief Data and AI Officer to tell us about what that landscape looks like. Let’s get started.",
        "zh": "休斯敦航天播客。欢迎收听NASA约翰逊航天中心官方播客，第424期：NASA的人工智能。我是尼卢法尔·拉姆吉，今天由我来主持。这档节目会请来各路专家，有科学家、工程师，也有宇航员，带大家了解载人航天圈子里正在发生的事。人工智能，也就是AI，在好多行业和圈子里一直是热门话题。人类不停创新，技术也跟着往前走。几十年甚至几百年来，这种演变把我们带到了下一个大跨越——一套能完成复杂任务的计算系统，这些任务以前都得靠人来做，涉及推理、决策，还有生成内容。在NASA，AI帮着支撑各种任务和研究项目，分析数据、找出趋势和规律，还能开发支持航天器自主运行的系统。安全和保障始终是头等大事，NASA的研究人员和科学家其实已经用了几十年人工智能了。最近，他们在研究新兴AI，看它怎么才能最好地服务任务。比如说，从卫星图像里筛信息、开发自动驾驶技术，还有用深空望远镜寻找太阳系外的行星。不过问题还在：NASA该怎么继续采用这些新方法，同时和业界合作，确保技术进步始终安全稳妥？今天来到节目里的，是凯文·墨菲，NASA代理首席数据与AI官，他会跟我们聊聊现在到底是个什么局面。咱们开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Nilufar Ramji",
        "en": "Kevin, thank you so much for joining us on Houston We Have a Podcast. Before we go ahead and get started, can you tell us a little bit about yourself and what you do here at NASA?",
        "zh": "凯文，特别感谢你来上《休斯敦航天播客》。在咱们正式开始之前，能不能先简单介绍一下你自己，还有你在NASA具体做些什么？"
      },
      {
        "idx": 3,
        "speaker": "Kevin Murphy",
        "en": "Sure. Thanks. Really happy to be here and on the podcast. I have a couple of jobs currently, just like a lot of people across NASA, and really happy to do all of them. It’s really, really interesting work. My primary job right now is, I’m the Chief Science Data Officer for the Science Mission Directorate, and that job allows me to look across all of the wonderful scientific information that we have and try to use advanced techniques to understand that gold mine of scientific information. I’m also the Acting Chief AI officer and the Chief Data Officer for the agency, which has given me a really interesting perspective on not only how we use modern data science and AI techniques for our scientific data, but how that applies across engineering, how it applies the business processes, and how that applies just generally for our mission for discovery.",
        "zh": "当然，谢谢。能来上这期播客，我特别高兴。我现在手头有好几份工作，跟NASA里很多人都一样，而且每份我都干得挺开心，因为确实都特别有意思。我目前最主要的职务，是科学任务理事会的首席科学数据官。这个位置让我能纵览我们手里所有宝贵的科学信息，然后想办法用一些先进技术，去挖掘这座科学信息的金矿。同时，我也是整个NASA的代理首席AI官和首席数据官。这个身份给了我一个特别有意思的视角：不光能看到我们怎么把现代数据科学和AI技术用在科学数据上，还能看到这些技术怎么用到工程上、怎么用到业务流程里，甚至更广一点，怎么服务于我们整个探索发现的使命。"
      },
      {
        "idx": 4,
        "speaker": "Nilufar Ramji",
        "en": "So if you could break it down for us, in your own words, can you explain artificial intelligence to us and then take it a step further by explaining why it’s important for us to understand this as an agency.",
        "zh": "那能不能请你用你自己的话，先给我们拆解一下，到底什么是人工智能？然后再往前一步，说说为什么我们NASA作为一个机构，必须得把这件事搞明白。"
      }
    ]
  },
  {
    "id": "03_policy_artemis",
    "badge": "国际政策 · Space Law & Policy",
    "domain": "International Diplomacy & Artemis Accords (3-Speaker Panel: 1M + 2F)",
    "source_url": "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/the-artemis-accords/",
    "metrics": {
      "ttfa": "10–14s target (8 GiB RAM verified)",
      "turns": "4 turns · Joseph Zakrzewski & Kathleen Karika & Kim Hurst",
      "mode": "v1.2c · DeepSeek-V4-Pro + Multi-Ref Qwen3-TTS + 35mm Cover",
      "notes": "CER 1.26% · 74 natural breaths · 0 stalls >0.85s · RTF 0.83"
    },
    "wav_note": "24 kHz mono uncompressed WAV (exact 4-turn match)",
    "full_mp3": null,
    "en_title": "The Artemis Accords",
    "zh_title": "阿尔忒弥斯协定：太空合作的规则与未来",
    "speakers": [
      "Joseph Zakrzewski",
      "Kathleen Karika",
      "Kim Hurst"
    ],
    "cover": "assets/v12c_showcase/03_policy_artemis/cover.png",
    "en_wav": "assets/v12c_showcase/03_policy_artemis/initial_en.wav",
    "zh_wav": "assets/v12c_showcase/03_policy_artemis/translated_zh.wav",
    "zh_mp3": "assets/v12c_showcase/03_policy_artemis/translated_zh.mp3",
    "en_wav_dur": 246.6,
    "zh_wav_dur": 216.96,
    "zh_mp3_dur": 216.96,
    "ref_clips": [
      {
        "speaker": "Joseph Zakrzewski (约瑟夫·扎克热夫斯基)",
        "meta": "21.7–28.8s · 36.5 dB SNR · 3-clip ref",
        "wav": "assets/v12c_showcase/03_policy_artemis/ref_joseph_zakrzewski.wav"
      },
      {
        "speaker": "Kathleen Karika (凯瑟琳·卡里卡)",
        "meta": "174.3–180.3s · 48.7 dB SNR · 2-clip ref",
        "wav": "assets/v12c_showcase/03_policy_artemis/ref_kathleen_karika.wav"
      },
      {
        "speaker": "Kim Hurst (金·赫斯特)",
        "meta": "212.0–219.0s · 19.7 dB SNR · 1-clip ref",
        "wav": "assets/v12c_showcase/03_policy_artemis/ref_kim_hurst.wav"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Joseph Zakrzewski",
        "en": "Houston We Have a Podcast. Welcome to the official podcast of the NASA Johnson Space Center Episode 422: The Artemis Accords. I’m Joseph Zakrzewski, and I’ll be your host today. On this podcast, we bring in the experts, scientists, engineers, and astronauts, all to let you know what’s going on in the world of human spaceflight and more. Humanity has an innate need to explore. For centuries, we have explored our planet, both land and sea. Then we went beyond the planet’s surface to low Earth orbit. And then, just over 50 years ago, we went even further to explore the equatorial region of the moon with the Apollo program. Now the Artemis program is taking us back to the moon to explore the lunar South Pole, this time with international cooperation coupled with guiding principles to help support and sustain exploration, today and into the future. The Artemis Accords were established in 2020 as principles for a safe, peaceful, and prosperous future in space. Under the Accords, we will explore together, guided by the shared commitments. Joining me today, we have Kathleen Karika, the Administrator’s Senior Advisor for International and Interagency Relations, and Kim Hurst, lead of the Artemis Accords for NASA from the Office of International and Interagency Relations, to tell us all about what that looks like. Let’s get started.",
        "zh": "《休斯敦航天播客》。欢迎收听NASA约翰逊航天中心的官方播客，第422期：《阿尔忒弥斯协定》。我是约瑟夫·扎克热夫斯基，今天由我来主持。这档节目会请来专家、科学家、工程师和宇航员，带大家了解载人航天以及更广领域的最新动态。人类天生就有探索的冲动。几百年来，我们一直在探索自己的星球，从陆地到海洋。接着，我们离开地表，进入近地轨道。再后来，就在50多年前，我们走得更远，通过阿波罗计划探索了月球的赤道区域。现在，阿尔忒弥斯计划要带我们重返月球，这次是去月球南极，而且有了国际合作，再加上一套指导原则，来支持和保障探索能持续下去，无论今天还是未来。《阿尔忒弥斯协定》在2020年确立，为的是在太空实现安全、和平、繁荣的未来。在这套协定下，我们会一起探索，靠共同的承诺来指引方向。今天来到节目里的，有凯瑟琳·卡里卡，她是NASA局长国际与跨机构事务高级顾问；还有金·赫斯特，来自国际与跨机构事务办公室，负责NASA的《阿尔忒弥斯协定》工作。她们会给我们讲清楚这一切到底是怎么回事。咱们开始吧。"
      },
      {
        "idx": 2,
        "speaker": "Joseph Zakrzewski",
        "en": "Kathleen Kim, thank you so much for joining us on Houston We Have a Podcast today to talk all things Artemis Accords. But before we dive into that, I’d love to get to know you a little bit better and your roles at NASA, how you got started, and how that role impacts the Artemis Accords. Thank you for being here.",
        "zh": "凯瑟琳、金，特别感谢你们今天来到《休斯敦航天播客》，跟咱们好好聊聊《阿尔忒弥斯协定》这些事。不过在正式开聊之前，我想先多了解了解你们，比如你们在NASA具体负责什么、当初是怎么入行的，还有这些工作跟《阿尔忒弥斯协定》有什么关系。谢谢你们来。"
      },
      {
        "idx": 3,
        "speaker": "Kathleen Karika",
        "en": "Thank you so much, Joseph. Kim and I are so excited to be here. So just as you mentioned, I am the Senior Advisor to the NASA Administrator for all things International and Interagency. I’ve been in the space industry about 15 years. I’m from the KSC area originally, so although I tried to resist joining space, we just have such an incredible space industry and community that I wasn’t able to cut loose into a different industry. So I’ve always done international I spent most of my career doing international business development, from geo-communication satellites to remote sensing, and then micro gravity research and human space flight sales. So NASA’s, it’s just a wonderful opportunity to come and support the nation and help us return to American Space superiority. As of earlier this week, I’ve been here just over a year, so it’s been, it’s been my absolute pleasure to work with incredible people at NASA like Kim and on the Artemis Accords in that amount of time. Kim?",
        "zh": "约瑟夫，太谢谢你了，金和我都特别高兴能来。就像你刚才说的，我是NASA局长的高级顾问，所有国际和跨机构相关的事都归我管。我在航天这行干了差不多15年了。我本来就是肯尼迪航天中心那一带的人，所以虽然一开始我还挺抗拒进这行的，可咱们这儿的航天产业和圈子实在太棒了，我根本没法脱身去别的行业。所以我一直都在做国际业务，职业生涯大部分时间都在搞国际业务拓展，从地球同步通信卫星到遥感，再到微重力研究和载人航天销售都做过。所以能来NASA，真的是个特别好的机会，既能给国家出力，也能帮着美国重新拿回太空优势。到这周早些时候，我刚满一年，能在这么短时间里跟NASA这些特别棒的人共事，比如金，还有一起推进《阿尔忒弥斯协定》，我真是特别开心。金，你来说说？"
      },
      {
        "idx": 4,
        "speaker": "Kim Hurst",
        "en": "Yeah, thank you Kathleen, and thank you Joseph for having us today. So, Kim Hurst, I work in the Office of International and interagency relations. I’ve been at NASA for about 10 years now, and I’ve had the pleasure of working and supporting almost every single mission directorate within NASA. So I started my time at NASA supporting Human Exploration and Operations. Then I moved over to our Science Mission Directorate, where I spent a lot of time focused on Earth Science. Then I went over to our aeronautics and research division, and now I find myself as NASA’s lead for the Artemis Accords. And so really excited to have this opportunity today to talk a little bit about Artemis Accords, but also my second job is supporting NASA’s Exploration Science Strategy and Integration Office, which houses our Commercial Lunar Payload Services Program. And you’ll hear a little bit more about that when we talk today, because there’s some opportunities out there for our Artemis Accords partners to contribute to the clips program.",
        "zh": "谢谢凯瑟琳，也谢谢约瑟夫今天请我们来。我是金·赫斯特，在NASA的国际与跨机构关系办公室工作。我来NASA差不多十年了，这期间特别有幸，几乎支持过NASA每一个任务部门。刚来的时候，我负责的是载人探索与运营，后来转到科学任务部，花了很多时间做地球科学。再之后又去了航空研究部门，现在呢，我是NASA《阿尔忒弥斯协定》的负责人。所以今天能有这个机会聊聊协定，我特别高兴。另外我还有个兼职，就是支持NASA的探索科学战略与整合办公室，商业月球载荷服务计划就归这个办公室管。一会儿咱们聊的时候你会听到更多，因为我们的协定伙伴其实有机会参与这个载荷计划。"
      }
    ]
  }
];
