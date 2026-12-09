window.DEMO_EPISODES = [
  {
    "id": "01_dwarkesh_ai",
    "badge": "前沿 AI · Dwarkesh Podcast",
    "domain": "Frontier AI & Superintelligence Debate (3 Speakers)",
    "source_url": "https://www.dwarkesh.com/p/daniel-kokotajlo-ege-erdil",
    "metrics": {
      "ttfa": "~10–12s target (8 GiB RAM, 4 CPU)",
      "turns": "4 turns · Dwarkesh Patel & Ege Erdil & Daniel Kokotajlo",
      "mode": "v1.3 (No-SeedVC) · DeepSeek-V4-Pro + Multi-Ref Qwen3-TTS (EOS Guard) + Broadcast Leveler + HTDemucs BGM",
      "notes": "Turn CER 1.49% · 42 natural breaths · 0 stalls >0.85s · Pristine studio dry mix (0% BGM false positive)"
    },
    "wav_note": "24 kHz mono uncompressed WAV (Dwarkesh Podcast excerpt)",
    "full_mp3": null,
    "en_title": "AI Researchers Debate What We Should Do Next (Dwarkesh Podcast)",
    "zh_title": "AI失控倒计时：两位研究者激辩超级智能何时到来",
    "speakers": [
      "Dwarkesh Patel",
      "Ege Erdil",
      "Daniel Kokotajlo"
    ],
    "cover": "assets/real3_showcase/01_dwarkesh_ai/cover.png",
    "en_wav": "assets/real3_showcase/01_dwarkesh_ai/initial_en.wav",
    "zh_wav": "assets/real3_showcase/01_dwarkesh_ai/translated_zh.wav",
    "zh_mp3": "assets/real3_showcase/01_dwarkesh_ai/translated_zh.mp3",
    "zh_dry_wav": null,
    "zh_dry_mp3": null,
    "en_wav_dur": 188.0,
    "zh_wav_dur": 167.55,
    "zh_mp3_dur": 167.55,
    "ref_clips": [
      {
        "speaker": "Dwarkesh Patel (德瓦凯什·帕特尔)",
        "meta": "97.2–105.8s · 54.9 dB SNR · 1-clip ref",
        "wav": "assets/real3_showcase/01_dwarkesh_ai/ref_dwarkesh_patel.wav"
      },
      {
        "speaker": "Ege Erdil (埃格·埃尔迪尔)",
        "meta": "45.9–54.4s · 31.2 dB SNR · 1-clip ref",
        "wav": "assets/real3_showcase/01_dwarkesh_ai/ref_ege_erdil.wav"
      },
      {
        "speaker": "Daniel Kokotajlo (丹尼尔·科科塔伊洛)",
        "meta": "144.3–152.8s · 40.8 dB SNR · 1-clip ref",
        "wav": "assets/real3_showcase/01_dwarkesh_ai/ref_daniel_kokotajlo.wav"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Dwarkesh Patel",
        "en": "Today I'm joined by Ege Erdil and Daniel Kokotajlo. Ege is a researcher at Google DeepMind. Daniel is one of the authors at the AI Futures Project, which published AI 2027 and AI 2040. I wouldn't call this exactly a debate because I hope it'll be more a discussion, but there is a set of key disagreements you guys have, which leads one of you, Daniel, to believe that AI is likely to kill us all within the next few years. And Ege, you believe that will not happen. I feel like a big crux in this conversation is just timelines. How soon do you expect extreme super intelligence? Ege, I feel like, I don't know, I've articulated and Paul has articulated in the last episode why there could be extreme super intelligence soon. Why do you think that's unlikely?",
        "zh": "今天请到了两位嘉宾，埃格·埃尔迪尔和丹尼尔·科科塔伊洛。埃格是谷歌DeepMind的研究员，丹尼尔是AI未来项目的作者之一，他们发过《AI 2027》和《AI 2040》。我不太想把这场对话叫辩论，更希望是讨论，但你们俩确实有一些核心分歧，导致丹尼尔认为AI很可能在未来几年内把我们都干掉，而埃格你觉得这不会发生。我觉得这场对话最大的关键点就是时间线：极端超级智能到底多快会来？埃格，我记得上一期我和保罗都聊过，为什么极端超级智能可能很快出现。你为什么觉得这不太可能？",
        "en_start": 0.17,
        "en_end": 43.84,
        "zh_start": 0.0,
        "zh_end": 41.67
      },
      {
        "idx": 2,
        "speaker": "Ege Erdil",
        "en": "I think the main things I'm skeptical about are, the main difference between me and Daniel and also I think between me and Paul is just How much do you believe in the software-only singularity? It is this idea that you have fixed pool of computes, roughly fixed amount of data that is at least not synthetic. And then what happens is that you get better AIs. Those AIs are able to use that pool of resources way more efficiently to make progress on AI research. And you get this feedback loop that at least goes for many orders of magnitude before it fizzles out. And then that improvement is so big that you get, I don't know, 10 years of progress in like six months or whatever, something like this. And I think the evidence we have is not sufficient to give like high credence on that. Like I think maybe that's like, I don't know, 10 to 20% likely of happening over the next three years. And I think that's probably the biggest disagreement where like Daniel thinks that's like over 50% likely.",
        "zh": "我主要怀疑的地方，也是我和丹尼尔、还有我和保罗之间最大的分歧，其实就是你有多相信“纯软件奇点”这件事。这个想法说的是，你手里有一批基本固定的算力，还有一批至少不是合成出来的数据，量也大致固定。然后你做出了更强的AI，这些AI能用同样的资源，效率高得多地去推进AI研究。接着就形成一个反馈循环，在它慢慢熄火之前，至少能往上冲好几个数量级。这个提升幅度特别大，可能相当于十年进展被压缩到六个月里，类似这种感觉。我觉得现在手上的证据，还不足以让我对这件事给出很高的概率。我可能觉得未来三年里发生的概率是10%到20%。这大概就是我们最大的分歧点，因为丹尼尔觉得这个概率超过50%。",
        "en_start": 43.9,
        "en_end": 97.2,
        "zh_start": 42.15,
        "zh_end": 94.04
      },
      {
        "idx": 3,
        "speaker": "Dwarkesh Patel",
        "en": "So why do you think it's more than 50% likely that there will be extreme super intelligence within the next few years? Whereas Ege thinks that's, I don't know, 10 to 20% likely.",
        "zh": "那你为什么觉得未来几年内出现极端超级智能的概率超过50%？埃格觉得这个概率只有10%到20%。",
        "en_start": 97.25,
        "en_end": 108.82,
        "zh_start": 94.52,
        "zh_end": 103.85
      },
      {
        "idx": 4,
        "speaker": "Daniel Kokotajlo",
        "en": "Yeah. So first of all, I don't think that probably we will all be dead in a couple of years. The thing I would say is unless we substantially slow down the AI companies, then probably we will lose control and there will be misaligned AIs running the show in a couple of years. But it seems like we're getting close to fully automating the AI research process. That would be the main claim. And how close? Seems like it's going to happen in 2027. Maybe not. Maybe 2028, maybe 2029. I'd say it was slightly more likely than that in 2027. And then I think that once you'd have fully automated the research process, probably things will accelerate. I do think that more likely than not, they will accelerate a lot, as Ege was describing. We think there's some uncertainty there. And so then I think that a lot of the limitations of current AI systems, such as the data inefficiency or whatever, will sort of melt away relatively quickly as progress accelerates dramatically. And you'll end up with AIs that are able to sort of flexibly learn quickly from all sorts of experience. You might call them like top expert dominating AIs, perhaps. I think top expert dominating AIs are effectively super intelligence as far as I'm concerned.",
        "zh": "首先我想说，我并不觉得过两年我们大概率就全完蛋了。我更想说的是，除非我们能大幅拖慢这些AI公司的脚步，否则过个两三年，我们很可能就会失去控制，到时候就是一群失对齐的AI在主导局面。但现在看起来，我们离把AI研究流程完全自动化已经非常近了。这是我最核心的判断。那到底有多近？感觉2027年就会发生。也可能不是，也许2028、2029年。我会说2027年实现的概率稍微高一点。然后我认为，一旦研究流程被完全自动化，事情大概率会加速。而且我确实觉得，更可能的情况是它会像埃格描述的那样，加速得非常猛。当然这里头也有不确定性。接着我认为，当前AI系统的很多短板，比如数据利用效率低之类的，随着进展急剧加速，会相对很快地被消解掉。最后你会得到一批AI，它们能灵活地从各种经验里快速学习。你或许可以把它们叫作“全面碾压顶级专家”的AI。在我看来，这种全面碾压顶级专家的AI，实际上就已经是超级智能了。",
        "en_start": 108.89,
        "en_end": 187.47,
        "zh_start": 104.33,
        "zh_end": 167.55
      }
    ]
  },
  {
    "id": "02_planet_money",
    "badge": "商业与金融 · NPR Planet Money",
    "domain": "Capitalism & Value Investing Banter (2 Co-Hosts)",
    "source_url": "https://www.npr.org/2026/12/04/nx-s1-6065758/warren-buffett-geico-berkshire-hathaway",
    "metrics": {
      "ttfa": "~10–12s target (8 GiB RAM, 4 CPU)",
      "turns": "8 turns · Jeff Guo & Nick Fountain",
      "mode": "v1.3 (No-SeedVC) · DeepSeek-V4-Pro + Multi-Ref Qwen3-TTS (EOS Guard) + Broadcast Leveler + HTDemucs BGM",
      "notes": "Turn CER 0.77% · 45 natural breaths · 0 stalls >0.85s · Music (HTDemucs v4 8.4% + WSOLA) & Dry toggle"
    },
    "wav_note": "24 kHz mono uncompressed WAV (NPR Planet Money excerpt)",
    "full_mp3": null,
    "en_title": "How Warren Buffett Actually Got Rich (NPR Planet Money)",
    "zh_title": "巴菲特致富密码：三笔交易看懂资本逻辑",
    "speakers": [
      "Jeff Guo",
      "Nick Fountain"
    ],
    "cover": "assets/real3_showcase/02_planet_money/cover.png",
    "en_wav": "assets/real3_showcase/02_planet_money/initial_en.wav",
    "zh_wav": "assets/real3_showcase/02_planet_money/translated_zh.wav",
    "zh_mp3": "assets/real3_showcase/02_planet_money/translated_zh.mp3",
    "zh_dry_wav": "assets/real3_showcase/02_planet_money/translated_zh_dry.wav",
    "zh_dry_mp3": "assets/real3_showcase/02_planet_money/translated_zh_dry.mp3",
    "en_wav_dur": 164.8,
    "zh_wav_dur": 158.11,
    "zh_mp3_dur": 158.11,
    "ref_clips": [
      {
        "speaker": "Jeff Guo (杰夫·郭)",
        "meta": "75.6–84.1s · 33.7 dB SNR · 1-clip ref",
        "wav": "assets/real3_showcase/02_planet_money/ref_jeff_guo.wav"
      },
      {
        "speaker": "Nick Fountain (尼克·方丹)",
        "meta": "90.6–99.1s · 35.1 dB SNR · 1-clip ref",
        "wav": "assets/real3_showcase/02_planet_money/ref_nick_fountain.wav"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Jeff Guo",
        "en": "Hello and welcome to Planet Money. I'm Jeff Guo.",
        "zh": "大家好，欢迎收听《金钱星球》，我是杰夫·郭。",
        "en_start": 0.0,
        "en_end": 2.0,
        "zh_start": 0.0,
        "zh_end": 3.31
      },
      {
        "idx": 2,
        "speaker": "Nick Fountain",
        "en": "And I'm Nick Fountain. Today on the show, we're going to look at three quintessential deals that Warren Buffett made because beyond the Midwestern charm and sausage McMuffins, Buffett was, at the end of the day, a man of deals.",
        "zh": "我是尼克·方丹。今天这期节目，咱们来看看沃伦·巴菲特做过的三笔特别典型的交易。因为抛开他那股中西部魅力和爱吃猪柳麦满分不谈，说到底，巴菲特骨子里就是个做交易的人。",
        "en_start": 2.24,
        "en_end": 14.6,
        "zh_start": 3.79,
        "zh_end": 19.05
      },
      {
        "idx": 3,
        "speaker": "Jeff Guo",
        "en": "And from his deals, you can learn not only what made him so filthy rich, but also how capitalism and capital markets work. So today we are looking at the three deals that explain Warren Buffett and capitalism itself. And the first deal that we're going to talk about, it clears up a little misconception that's lodged in the lore of Warren Buffett. Because the Warren Buffett that is remembered today was all about investing in companies for the long term, picking good solid companies with long-term value, buying and holding. But in the beginning, a lot of the deals Buffett was making, he was just trying to make a quick buck.",
        "zh": "从他的这些交易里，你不仅能搞明白他为什么能富得流油，还能看懂资本主义和资本市场到底是怎么运转的。所以今天咱们就通过三笔交易，来把巴菲特这个人，还有资本主义本身，给讲透。先说第一笔交易，它其实能澄清一个关于巴菲特传说里的小误解。因为现在大家记住的巴菲特，都是长期投资公司那一套，挑那些基本面扎实、有长期价值的公司，买了就拿着不动。可一开始，巴菲特做的很多交易，其实就是想赶紧赚点快钱。",
        "en_start": 14.6,
        "en_end": 56.17,
        "zh_start": 19.53,
        "zh_end": 54.08
      },
      {
        "idx": 4,
        "speaker": "Nick Fountain",
        "en": "Yes. Some backstory before we get to that first deal. Little Warren was a hustler from day one. He was born in Omaha during the Great Depression. And you know how every old-timey guy has a story of their first paper route? Buffett had five paper routes simultaneously. He was that kid.",
        "zh": "没错。不过在聊第一笔交易之前，咱先交代点背景。小巴菲特打小就是个特别能折腾的人。他出生在大萧条时期的奥马哈。你发现没有，每个上了年纪的人都会讲自己小时候送报纸的故事，对吧？巴菲特呢，同时干了五条送报线路。他就是那种孩子。",
        "en_start": 56.43,
        "en_end": 75.59,
        "zh_start": 54.56,
        "zh_end": 74.83
      },
      {
        "idx": 5,
        "speaker": "Jeff Guo",
        "en": "Yeah, little Warren Buffett started making so much money delivering newspapers that at the tender age of 14, he had to file a tax return. Where, of course, he made sure to deduct the cost of maintaining his bicycle. Because, you know, that was his business expense.",
        "zh": "可不是嘛，小巴菲特送报纸挣得实在太多了，才14岁就得去报税。报税的时候，他还特意把保养自行车的钱给扣掉了。毕竟那车就是他的营业成本啊。",
        "en_start": 75.59,
        "en_end": 90.35,
        "zh_start": 75.31,
        "zh_end": 87.12
      },
      {
        "idx": 6,
        "speaker": "Nick Fountain",
        "en": "Naturally. But where he really started to shine was in his early 20s, when he moved to New York City to study with his hero, Benjamin Graham. Graham taught at Columbia Business School. And he had written a book that Buffett read as if it was his Bible. One of Buffett's roommates said, quote, it was almost like he had found a god.",
        "zh": "那当然。不过真正让他开始发光的，是他二十出头那会儿。他搬到纽约，去跟他心目中的偶像本杰明·格雷厄姆学习。格雷厄姆在哥伦比亚商学院教书，还写过一本书，巴菲特简直把那本书当《圣经》一样读。巴菲特的一个室友说过，那感觉就像他找到了神一样。",
        "en_start": 90.63,
        "en_end": 111.39,
        "zh_start": 87.6,
        "zh_end": 108.16
      },
      {
        "idx": 7,
        "speaker": "Jeff Guo",
        "en": "Now, Graham's book was called The Intelligent Investor. And the big message was that intelligent investors need to look at a company's financials, look at how much money the company was making, look at how much the offices and equipment was worth. Which sounds so obvious, right? But at the time, this advice wasn't so obvious.",
        "zh": "格雷厄姆那本书叫《聪明的投资者》。书里最核心的一句话就是：聪明的投资者得去看一家公司的财务数据，看它到底赚多少钱，看它的办公室、设备这些家底值多少。听起来是不是特别理所当然？可在那个年代，这套说法还真没多少人当回事。",
        "en_start": 111.53,
        "en_end": 131.27,
        "zh_start": 108.64,
        "zh_end": 127.01
      },
      {
        "idx": 8,
        "speaker": "Nick Fountain",
        "en": "Yeah, in the 1940s, when Graham wrote the book, a lot of investors were kind of picking stocks based on vibes and hype, treating the stock market like it was astrology or like betting at a casino. But Graham was a big proponent of just looking at a company's books, its balance sheets. And one thing he taught his students, including Buffett, was that if you searched long enough and poured over financial statements hard enough, you could find these screaming hot deals where a company was worth way more than what it was selling for.",
        "zh": "是啊，上世纪40年代格雷厄姆写这本书的时候，很多投资人挑股票基本靠感觉、靠热度，把股市当成星座运势或者赌场下注一样。但格雷厄姆特别推崇老老实实翻公司的账本、看资产负债表。他教给学生，包括巴菲特在内，最重要的一招就是：只要你肯花时间下功夫，把财务报表一页页啃透，就能挖到那种特别离谱的便宜货——公司实际值多少钱，远远高出它在市场上的卖价。",
        "en_start": 131.73,
        "en_end": 164.49,
        "zh_start": 127.49,
        "zh_end": 158.11
      }
    ]
  },
  {
    "id": "03_99pi_design",
    "badge": "设计与历史 · 99% Invisible",
    "domain": "Industrial Design & Energy History Documentary (3 Voices)",
    "source_url": "https://99percentinvisible.org/?p=48717",
    "metrics": {
      "ttfa": "~10–12s target (8 GiB RAM, 4 CPU)",
      "turns": "21 turns · Roman Mars & Bill McKibben & Jimmy Carter",
      "mode": "v1.3 (No-SeedVC) · DeepSeek-V4-Pro + Multi-Ref Qwen3-TTS (EOS Guard) + Broadcast Leveler + HTDemucs BGM",
      "notes": "Turn CER 1.08% · 65 natural breaths · 1 stalls >0.85s · Music (HTDemucs v4 24.6% + WSOLA) & Dry toggle"
    },
    "wav_note": "24 kHz mono uncompressed WAV (99% Invisible excerpt)",
    "full_mp3": null,
    "en_title": "White House Solar Panels (100 Objects) (99% Invisible)",
    "zh_title": "白宫屋顶上的太阳能板：一条未走的路",
    "speakers": [
      "Roman Mars",
      "Bill McKibben",
      "Jimmy Carter"
    ],
    "cover": "assets/real3_showcase/03_99pi_design/cover.png",
    "en_wav": "assets/real3_showcase/03_99pi_design/initial_en.wav",
    "zh_wav": "assets/real3_showcase/03_99pi_design/translated_zh.wav",
    "zh_mp3": "assets/real3_showcase/03_99pi_design/translated_zh.mp3",
    "zh_dry_wav": "assets/real3_showcase/03_99pi_design/translated_zh_dry.wav",
    "zh_dry_mp3": "assets/real3_showcase/03_99pi_design/translated_zh_dry.mp3",
    "en_wav_dur": 208.0,
    "zh_wav_dur": 184.77,
    "zh_mp3_dur": 184.77,
    "ref_clips": [
      {
        "speaker": "Roman Mars (罗曼·马尔斯)",
        "meta": "113.5–118.4s · 27.3 dB SNR · 3-clip ref",
        "wav": "assets/real3_showcase/03_99pi_design/ref_roman_mars.wav"
      },
      {
        "speaker": "Bill McKibben (比尔·麦吉本)",
        "meta": "118.4–126.9s · 38.4 dB SNR · 1-clip ref",
        "wav": "assets/real3_showcase/03_99pi_design/ref_bill_mckibben.wav"
      },
      {
        "speaker": "Jimmy Carter (吉米·卡特)",
        "meta": "77.9–85.5s · 39.2 dB SNR · 2-clip ref",
        "wav": "assets/real3_showcase/03_99pi_design/ref_jimmy_carter.wav"
      }
    ],
    "turns": [
      {
        "idx": 1,
        "speaker": "Roman Mars",
        "en": "It's June 1979, a pleasantly warm, but by no means hot, summer's day in the nation's capital. And Jimmy Carter, the 39th President of the United States, is standing on the roof of the West Wing of the White House in a crisp Navy suit, surrounded by a scrum of reporters. Behind him are four rows of giant black glass boards glinting in the D.C. sunshine. Solar panels.",
        "zh": "那是1979年6月，华盛顿正值初夏，天气暖和舒服，但远没到热的地步。美国第39任总统吉米·卡特站在白宫西翼的屋顶上，穿着一身笔挺的海军蓝西装，身边围着一大群记者。他身后是四排巨大的黑色玻璃板，在华盛顿的阳光下闪闪发亮。那就是太阳能板。",
        "en_start": 0.0,
        "en_end": 29.86,
        "zh_start": 0.0,
        "zh_end": 22.67
      },
      {
        "idx": 2,
        "speaker": "Bill McKibben",
        "en": "Carter was an engineer. He had spent his military career running nuclear reactors on Navy submarines.",
        "zh": "卡特本身就是个工程师。他在海军服役那会儿，干的就是在潜艇上管理核反应堆的活儿。",
        "en_start": 30.62,
        "en_end": 38.26,
        "zh_start": 23.15,
        "zh_end": 31.01
      },
      {
        "idx": 3,
        "speaker": "Roman Mars",
        "en": "This is journalist-turned-environmental activist Bill McKibben.",
        "zh": "这位是比尔·麦吉本，以前是记者，后来成了环保活动家。",
        "en_start": 38.94,
        "en_end": 42.24,
        "zh_start": 31.49,
        "zh_end": 36.71
      },
      {
        "idx": 4,
        "speaker": "Bill McKibben",
        "en": "He had a serious understanding of technology and thought a lot about energy. He had to.",
        "zh": "他对技术有很深的理解，在能源问题上也想得特别多。没办法，他必须得想。",
        "en_start": 42.48,
        "en_end": 48.6,
        "zh_start": 37.19,
        "zh_end": 44.42
      },
      {
        "idx": 5,
        "speaker": "Roman Mars",
        "en": "In the wake of two devastating oil shocks, oil prices were sky-high. And for America, which was consuming about a third of the world's oil supply at the time, this was a big problem.",
        "zh": "接连两次严重的石油危机之后，油价一路飙到天上。而当时的美国，消耗着全球差不多三分之一的石油供应，这问题可就大了。",
        "en_start": 48.96,
        "en_end": 59.78,
        "zh_start": 44.9,
        "zh_end": 55.55
      },
      {
        "idx": 6,
        "speaker": "Jimmy Carter",
        "en": "Today, in directly harnessing the power of the sun, we are taking the energy that God gave us, the most renewable energy that we will ever see, and using it to replace our dwindling supplies of fossil fuels.",
        "zh": "今天，我们直接利用太阳的能量，就是在用上天赐予我们的、我们所能见到的最可再生的能源，来替代我们日益枯竭的化石燃料。",
        "en_start": 59.78,
        "en_end": 73.88,
        "zh_start": 56.03,
        "zh_end": 66.8
      },
      {
        "idx": 7,
        "speaker": "Roman Mars",
        "en": "Solar panels, Carter said, could be the solution.",
        "zh": "卡特说，太阳能板也许就是出路。",
        "en_start": 74.56,
        "en_end": 77.94,
        "zh_start": 67.28,
        "zh_end": 70.0
      },
      {
        "idx": 8,
        "speaker": "Jimmy Carter",
        "en": "There is no longer any question that solar energy is both feasible and also cost-effective.",
        "zh": "太阳能既可行又划算，这一点已经没有任何疑问了。",
        "en_start": 77.94,
        "en_end": 85.52,
        "zh_start": 70.48,
        "zh_end": 75.11
      },
      {
        "idx": 9,
        "speaker": "Roman Mars",
        "en": "After all, this was our own technology.",
        "zh": "说到底，这本来就是我们自己的技术。",
        "en_start": 86.28,
        "en_end": 88.7,
        "zh_start": 75.59,
        "zh_end": 78.29
      },
      {
        "idx": 10,
        "speaker": "Bill McKibben",
        "en": "Solar power had been invented in the U.S., the first modern solar cell, 1954, at Bell Labs in New Jersey. And there have been a fair number of hippies kind of pioneering solar power in the 70s.",
        "zh": "太阳能技术其实最早就是在美国搞出来的，第一块现代太阳能电池，1954年在新泽西的贝尔实验室诞生。到了七十年代，还有不少嬉皮士在那边自己捣鼓太阳能，算是开路先锋。",
        "en_start": 89.36,
        "en_end": 106.06,
        "zh_start": 78.77,
        "zh_end": 93.16
      },
      {
        "idx": 11,
        "speaker": "Roman Mars",
        "en": "But Jimmy Carter's panels weren't the kind you'd be familiar with now.",
        "zh": "可吉米·卡特当年装的那些板子，跟咱们现在熟悉的太阳能板完全不是一回事。",
        "en_start": 106.66,
        "en_end": 110.16,
        "zh_start": 93.64,
        "zh_end": 99.67
      },
      {
        "idx": 12,
        "speaker": "Bill McKibben",
        "en": "These were not photovoltaic panels.",
        "zh": "这些并不是光伏板。",
        "en_start": 110.46,
        "en_end": 113.14,
        "zh_start": 100.15,
        "zh_end": 101.88
      },
      {
        "idx": 13,
        "speaker": "Roman Mars",
        "en": "The kind used to generate electricity. This technology was a little more rudimentary.",
        "zh": "不是现在用来发电的那种。当时的技术还要更原始一些。",
        "en_start": 113.54,
        "en_end": 118.42,
        "zh_start": 102.36,
        "zh_end": 106.68
      },
      {
        "idx": 14,
        "speaker": "Bill McKibben",
        "en": "These are solar hot water panels. Pretty simple technology that just runs water through a window pane with a black background and heats it up.",
        "zh": "这些是太阳能热水板。原理很简单，就是让水流过一块带黑色背板的玻璃面板，把水加热。",
        "en_start": 118.42,
        "en_end": 129.86,
        "zh_start": 107.16,
        "zh_end": 115.86
      },
      {
        "idx": 15,
        "speaker": "Roman Mars",
        "en": "But they worked.",
        "zh": "可它们确实管用。",
        "en_start": 130.14,
        "en_end": 131.8,
        "zh_start": 116.34,
        "zh_end": 117.61
      },
      {
        "idx": 16,
        "speaker": "Bill McKibben",
        "en": "They're incredibly effective at providing hot water. They work great. This was what the future was going to look like.",
        "zh": "它们烧热水效率高得惊人，特别好用。当时大家都觉得，未来就该是这个样子。",
        "en_start": 132.04,
        "en_end": 139.56,
        "zh_start": 118.09,
        "zh_end": 125.1
      },
      {
        "idx": 17,
        "speaker": "Roman Mars",
        "en": "And Carter says all this in a speech on the White House roof that day.",
        "zh": "卡特当天就站在白宫屋顶上，把这些话一股脑全说了出来。",
        "en_start": 140.12,
        "en_end": 143.72,
        "zh_start": 125.58,
        "zh_end": 130.41
      },
      {
        "idx": 18,
        "speaker": "Bill McKibben",
        "en": "And he says, a generation from now, this solar heater, this solar panel can either be a curiosity, a museum piece, an example of a road not taken, or it can be just a small part of one of the greatest adventures ever undertaken by the American people.",
        "zh": "他当时说，再过一代人，这个太阳能热水器、这块太阳能板，要么就成了一件稀罕玩意儿、一件博物馆里的展品，证明我们曾经有一条路没走下去；要么，它就能成为美国人民有史以来最伟大探索里的一小块拼图。",
        "en_start": 143.72,
        "en_end": 165.94,
        "zh_start": 130.89,
        "zh_end": 147.52
      },
      {
        "idx": 19,
        "speaker": "Roman Mars",
        "en": "But the panels didn't even last a generation.",
        "zh": "可这些板子连一代人都没撑过去。",
        "en_start": 166.34,
        "en_end": 171.94,
        "zh_start": 148.0,
        "zh_end": 150.62
      },
      {
        "idx": 20,
        "speaker": "Bill McKibben",
        "en": "No, he was literally right that they were, within 20 years, a museum piece.",
        "zh": "可不嘛，他这话说得一点没错，也就二十年工夫，这些板子真就进了博物馆。",
        "en_start": 171.94,
        "en_end": 178.38,
        "zh_start": 151.1,
        "zh_end": 158.39
      },
      {
        "idx": 21,
        "speaker": "Roman Mars",
        "en": "That speech would turn out to be incredibly prophetic. Those 32 solar panels would become all but one of the things he said they might. A curiosity, a museum piece, and one of our nation's most potent and enduring symbols of a road not taken. They were not, at least not yet, a part of a great adventure. Our question in this episode, and it's kind of a big one, is why?",
        "zh": "这番话后来被证明简直像预言一样准。那32块太阳能板，几乎应验了他说的每一种可能：成了个稀罕物件，进了博物馆，也成了这个国家最有力、最持久的象征之一，代表一条没走下去的路。只不过，至少到现在为止，它们还没能成为那场伟大探索的一部分。我们这期节目想问的问题，其实挺大的，就是：为什么？",
        "en_start": 182.05,
        "en_end": 207.47,
        "zh_start": 158.87,
        "zh_end": 184.77
      }
    ]
  }
];
