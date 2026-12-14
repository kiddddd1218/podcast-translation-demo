window.CASTING_DATA = {
  "version": "v1.5_casting_4x2",
  "options": [
    {
      "opt_id": "a1_a60",
      "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
      "tier_id": "tier_a_voxcpm2",
      "alpha": 0.6
    },
    {
      "opt_id": "a2_a60",
      "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
      "tier_id": "tier_a_aishell3",
      "alpha": 0.6
    },
    {
      "opt_id": "c_a50",
      "label": "Cast C · Tier C (Real Podcast, α=0.50)",
      "tier_id": "tier_c_podcast",
      "alpha": 0.5
    },
    {
      "opt_id": "c_a65",
      "label": "Cast D · Tier C (Real Podcast, α=0.65)",
      "tier_id": "tier_c_podcast",
      "alpha": 0.65
    }
  ],
  "shows": [
    {
      "code": "B2",
      "slug": "b2_all_in_jensen",
      "genre_id": "finance_biz",
      "genre_zh": "商业",
      "series": "All-In Podcast",
      "ep_title": "Jensen Huang: The Doomer Hoax, Superintelligence Is Here",
      "default_tier": "tier_a_aishell3",
      "default_alpha": 0.65,
      "en_audio": "assets/b2_all_in_jensen/en_excerpt.mp3",
      "excerpt_dur_s": 25.8,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 133.9
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 104.7
        },
        "SPEAKER_02": {
          "gender": "M",
          "f0_hz": 164.8
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_00",
          "en": "Yeah, we've heard these. Half of white-collar jobs would be gone next year.",
          "zh": "对，我们早就听过这类说法了——据说明年有一半的白领岗位都会消失。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_01",
          "en": "The jobs apocalypse, yeah.",
          "zh": "没错，这就是所谓的“就业大危机”。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_02",
          "en": "We have to take accountability. We have to take account for all of the stupid predictions that were made. Right. Somebody has to take... Yeah. And so we ought to just keep track of all that. And of course, people do. And remind us that those predictions are inconsistent",
          "zh": "我们总得为此负责。那些荒谬的预测，我们都得给出交代。对吧？总得有人来承担这个责任……没错。所以我们应该把所有这些预测都记录下来。当然，现在也确实有人在这么做，他们会不断提醒我们，那些预测根本站不住脚。"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/b2_all_in_jensen/a1_a60.mp3",
          "metrics": {
            "slug": "b2_all_in_jensen",
            "code": "B2",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 25.4,
            "gen_s": 81.4,
            "pesq": 3.536,
            "sisdr": 21.6,
            "cos_en": 0.238,
            "cos_donor": 0.564,
            "max_cos_donor": 0.669,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 92.8,
              "source": "资深投资人男嘉宾"
            },
            "SPEAKER_01": {
              "donor_id": "finance_biz__host_m",
              "f0_hz": 88.88,
              "source": "商业分析男主播"
            },
            "SPEAKER_02": {
              "donor_id": "doc_story__guest_m",
              "f0_hz": 149.32,
              "source": "田野调查记者男嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/b2_all_in_jensen/a2_a60.mp3",
          "metrics": {
            "slug": "b2_all_in_jensen",
            "code": "B2",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 28.7,
            "gen_s": 61.2,
            "pesq": 3.994,
            "sisdr": 27.6,
            "cos_en": 0.311,
            "cos_donor": 0.259,
            "max_cos_donor": 0.298,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 133.52,
              "source": "AISHELL-3 SSB0631 (south, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "finance_biz__host_m",
              "f0_hz": 111.78,
              "source": "AISHELL-3 SSB1383 (south, age B)"
            },
            "SPEAKER_02": {
              "donor_id": "news_affairs__host_m",
              "f0_hz": 149.87,
              "source": "AISHELL-3 SSB0273 (north, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/b2_all_in_jensen/c_a50.mp3",
          "metrics": {
            "slug": "b2_all_in_jensen",
            "code": "B2",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 25.9,
            "gen_s": 65.8,
            "pesq": 3.88,
            "sisdr": 27.0,
            "cos_en": 0.428,
            "cos_donor": 0.33,
            "max_cos_donor": 0.52,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 154.71,
              "source": "疯投圈 (solo @54.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "finance_biz__host_m",
              "f0_hz": 115.38,
              "source": "疯投圈 (solo @78.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "news_affairs__guest_m",
              "f0_hz": 157.6,
              "source": "半拿铁 | 商业沉浮录 (solo @114.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/b2_all_in_jensen/c_a65.mp3",
          "metrics": {
            "slug": "b2_all_in_jensen",
            "code": "B2",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 25.5,
            "gen_s": 63.3,
            "pesq": 3.814,
            "sisdr": 26.3,
            "cos_en": 0.43,
            "cos_donor": 0.26,
            "max_cos_donor": 0.502,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 154.71,
              "source": "疯投圈 (solo @54.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "finance_biz__host_m",
              "f0_hz": 115.38,
              "source": "疯投圈 (solo @78.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "news_affairs__guest_m",
              "f0_hz": 157.6,
              "source": "半拿铁 | 商业沉浮录 (solo @114.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "B4",
      "slug": "b4_mfm_pieter_levels",
      "genre_id": "finance_biz",
      "genre_zh": "商业",
      "series": "My First Million",
      "ep_title": "Pieter Levels: Making $2.7M A Year With No Employees",
      "default_tier": "tier_a_aishell3",
      "default_alpha": 0.65,
      "en_audio": "assets/b4_mfm_pieter_levels/en_excerpt.mp3",
      "excerpt_dur_s": 25.9,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 137.8
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 112.6
        },
        "SPEAKER_02": {
          "gender": "M",
          "f0_hz": 177.5
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_01",
          "en": "So you do a few things that are interesting. The first thing is I think you're the only full time employee, right? And you use a team of contractors. And second of all, you have this weird personality that's very embedded in everything you do. So that's kind of like my big intro of what you do.",
          "zh": "你做的事情还挺有意思的。首先，据我所知你是这家公司唯一的正式员工，对吧？其余的工作都是靠一队外包人员来完成的。其次，你的个性很有特色，而且深深渗透在你做的每一件事里。以上大概就是我对你工作内容的一个简要介绍了。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "I could see a website and I could know you built it without you having an about page, which is kind of the ultimate compliment. It looks kind of clunky, right?",
          "zh": "光看那个网站，就算没有“关于我们”页面，我也能立刻看出这是你亲手打造的——这可真是最高的赞誉了。不过看起来有点笨重吧？"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_02",
          "en": "It looks a little... No, but it's in a nice way, I guess. Yeah.",
          "zh": "看起来有点……嗯，不过我觉得是那种不错的感觉啦。对啊。"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/b4_mfm_pieter_levels/a1_a60.mp3",
          "metrics": {
            "slug": "b4_mfm_pieter_levels",
            "code": "B4",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 33.1,
            "gen_s": 85.1,
            "pesq": 3.763,
            "sisdr": 27.8,
            "cos_en": 0.277,
            "cos_donor": 0.599,
            "max_cos_donor": 0.67,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 92.8,
              "source": "资深投资人男嘉宾"
            },
            "SPEAKER_01": {
              "donor_id": "news_affairs__guest_m",
              "f0_hz": 100.67,
              "source": "资深时事评论员男嘉宾"
            },
            "SPEAKER_02": {
              "donor_id": "doc_story__guest_m",
              "f0_hz": 149.32,
              "source": "田野调查记者男嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/b4_mfm_pieter_levels/a2_a60.mp3",
          "metrics": {
            "slug": "b4_mfm_pieter_levels",
            "code": "B4",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 35.5,
            "gen_s": 82.9,
            "pesq": 4.07,
            "sisdr": 29.3,
            "cos_en": 0.253,
            "cos_donor": 0.234,
            "max_cos_donor": 0.245,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 133.52,
              "source": "AISHELL-3 SSB0631 (south, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "finance_biz__host_m",
              "f0_hz": 111.78,
              "source": "AISHELL-3 SSB1383 (south, age B)"
            },
            "SPEAKER_02": {
              "donor_id": "news_affairs__host_m",
              "f0_hz": 149.87,
              "source": "AISHELL-3 SSB0273 (north, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/b4_mfm_pieter_levels/c_a50.mp3",
          "metrics": {
            "slug": "b4_mfm_pieter_levels",
            "code": "B4",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 35.7,
            "gen_s": 78.6,
            "pesq": 4.128,
            "sisdr": 28.9,
            "cos_en": 0.207,
            "cos_donor": 0.423,
            "max_cos_donor": 0.537,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 154.71,
              "source": "疯投圈 (solo @54.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "news_affairs__host_m",
              "f0_hz": 151.59,
              "source": "女孩偶像養成中 (solo @18.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "news_affairs__guest_m",
              "f0_hz": 157.6,
              "source": "半拿铁 | 商业沉浮录 (solo @114.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/b4_mfm_pieter_levels/c_a65.mp3",
          "metrics": {
            "slug": "b4_mfm_pieter_levels",
            "code": "B4",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 32.4,
            "gen_s": 74.5,
            "pesq": 4.023,
            "sisdr": 28.8,
            "cos_en": 0.342,
            "cos_donor": 0.164,
            "max_cos_donor": 0.272,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "finance_biz__guest_m",
              "f0_hz": 154.71,
              "source": "疯投圈 (solo @54.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "news_affairs__host_m",
              "f0_hz": 151.59,
              "source": "女孩偶像養成中 (solo @18.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "news_affairs__guest_m",
              "f0_hz": 157.6,
              "source": "半拿铁 | 商业沉浮录 (solo @114.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "T7",
      "slug": "t7_no_priors_ilya",
      "genre_id": "tech_ai",
      "genre_zh": "科技",
      "series": "No Priors",
      "ep_title": "Ilya Sutskever: What is Digital Life?",
      "default_tier": "tier_a_aishell3",
      "default_alpha": 0.65,
      "en_audio": "assets/t7_no_priors_ilya/en_excerpt.mp3",
      "excerpt_dur_s": 25.8,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 132.6
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 114.3
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_00",
          "en": "a vision neural network, a convolutional neural network with many layers,",
          "zh": "一种视觉神经网络，也就是拥有众多层的卷积神经网络。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_01",
          "en": "one that's much, much bigger than anything that's ever been done before, could do something very unprecedented. Because the brain can see and the brain is a large neural network. And we can see quickly so our neurons don't have a lot of time. Then the compute needed, the technical know-how that in fact, we can train such neural networks. And it was not at all widely distributed. Most people in machine learning",
          "zh": "那种规模远远超过以往所有成果的架构，有望实现一些前所未有的突破。因为大脑能够视物，而大脑本身就是一个庞大的神经网络。我们能快速看到事物，这意味着神经元几乎没有时间处理信息。再加上训练这类神经网络所需的计算能力与技术功底，实际上这些在当时还远未得到广泛普及。在机器学习领域的大多数人……"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/t7_no_priors_ilya/a1_a60.mp3",
          "metrics": {
            "slug": "t7_no_priors_ilya",
            "code": "T7",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 27.9,
            "gen_s": 95.5,
            "pesq": 3.679,
            "sisdr": 27.3,
            "cos_en": 0.248,
            "cos_donor": 0.638,
            "max_cos_donor": 0.681,
            "fw_ok": true,
            "nudges": 1
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 129.79,
              "source": "理性极客男主播"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 101.6,
              "source": "资深AI架构师男嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/t7_no_priors_ilya/a2_a60.mp3",
          "metrics": {
            "slug": "t7_no_priors_ilya",
            "code": "T7",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 32.5,
            "gen_s": 72.4,
            "pesq": 3.525,
            "sisdr": 22.4,
            "cos_en": 0.4,
            "cos_donor": 0.369,
            "max_cos_donor": 0.511,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 130.71,
              "source": "AISHELL-3 SSB1831 (south, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 139.8,
              "source": "AISHELL-3 SSB1020 (south, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/t7_no_priors_ilya/c_a50.mp3",
          "metrics": {
            "slug": "t7_no_priors_ilya",
            "code": "T7",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 29.0,
            "gen_s": 66.6,
            "pesq": 3.2,
            "sisdr": 20.6,
            "cos_en": 0.294,
            "cos_donor": 0.423,
            "max_cos_donor": 0.548,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 141.76,
              "source": "tech_ai podcast (f03_e01) (solo @114.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 103.43,
              "source": "What's Next｜科技早知道 (solo @42.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/t7_no_priors_ilya/c_a65.mp3",
          "metrics": {
            "slug": "t7_no_priors_ilya",
            "code": "T7",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 30.1,
            "gen_s": 65.7,
            "pesq": 3.659,
            "sisdr": 24.0,
            "cos_en": 0.366,
            "cos_donor": 0.419,
            "max_cos_donor": 0.454,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 141.76,
              "source": "tech_ai podcast (f03_e01) (solo @114.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 103.43,
              "source": "What's Next｜科技早知道 (solo @42.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "T2",
      "slug": "t2_hard_fork_chips",
      "genre_id": "tech_ai",
      "genre_zh": "科技",
      "series": "Hard Fork",
      "ep_title": "The Chips at the Center of Everything",
      "default_tier": "tier_a_voxcpm2",
      "default_alpha": 0.65,
      "en_audio": "assets/t2_hard_fork_chips/en_excerpt.mp3",
      "excerpt_dur_s": 31.0,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 127.2
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 125.9
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_00",
          "en": "it was just, it's just a very different energy, um, you know, around this, this event that was really, you know, this is just in the background, um, and it was almost forgotten because the focus was so on his Capitol Hill testimony. Gideon, what about you? What has stuck out from you from, um,",
          "zh": "那种氛围完全不一样，嗯，你知道的，围绕这次事件的氛围实在很特别，只不过它一直处于背景之中，几乎被人遗忘了，因为大家的注意力都集中在他在国会山的证词上。吉迪恩，你呢？在你身上，有什么事情让你印象特别深刻吗？"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "Jensen's tour of Washington, DC, and especially from his testimony, you know, live in front of, uh,",
          "zh": "詹森在华盛顿特区的参观之旅，尤其是他当时在……面前进行的现场证词，你懂的。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "in front of the Senate? Well, I mean, this is hardly an original point, but give, you know, Jensen is trained as an electrical engineer. He was a circuit designer. He's...",
          "zh": "在参议院大厅前面？呃，这个观点其实也算不上什么新意，不过你得知道，詹森可是受过电气工程师培训的，他以前是电路设计师，他……"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/t2_hard_fork_chips/a1_a60.mp3",
          "metrics": {
            "slug": "t2_hard_fork_chips",
            "code": "T2",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 36.2,
            "gen_s": 90.7,
            "pesq": 3.826,
            "sisdr": 28.1,
            "cos_en": 0.258,
            "cos_donor": 0.593,
            "max_cos_donor": 0.657,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 129.79,
              "source": "理性极客男主播"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 101.6,
              "source": "资深AI架构师男嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/t2_hard_fork_chips/a2_a60.mp3",
          "metrics": {
            "slug": "t2_hard_fork_chips",
            "code": "T2",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 37.9,
            "gen_s": 92.3,
            "pesq": 3.815,
            "sisdr": 28.0,
            "cos_en": 0.356,
            "cos_donor": 0.264,
            "max_cos_donor": 0.454,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 130.71,
              "source": "AISHELL-3 SSB1831 (south, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 139.8,
              "source": "AISHELL-3 SSB1020 (south, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/t2_hard_fork_chips/c_a50.mp3",
          "metrics": {
            "slug": "t2_hard_fork_chips",
            "code": "T2",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 35.7,
            "gen_s": 83.8,
            "pesq": 3.833,
            "sisdr": 24.7,
            "cos_en": 0.346,
            "cos_donor": 0.457,
            "max_cos_donor": 0.492,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 141.76,
              "source": "tech_ai podcast (f03_e01) (solo @114.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 103.43,
              "source": "What's Next｜科技早知道 (solo @42.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/t2_hard_fork_chips/c_a65.mp3",
          "metrics": {
            "slug": "t2_hard_fork_chips",
            "code": "T2",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 35.5,
            "gen_s": 89.2,
            "pesq": 3.992,
            "sisdr": 27.2,
            "cos_en": 0.387,
            "cos_donor": 0.396,
            "max_cos_donor": 0.471,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "tech_ai__guest_m",
              "f0_hz": 141.76,
              "source": "tech_ai podcast (f03_e01) (solo @114.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "tech_ai__host_m",
              "f0_hz": 103.43,
              "source": "What's Next｜科技早知道 (solo @42.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "S1",
      "slug": "s1_mind_game_curry",
      "genre_id": "sports_lifestyle",
      "genre_zh": "体育",
      "series": "Mind the Game",
      "ep_title": "Stephen Curry (Part 2): The Greatest Shooter of All-Time",
      "default_tier": "tier_c_podcast",
      "default_alpha": 0.65,
      "en_audio": "assets/s1_mind_game_curry/en_excerpt.mp3",
      "excerpt_dur_s": 28.2,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 117.7
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 99.5
        },
        "SPEAKER_02": {
          "gender": "M",
          "f0_hz": 81.9
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_00",
          "en": "It also allows you guys to play with two quote-unquote non-shooters, which in today's league is almost impossible. But because the constant movement, you can play with Loon, you can play with Dre and Draymond's head games. I think this is one of them where he made a bunch of threes and he obviously can do that. But those are classic non-shooters on a scouting report.",
          "zh": "这还能让球队启用两名所谓的“非投篮型球员”打球，而在如今的联盟里，这种配置几乎根本不可能实现。不过得益于他们不停的跑动，球队就能发挥卢纳的特长，同时利用德雷和德雷蒙德的战术意识来牵制对手。我觉得这场比赛就是个典型例子——他投进了好多三分球，显然他完全具备这样的能力。但按常规的球探报告来看，那些人本来就属于典型的非投篮型球员啊。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "And you still can be a highly effective and efficient offense.",
          "zh": "就算如此，他们的进攻依然能够保持极高的效率和杀伤力。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "You couldn't do that if it was just all pick and roll,",
          "zh": "要是一直都是挑传配合的话，你根本做不到那种操作。"
        },
        {
          "idx": 4,
          "speaker": "SPEAKER_02",
          "en": "pick and roll, pick and roll, pick and roll, pick and roll.",
          "zh": "挡拆！又是挡拆！不停地打挡拆啊！"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/s1_mind_game_curry/a1_a60.mp3",
          "metrics": {
            "slug": "s1_mind_game_curry",
            "code": "S1",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 40.7,
            "gen_s": 121.5,
            "pesq": 3.518,
            "sisdr": 22.5,
            "cos_en": 0.325,
            "cos_donor": 0.431,
            "max_cos_donor": 0.581,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 160.97,
              "source": "资深体能教练男嘉宾"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__guest_m",
              "f0_hz": 106.61,
              "source": "脱口秀演员男嘉宾"
            },
            "SPEAKER_02": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 163.98,
              "source": "阳光活力体育男主播"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/s1_mind_game_curry/a2_a60.mp3",
          "metrics": {
            "slug": "s1_mind_game_curry",
            "code": "S1",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 38.2,
            "gen_s": 95.7,
            "pesq": 3.859,
            "sisdr": 25.8,
            "cos_en": 0.274,
            "cos_donor": 0.276,
            "max_cos_donor": 0.359,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 131.4,
              "source": "AISHELL-3 SSB1187 (north, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 164.14,
              "source": "AISHELL-3 SSB1408 (north, age B)"
            },
            "SPEAKER_02": {
              "donor_id": "education_career__guest_m",
              "f0_hz": 99.26,
              "source": "AISHELL-3 SSB0623 (south, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/s1_mind_game_curry/c_a50.mp3",
          "metrics": {
            "slug": "s1_mind_game_curry",
            "code": "S1",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 38.4,
            "gen_s": 92.7,
            "pesq": 3.673,
            "sisdr": 24.1,
            "cos_en": 0.268,
            "cos_donor": 0.503,
            "max_cos_donor": 0.709,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 99.95,
              "source": "新闻酸菜馆 (solo @48.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 99.92,
              "source": "声度游 (solo @12.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "health_psych__guest_m",
              "f0_hz": 96.6,
              "source": "好食課健康聊天室 (solo @54.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/s1_mind_game_curry/c_a65.mp3",
          "metrics": {
            "slug": "s1_mind_game_curry",
            "code": "S1",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 36.9,
            "gen_s": 85.8,
            "pesq": 3.731,
            "sisdr": 25.6,
            "cos_en": 0.337,
            "cos_donor": 0.412,
            "max_cos_donor": 0.513,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 99.95,
              "source": "新闻酸菜馆 (solo @48.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 99.92,
              "source": "声度游 (solo @12.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "health_psych__guest_m",
              "f0_hz": 96.6,
              "source": "好食課健康聊天室 (solo @54.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "S4",
      "slug": "s4_rest_football_vvd",
      "genre_id": "sports_lifestyle",
      "genre_zh": "体育",
      "series": "The Rest Is Football",
      "ep_title": "VIRGIL VAN DIJK",
      "default_tier": "tier_c_podcast",
      "default_alpha": 0.65,
      "en_audio": "assets/s4_rest_football_vvd/en_excerpt.mp3",
      "excerpt_dur_s": 26.0,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 94.5
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 131.9
        },
        "SPEAKER_02": {
          "gender": "M",
          "f0_hz": 125.7
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_02",
          "en": "You certainly had one. Well, certainly had one after that.",
          "zh": "那次可真是够精彩的，尤其是之后的那次，绝对堪称经典。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "And after I had my growth spurt, after I got over a little bit of knee problems back then, things started to develop and went quite well. I became the captain of the last team before he turned senior and I made the step up north to FC Groningen and things only went good that way. Yeah.",
          "zh": "等我那阵个子猛涨，也彻底克服了当初的膝盖问题之后，我的职业生涯就一路顺遂起来。在他升入成年队之前，我就已经当上了那支队伍的队长，随后还转会到了北部的格罗宁根足球俱乐部，从那以后一切都越办越好，对啊。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "Started to make progress. You had an illness though,",
          "zh": "情况开始有了起色。不过你之前还生病过啊。"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/s4_rest_football_vvd/a1_a60.mp3",
          "metrics": {
            "slug": "s4_rest_football_vvd",
            "code": "S4",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 26.4,
            "gen_s": 63.3,
            "pesq": 4.039,
            "sisdr": 29.1,
            "cos_en": 0.196,
            "cos_donor": 0.48,
            "max_cos_donor": 0.507,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 160.97,
              "source": "资深体能教练男嘉宾"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 163.98,
              "source": "阳光活力体育男主播"
            },
            "SPEAKER_02": {
              "donor_id": "health_psych__guest_m",
              "f0_hz": 135.63,
              "source": "临床医生男嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/s4_rest_football_vvd/a2_a60.mp3",
          "metrics": {
            "slug": "s4_rest_football_vvd",
            "code": "S4",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 26.4,
            "gen_s": 61.6,
            "pesq": 4.027,
            "sisdr": 29.4,
            "cos_en": 0.225,
            "cos_donor": 0.185,
            "max_cos_donor": 0.286,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 131.4,
              "source": "AISHELL-3 SSB1187 (north, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 164.14,
              "source": "AISHELL-3 SSB1408 (north, age B)"
            },
            "SPEAKER_02": {
              "donor_id": "health_psych__guest_m",
              "f0_hz": 129.01,
              "source": "AISHELL-3 SSB0544 (north, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/s4_rest_football_vvd/c_a50.mp3",
          "metrics": {
            "slug": "s4_rest_football_vvd",
            "code": "S4",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 25.2,
            "gen_s": 40.3,
            "pesq": 3.991,
            "sisdr": 26.9,
            "cos_en": 0.269,
            "cos_donor": 0.573,
            "max_cos_donor": 0.626,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 99.92,
              "source": "声度游 (solo @12.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 99.95,
              "source": "新闻酸菜馆 (solo @48.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 130.41,
              "source": "信号早报 · 每日双人 AI 财经科技播客 (solo @48.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/s4_rest_football_vvd/c_a65.mp3",
          "metrics": {
            "slug": "s4_rest_football_vvd",
            "code": "S4",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 26.0,
            "gen_s": 43.1,
            "pesq": 4.015,
            "sisdr": 28.3,
            "cos_en": 0.275,
            "cos_donor": 0.42,
            "max_cos_donor": 0.487,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "sports_lifestyle__host_m",
              "f0_hz": 99.92,
              "source": "声度游 (solo @12.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 99.95,
              "source": "新闻酸菜馆 (solo @48.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 130.41,
              "source": "信号早报 · 每日双人 AI 财经科技播客 (solo @48.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "C3",
      "slug": "c3_good_hang_tina_fey",
      "genre_id": "comedy_ent",
      "genre_zh": "搞笑",
      "series": "Good Hang with Amy Poehler",
      "ep_title": "Tina Fey",
      "default_tier": "tier_c_podcast",
      "default_alpha": 0.65,
      "en_audio": "assets/c3_good_hang_tina_fey/en_excerpt.mp3",
      "excerpt_dur_s": 26.0,
      "speakers": {
        "SPEAKER_00": {
          "gender": "F",
          "f0_hz": 247.7
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 110.5
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_00",
          "en": "So I guess my question to you is what would you want to hear her talk about on this podcast or any podcast? She doesn't do a lot of them.",
          "zh": "所以我想问你们的问题是，你们希望在这档播客，或者别的任何播客里，听到她聊点啥？她其实不太常出播客啊。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_01",
          "en": "Her dad was really good at caricatures. So are there any other artistic talents that she got from her dad? Because Tina's good at caricatures too, like drawing. But how do you put that into a question for her?",
          "zh": "她爸可擅长画漫画头像了。那她有没有从她爸那儿继承别的艺术天赋呀？毕竟蒂娜也挺会画漫画头像的，就是画画这块。不过这要怎么编成问题去问她呢？"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/c3_good_hang_tina_fey/a1_a60.mp3",
          "metrics": {
            "slug": "c3_good_hang_tina_fey",
            "code": "C3",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 19.1,
            "gen_s": 77.0,
            "pesq": 3.934,
            "sisdr": 26.9,
            "cos_en": 0.117,
            "cos_donor": 0.504,
            "max_cos_donor": 0.609,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 240.64,
              "source": "机智犀利娱乐女主播"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__guest_m",
              "f0_hz": 106.61,
              "source": "脱口秀演员男嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/c3_good_hang_tina_fey/a2_a60.mp3",
          "metrics": {
            "slug": "c3_good_hang_tina_fey",
            "code": "C3",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 20.2,
            "gen_s": 47.1,
            "pesq": 3.999,
            "sisdr": 28.4,
            "cos_en": 0.143,
            "cos_donor": 0.364,
            "max_cos_donor": 0.416,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 226.8,
              "source": "AISHELL-3 SSB0758 (north, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 142.86,
              "source": "AISHELL-3 SSB1239 (north, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/c3_good_hang_tina_fey/c_a50.mp3",
          "metrics": {
            "slug": "c3_good_hang_tina_fey",
            "code": "C3",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 20.5,
            "gen_s": 51.4,
            "pesq": 4.082,
            "sisdr": 28.2,
            "cos_en": 0.122,
            "cos_donor": 0.588,
            "max_cos_donor": 0.649,
            "fw_ok": true,
            "nudges": 1
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 200.19,
              "source": "新闻酸菜馆 (solo @6.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 130.41,
              "source": "信号早报 · 每日双人 AI 财经科技播客 (solo @48.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/c3_good_hang_tina_fey/c_a65.mp3",
          "metrics": {
            "slug": "c3_good_hang_tina_fey",
            "code": "C3",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 19.3,
            "gen_s": 48.4,
            "pesq": 4.092,
            "sisdr": 28.3,
            "cos_en": 0.184,
            "cos_donor": 0.385,
            "max_cos_donor": 0.434,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 200.19,
              "source": "新闻酸菜馆 (solo @6.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 130.41,
              "source": "信号早报 · 每日双人 AI 财经科技播客 (solo @48.0s)"
            }
          }
        }
      ]
    },
    {
      "code": "C7",
      "slug": "c7_fish_statue_liberty",
      "genre_id": "comedy_ent",
      "genre_zh": "搞笑",
      "series": "No Such Thing As A Fish",
      "ep_title": "No Such Thing As A 3000km Tall Statue Of Liberty",
      "default_tier": "tier_c_podcast",
      "default_alpha": 0.65,
      "en_audio": "assets/c7_fish_statue_liberty/en_excerpt.mp3",
      "excerpt_dur_s": 23.4,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 147.2
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 155.1
        },
        "SPEAKER_02": {
          "gender": "F",
          "f0_hz": 222.5
        },
        "SPEAKER_03": {
          "gender": "F",
          "f0_hz": 312.8
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_03",
          "en": "And I just keep thinking,",
          "zh": "我就一直想着啊，"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_02",
          "en": "is this interview going to mention at any point the fact that perhaps a bit of rebranding might work?",
          "zh": "这期访谈到底会不会提到一个可能性——搞点品牌重塑说不定能行？"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "Another one that's a favourite of mine,",
          "zh": "还有个我超喜欢的。"
        },
        {
          "idx": 4,
          "speaker": "SPEAKER_00",
          "en": "there was a sushi bar in Montreal that got forced to change its name by a judge, a high court judge, because, so the name that they gave it was Fakyo Sushi.",
          "zh": "在蒙特利尔就有家寿司店，居然被高等法院的法官强行逼着改名字，就因为他们当初给店取的名字叫“Fakyo Sushi”。"
        },
        {
          "idx": 5,
          "speaker": "SPEAKER_01",
          "en": "F-U-K-Y-O Sushi.",
          "zh": "去他妈的“F-U-K-Y-O寿司”！"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/c7_fish_statue_liberty/a1_a60.mp3",
          "metrics": {
            "slug": "c7_fish_statue_liberty",
            "code": "C7",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 18.7,
            "gen_s": 41.8,
            "pesq": 3.552,
            "sisdr": 22.8,
            "cos_en": 0.273,
            "cos_donor": 0.402,
            "max_cos_donor": 0.526,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 157.7,
              "source": "松弛幽默喜剧男主播"
            },
            "SPEAKER_01": {
              "donor_id": "sports_lifestyle__guest_m",
              "f0_hz": 160.97,
              "source": "资深体能教练男嘉宾"
            },
            "SPEAKER_02": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 240.64,
              "source": "机智犀利娱乐女主播"
            },
            "SPEAKER_03": {
              "donor_id": "comedy_ent__guest_f",
              "f0_hz": 262.54,
              "source": "ACG与影视吐槽女嘉宾"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/c7_fish_statue_liberty/a2_a60.mp3",
          "metrics": {
            "slug": "c7_fish_statue_liberty",
            "code": "C7",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 19.9,
            "gen_s": 49.1,
            "pesq": 3.229,
            "sisdr": 21.8,
            "cos_en": 0.342,
            "cos_donor": 0.258,
            "max_cos_donor": 0.4,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 142.86,
              "source": "AISHELL-3 SSB1239 (north, age B)"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__guest_m",
              "f0_hz": 152.26,
              "source": "AISHELL-3 SSB1365 (north, age B)"
            },
            "SPEAKER_02": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 226.8,
              "source": "AISHELL-3 SSB0758 (north, age B)"
            },
            "SPEAKER_03": {
              "donor_id": "comedy_ent__guest_f",
              "f0_hz": 214.34,
              "source": "AISHELL-3 SSB0482 (north, age B)"
            }
          }
        },
        {
          "opt_id": "c_a50",
          "label": "Cast C · Tier C (Real Podcast, α=0.50)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.5,
          "audio_rel": "assets/c7_fish_statue_liberty/c_a50.mp3",
          "metrics": {
            "slug": "c7_fish_statue_liberty",
            "code": "C7",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 19.1,
            "gen_s": 36.0,
            "pesq": 3.831,
            "sisdr": 25.3,
            "cos_en": 0.332,
            "cos_donor": 0.455,
            "max_cos_donor": 0.651,
            "fw_ok": true,
            "nudges": 1
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__guest_m",
              "f0_hz": 131.86,
              "source": "篮球经理 (solo @78.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 130.41,
              "source": "信号早报 · 每日双人 AI 财经科技播客 (solo @48.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 200.19,
              "source": "新闻酸菜馆 (solo @6.0s)"
            },
            "SPEAKER_03": {
              "donor_id": "comedy_ent__guest_f",
              "f0_hz": 186.68,
              "source": "有声读物 - Chinese Audiobooks (solo @66.0s)"
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/c7_fish_statue_liberty/c_a65.mp3",
          "metrics": {
            "slug": "c7_fish_statue_liberty",
            "code": "C7",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 20.5,
            "gen_s": 47.2,
            "pesq": 3.892,
            "sisdr": 25.7,
            "cos_en": 0.383,
            "cos_donor": 0.282,
            "max_cos_donor": 0.453,
            "fw_ok": true,
            "nudges": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__guest_m",
              "f0_hz": 131.86,
              "source": "篮球经理 (solo @78.0s)"
            },
            "SPEAKER_01": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 130.41,
              "source": "信号早报 · 每日双人 AI 财经科技播客 (solo @48.0s)"
            },
            "SPEAKER_02": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 200.19,
              "source": "新闻酸菜馆 (solo @6.0s)"
            },
            "SPEAKER_03": {
              "donor_id": "comedy_ent__guest_f",
              "f0_hz": 186.68,
              "source": "有声读物 - Chinese Audiobooks (solo @66.0s)"
            }
          }
        }
      ]
    }
  ]
};
