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
      "cn_title": "黄仁勋：末日论是场骗局，超级智能已来",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "对，这些说法我们都听过。什么明年一半的白领工作就没了。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_01",
          "en": "The jobs apocalypse, yeah.",
          "zh": "就业末日嘛，对。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_02",
          "en": "We have to take accountability. We have to take account for all of the stupid predictions that were made. Right. Somebody has to take... Yeah. And so we ought to just keep track of all that. And of course, people do. And remind us that those predictions are inconsistent",
          "zh": "我们得问责，得为那些荒唐的预测负责。对吧，总得有人担这个责任。所以这些预测我们都该记下来。当然，大家也确实在记。然后提醒我们，这些预测前后根本对不上。"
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
            "dur_s": 18.7,
            "gen_s": 81.8,
            "pesq": 3.724,
            "sisdr": 27.5,
            "cos_en": 0.269,
            "cos_donor": 0.569,
            "max_cos_donor": 0.688,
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
            "dur_s": 19.4,
            "gen_s": 48.1,
            "pesq": 3.998,
            "sisdr": 27.6,
            "cos_en": 0.303,
            "cos_donor": 0.242,
            "max_cos_donor": 0.323,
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
            "dur_s": 18.5,
            "gen_s": 29.6,
            "pesq": 3.92,
            "sisdr": 27.6,
            "cos_en": 0.412,
            "cos_donor": 0.341,
            "max_cos_donor": 0.585,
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
            "dur_s": 18.1,
            "gen_s": 40.6,
            "pesq": 3.864,
            "sisdr": 25.9,
            "cos_en": 0.4,
            "cos_donor": 0.247,
            "max_cos_donor": 0.482,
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
      "cn_title": "一人公司年入270万美元：Pieter Levels的独立开发生意经",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "你身上有几个挺有意思的地方。第一，我印象里你是公司唯一的全职员工，对吧？其他活儿都交给外包合同工团队来做。第二呢，你的个人风格特别鲜明，几乎渗透在你做的每一件事里。这大概就是我对你的整体介绍了。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "I could see a website and I could know you built it without you having an about page, which is kind of the ultimate compliment. It looks kind of clunky, right?",
          "zh": "我有时候打开一个网站，不用看关于页面，就知道这肯定是你做的。这算是最高级别的夸奖了吧。不过说实话，它看起来有点粗糙，对吧？"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_02",
          "en": "It looks a little... No, but it's in a nice way, I guess. Yeah.",
          "zh": "看起来是有点……不过我觉得，这反而是种挺好的感觉。对。"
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
            "dur_s": 32.6,
            "gen_s": 79.0,
            "pesq": 3.75,
            "sisdr": 26.7,
            "cos_en": 0.31,
            "cos_donor": 0.554,
            "max_cos_donor": 0.621,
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
            "dur_s": 34.4,
            "gen_s": 83.3,
            "pesq": 4.087,
            "sisdr": 28.3,
            "cos_en": 0.312,
            "cos_donor": 0.275,
            "max_cos_donor": 0.366,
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
            "dur_s": 30.3,
            "gen_s": 69.1,
            "pesq": 4.211,
            "sisdr": 28.5,
            "cos_en": 0.196,
            "cos_donor": 0.4,
            "max_cos_donor": 0.499,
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
            "dur_s": 29.9,
            "gen_s": 76.2,
            "pesq": 4.076,
            "sisdr": 28.9,
            "cos_en": 0.333,
            "cos_donor": 0.152,
            "max_cos_donor": 0.254,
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
      "cn_title": "伊利亚·苏茨克维：数字生命是什么？",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "一个视觉神经网络，一个有很多层的卷积神经网络。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_01",
          "en": "one that's much, much bigger than anything that's ever been done before, could do something very unprecedented. Because the brain can see and the brain is a large neural network. And we can see quickly so our neurons don't have a lot of time. Then the compute needed, the technical know-how that in fact, we can train such neural networks. And it was not at all widely distributed. Most people in machine learning",
          "zh": "一个比以往任何尝试都大得多的网络，能不能做出前所未有的事？因为大脑能看，而大脑本身就是一个大型神经网络。我们看东西很快，所以神经元没有多少时间。那需要的算力、需要的技术诀窍，其实我们确实能训练出这样的神经网络。可这些知识当时根本没有广泛传播，机器学习领域的大多数人……"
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
            "dur_s": 29.1,
            "gen_s": 96.7,
            "pesq": 3.282,
            "sisdr": 26.6,
            "cos_en": 0.354,
            "cos_donor": 0.616,
            "max_cos_donor": 0.626,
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
            "dur_s": 27.4,
            "gen_s": 62.3,
            "pesq": 3.748,
            "sisdr": 24.3,
            "cos_en": 0.407,
            "cos_donor": 0.332,
            "max_cos_donor": 0.455,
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
            "dur_s": 25.7,
            "gen_s": 60.6,
            "pesq": 3.492,
            "sisdr": 22.7,
            "cos_en": 0.266,
            "cos_donor": 0.46,
            "max_cos_donor": 0.547,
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
            "dur_s": 25.0,
            "gen_s": 58.8,
            "pesq": 3.13,
            "sisdr": 25.9,
            "cos_en": 0.367,
            "cos_donor": 0.437,
            "max_cos_donor": 0.54,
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
      "cn_title": "芯片风云：黄仁勋的华盛顿之行",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "感觉整个气氛完全不一样。这个活动其实一直就在背景里，大家几乎都把它忘了，因为注意力全放在他在国会山的听证会证词上了。吉迪恩，你呢？有什么让你印象特别深的？"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "Jensen's tour of Washington, DC, and especially from his testimony, you know, live in front of, uh,",
          "zh": "黄仁勋这趟华盛顿特区之行，尤其是他的听证会证词，那可是现场直播的。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "in front of the Senate? Well, I mean, this is hardly an original point, but give, you know, Jensen is trained as an electrical engineer. He was a circuit designer. He's...",
          "zh": "是在参议院面前吧？嗯，这观点其实不算新鲜，但你想啊，黄仁勋是电气工程师出身，以前还做过电路设计师，他……"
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
            "dur_s": 26.7,
            "gen_s": 67.1,
            "pesq": 3.821,
            "sisdr": 27.2,
            "cos_en": 0.276,
            "cos_donor": 0.626,
            "max_cos_donor": 0.708,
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
            "dur_s": 30.5,
            "gen_s": 73.1,
            "pesq": 3.934,
            "sisdr": 28.4,
            "cos_en": 0.328,
            "cos_donor": 0.269,
            "max_cos_donor": 0.472,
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
            "dur_s": 26.1,
            "gen_s": 76.6,
            "pesq": 3.803,
            "sisdr": 24.2,
            "cos_en": 0.316,
            "cos_donor": 0.467,
            "max_cos_donor": 0.506,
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
            "dur_s": 30.4,
            "gen_s": 69.4,
            "pesq": 3.992,
            "sisdr": 29.2,
            "cos_en": 0.371,
            "cos_donor": 0.414,
            "max_cos_donor": 0.512,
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
      "cn_title": "库里：史上最伟大射手的战术密码",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "这也让你们能同时派上两个所谓的非射手，这在如今的联盟里几乎是不可能的。但正因为有持续跑动，你可以让卢尼上场，也可以让伊戈达拉上场，再加上德雷蒙德的心理博弈。我觉得这场就是那种他投进了一堆三分的比赛，他显然有这个能力。但按球探报告来看，那两位可都是典型的非射手。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "And you still can be a highly effective and efficient offense.",
          "zh": "可即便这样，你的进攻照样能打得又高效又有杀伤力。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "You couldn't do that if it was just all pick and roll,",
          "zh": "要是全靠挡拆，这套打法根本玩不转。"
        },
        {
          "idx": 4,
          "speaker": "SPEAKER_02",
          "en": "pick and roll, pick and roll, pick and roll, pick and roll.",
          "zh": "挡拆、挡拆、挡拆、挡拆，翻来覆去就这一招。"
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
            "dur_s": 31.4,
            "gen_s": 117.1,
            "pesq": 3.105,
            "sisdr": 15.5,
            "cos_en": 0.327,
            "cos_donor": 0.381,
            "max_cos_donor": 0.633,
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
            "dur_s": 31.5,
            "gen_s": 75.6,
            "pesq": 3.842,
            "sisdr": 26.1,
            "cos_en": 0.289,
            "cos_donor": 0.299,
            "max_cos_donor": 0.443,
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
            "dur_s": 32.3,
            "gen_s": 73.6,
            "pesq": 3.94,
            "sisdr": 27.6,
            "cos_en": 0.281,
            "cos_donor": 0.511,
            "max_cos_donor": 0.568,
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
            "dur_s": 31.0,
            "gen_s": 83.6,
            "pesq": 3.723,
            "sisdr": 25.6,
            "cos_en": 0.323,
            "cos_donor": 0.378,
            "max_cos_donor": 0.474,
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
      "cn_title": "范戴克：从格罗宁根到安菲尔德的队长之路",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "你确实有过一次。嗯，那之后肯定也有过一次。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "en": "And after I had my growth spurt, after I got over a little bit of knee problems back then, things started to develop and went quite well. I became the captain of the last team before he turned senior and I made the step up north to FC Groningen and things only went good that way. Yeah.",
          "zh": "后来青春期猛长了个，膝盖那点小毛病也熬过去了，状态就开始往上走，越踢越顺。我在青年队最后一年当上了队长，然后北上去了格罗宁根足球俱乐部，从那以后就一路顺风顺水。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "en": "Started to make progress. You had an illness though,",
          "zh": "这就开始有起色了。不过你当时还得过一场病，对吧？"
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
            "dur_s": 22.1,
            "gen_s": 37.7,
            "pesq": 4.11,
            "sisdr": 27.5,
            "cos_en": 0.285,
            "cos_donor": 0.594,
            "max_cos_donor": 0.695,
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
            "dur_s": 24.8,
            "gen_s": 63.3,
            "pesq": 3.963,
            "sisdr": 29.0,
            "cos_en": 0.288,
            "cos_donor": 0.183,
            "max_cos_donor": 0.268,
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
            "dur_s": 20.5,
            "gen_s": 38.8,
            "pesq": 4.032,
            "sisdr": 27.5,
            "cos_en": 0.271,
            "cos_donor": 0.557,
            "max_cos_donor": 0.597,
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
            "dur_s": 22.3,
            "gen_s": 38.9,
            "pesq": 4.055,
            "sisdr": 30.2,
            "cos_en": 0.321,
            "cos_donor": 0.46,
            "max_cos_donor": 0.508,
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
      "cn_title": "艾米·波勒的《好聊》对谈蒂娜·菲：从漫画天赋聊起",
      "mt_engine": "api:deepseek-chat",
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
          "zh": "所以我想问你的是，如果让她来上这个播客，或者随便哪个播客，你最想听她聊点什么？她可不怎么上播客的。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_01",
          "en": "Her dad was really good at caricatures. So are there any other artistic talents that she got from her dad? Because Tina's good at caricatures too, like drawing. But how do you put that into a question for her?",
          "zh": "她爸爸画漫画肖像特别厉害。那她是不是还从爸爸那儿继承了别的艺术天赋？因为蒂娜画漫画肖像也很在行，就是画画这块。可这话要怎么问她才自然呢？"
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
            "dur_s": 20.4,
            "gen_s": 72.9,
            "pesq": 4.011,
            "sisdr": 28.3,
            "cos_en": 0.138,
            "cos_donor": 0.505,
            "max_cos_donor": 0.646,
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
            "dur_s": 20.4,
            "gen_s": 48.2,
            "pesq": 4.092,
            "sisdr": 28.1,
            "cos_en": 0.152,
            "cos_donor": 0.314,
            "max_cos_donor": 0.395,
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
            "dur_s": 19.6,
            "gen_s": 50.9,
            "pesq": 3.966,
            "sisdr": 27.9,
            "cos_en": 0.148,
            "cos_donor": 0.555,
            "max_cos_donor": 0.617,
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
            "dur_s": 20.7,
            "gen_s": 53.0,
            "pesq": 4.074,
            "sisdr": 27.3,
            "cos_en": 0.146,
            "cos_donor": 0.39,
            "max_cos_donor": 0.463,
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
      "code": "C6",
      "slug": "c6_basement_yard_interview",
      "genre_id": "comedy_ent",
      "genre_zh": "搞笑",
      "series": "The Basement Yard",
      "ep_title": "#256 - The Worst Job Interview Of All Time",
      "cn_title": "史上最糟面试：从小学跑腿到职场翻车",
      "mt_engine": "api:deepseek-chat",
      "default_tier": "tier_c_podcast",
      "default_alpha": 0.65,
      "en_audio": "assets/c6_basement_yard_interview/en_excerpt.mp3",
      "excerpt_dur_s": 26.9,
      "speakers": {
        "SPEAKER_00": {
          "gender": "M",
          "f0_hz": 198.2
        },
        "SPEAKER_01": {
          "gender": "M",
          "f0_hz": 182.0
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_01",
          "start": 0.0,
          "end": 4.6,
          "en": "Frequently held and lost responsibility of bringing attendance sheet to main office. I did.",
          "zh": "这活儿我干过，就是经常把考勤表送到总办公室，然后又把这份责任给弄丢了。"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "start": 4.66,
          "end": 6.46,
          "en": "I was a wanderer, as they called them in the elementary school.",
          "zh": "我那时候就是个游荡者，小学里都这么叫。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "start": 6.46,
          "end": 8.32,
          "en": "This was in public school, too.",
          "zh": "而且这还是公立学校呢。"
        },
        {
          "idx": 4,
          "speaker": "SPEAKER_00",
          "start": 8.36,
          "end": 10.3,
          "en": "Yes, all in public school, too. Right.",
          "zh": "对，全都是在公立学校，没错。"
        },
        {
          "idx": 5,
          "speaker": "SPEAKER_01",
          "start": 10.5,
          "end": 13.32,
          "en": "Oh, because, all right, you had to bring the attendance sheet down.",
          "zh": "哦，对，因为啊，你得把考勤表送到楼下去。"
        },
        {
          "idx": 6,
          "speaker": "SPEAKER_00",
          "start": 13.32,
          "end": 26.94,
          "en": "So, you know, the kids would bring the attendance sheet down, and I was found to be, and also found to not be, very responsible with that sheet. Right. On numerous occasions, which shows a persistence on my end to really take responsibility on the chin. Yeah.",
          "zh": "你想啊，那些小孩儿把考勤表送下来，结果呢，大家发现我有时候特别靠谱，有时候又特别不靠谱，就这张表。对。而且还不止一次，好多次都这样。这说明什么？说明我这人特别有坚持，就是那种，责任砸脸上也坦然接着。对。"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/c6_basement_yard_interview/a1_a60.mp3",
          "metrics": {
            "slug": "c6_basement_yard_interview",
            "code": "C6",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 31.48,
            "gen_s": 103.5,
            "pesq": 3.94,
            "sisdr": 25.6,
            "cos_en": 0.187,
            "cos_donor": 0.531,
            "max_cos_donor": 0.607,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_m",
              "f0_hz": 157.7,
              "source": "松弛幽默喜剧男主播"
            },
            "SPEAKER_01": {
              "donor_id": "news_affairs__host_m",
              "f0_hz": 163.49,
              "source": "早间新闻男主播"
            }
          }
        },
        {
          "opt_id": "a2_a60",
          "label": "Cast B · Tier A2 (AISHELL-3 Studio, α=0.60)",
          "tier_id": "tier_a_aishell3",
          "alpha": 0.6,
          "audio_rel": "assets/c6_basement_yard_interview/a2_a60.mp3",
          "metrics": {
            "slug": "c6_basement_yard_interview",
            "code": "C6",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 31.42,
            "gen_s": 80.1,
            "pesq": 4.009,
            "sisdr": 28.0,
            "cos_en": 0.421,
            "cos_donor": 0.347,
            "max_cos_donor": 0.412,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__guest_m",
              "f0_hz": 152.26,
              "source": "AISHELL-3 SSB1365 (north, age B)"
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
          "audio_rel": "assets/c6_basement_yard_interview/c_a50.mp3",
          "metrics": {
            "slug": "c6_basement_yard_interview",
            "code": "C6",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 33.3,
            "gen_s": 84.8,
            "pesq": 4.01,
            "sisdr": 26.6,
            "cos_en": 0.274,
            "cos_donor": 0.538,
            "max_cos_donor": 0.626,
            "fw_ok": true,
            "nudges": 1,
            "bgm_laughs_preserved": 0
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
            }
          }
        },
        {
          "opt_id": "c_a65",
          "label": "Cast D · Tier C (Real Podcast, α=0.65)",
          "tier_id": "tier_c_podcast",
          "alpha": 0.65,
          "audio_rel": "assets/c6_basement_yard_interview/c_a65.mp3",
          "metrics": {
            "slug": "c6_basement_yard_interview",
            "code": "C6",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 30.3,
            "gen_s": 83.0,
            "pesq": 4.013,
            "sisdr": 25.0,
            "cos_en": 0.358,
            "cos_donor": 0.361,
            "max_cos_donor": 0.448,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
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
            }
          }
        }
      ]
    },
    {
      "code": "C8",
      "slug": "c8_normal_gossip_renovation",
      "genre_id": "comedy_ent",
      "genre_zh": "搞笑",
      "series": "Normal Gossip",
      "ep_title": "Vigilante Renovation with Jasmine Guillory",
      "cn_title": "义警式装修：一场匿名八卦的狂欢",
      "mt_engine": "api:deepseek-chat",
      "default_tier": "tier_c_podcast",
      "default_alpha": 0.65,
      "en_audio": "assets/c8_normal_gossip_renovation/en_excerpt.mp3",
      "excerpt_dur_s": 23.5,
      "speakers": {
        "SPEAKER_00": {
          "gender": "F",
          "f0_hz": 246.7
        },
        "SPEAKER_01": {
          "gender": "F",
          "f0_hz": 217.9
        }
      },
      "turns": [
        {
          "idx": 1,
          "speaker": "SPEAKER_01",
          "start": 0.0,
          "end": 12.42,
          "en": "It is. There's kind of a like sacredness to that crush that you're like, I don't want to know your name. I don't want to know anything about you. I just want to wave. Yes, exactly. Right. I want to tip you for my coffee and say, thank you. And yeah,",
          "zh": "对，就是那种暗恋对象身上有种神圣感，你会觉得，我不想知道你叫什么，我什么都不想知道，我就想跟你挥个手。对对对，就是这样。我就想买咖啡的时候给你点小费，说声谢谢。然后呢，"
        },
        {
          "idx": 2,
          "speaker": "SPEAKER_00",
          "start": 12.46,
          "end": 17.28,
          "en": "I don't want to ruin it by knowing anything about you. I just want this to be a special little like",
          "zh": "我可不想知道太多，把这份感觉给破坏了。我就想让这事儿一直是个特别的小秘密。"
        },
        {
          "idx": 3,
          "speaker": "SPEAKER_01",
          "start": 17.28,
          "end": 23.46,
          "en": "tiny relationship that we have. Because you can like create the fantasy in your head. Exactly. Right.",
          "zh": "就是那种特别微小的关系，对吧？因为你想啊，你可以在脑子里自己编一个幻想出来。没错，就是这样。"
        }
      ],
      "casts": [
        {
          "opt_id": "a1_a60",
          "label": "Cast A · Tier A1 (VoxCPM2 Synth, α=0.60)",
          "tier_id": "tier_a_voxcpm2",
          "alpha": 0.6,
          "audio_rel": "assets/c8_normal_gossip_renovation/a1_a60.mp3",
          "metrics": {
            "slug": "c8_normal_gossip_renovation",
            "code": "C8",
            "opt_id": "a1_a60",
            "tier_id": "tier_a_voxcpm2",
            "alpha": 0.6,
            "dur_s": 26.82,
            "gen_s": 97.8,
            "pesq": 3.635,
            "sisdr": 25.8,
            "cos_en": 0.298,
            "cos_donor": 0.345,
            "max_cos_donor": 0.396,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 240.64,
              "source": "机智犀利娱乐女主播"
            },
            "SPEAKER_01": {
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
          "audio_rel": "assets/c8_normal_gossip_renovation/a2_a60.mp3",
          "metrics": {
            "slug": "c8_normal_gossip_renovation",
            "code": "C8",
            "opt_id": "a2_a60",
            "tier_id": "tier_a_aishell3",
            "alpha": 0.6,
            "dur_s": 27.3,
            "gen_s": 74.6,
            "pesq": 3.512,
            "sisdr": 23.3,
            "cos_en": 0.355,
            "cos_donor": 0.293,
            "max_cos_donor": 0.405,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 226.8,
              "source": "AISHELL-3 SSB0758 (north, age B)"
            },
            "SPEAKER_01": {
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
          "audio_rel": "assets/c8_normal_gossip_renovation/c_a50.mp3",
          "metrics": {
            "slug": "c8_normal_gossip_renovation",
            "code": "C8",
            "opt_id": "c_a50",
            "tier_id": "tier_c_podcast",
            "alpha": 0.5,
            "dur_s": 27.3,
            "gen_s": 65.4,
            "pesq": 3.886,
            "sisdr": 25.1,
            "cos_en": 0.231,
            "cos_donor": 0.419,
            "max_cos_donor": 0.437,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 200.19,
              "source": "新闻酸菜馆 (solo @6.0s)"
            },
            "SPEAKER_01": {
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
          "audio_rel": "assets/c8_normal_gossip_renovation/c_a65.mp3",
          "metrics": {
            "slug": "c8_normal_gossip_renovation",
            "code": "C8",
            "opt_id": "c_a65",
            "tier_id": "tier_c_podcast",
            "alpha": 0.65,
            "dur_s": 25.91,
            "gen_s": 65.6,
            "pesq": 3.953,
            "sisdr": 25.8,
            "cos_en": 0.329,
            "cos_donor": 0.321,
            "max_cos_donor": 0.365,
            "fw_ok": true,
            "nudges": 0,
            "bgm_laughs_preserved": 0
          },
          "donors": {
            "SPEAKER_00": {
              "donor_id": "comedy_ent__host_f",
              "f0_hz": 200.19,
              "source": "新闻酸菜馆 (solo @6.0s)"
            },
            "SPEAKER_01": {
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
