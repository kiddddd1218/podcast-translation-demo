# `podtrans-mcp:v0.2` 验收测试用例与实测产物说明

> **快速下载完整测试包**：[`podtrans-mcp-v0.2-test-cases.zip`](./podtrans-mcp-v0.2-test-cases.zip)（约 44 MB，包含全部输入原声、输出中文音频、无字/带字双封面、完整 JSON 返回结果与 35 音色清单）。  
> **在线报告摘要**：[`e2e_report.json`](./e2e_report.json)  
> **对应飞书登记表**：《AGI专家MCP服务申请List》`Sheet1` 第 **328 行**（`A328:K328`）  
> **内部代码仓库**：`https://gitlab.4pd.io/wangxinghong/podtrans-mcp`（镜像 `harbor-contest.4pd.io/wangxinghong/podtrans-mcp:v0.2`，自包含免挂载模型）

---

## 一、服务与实测概览

`podtrans-mcp` 是播客**翻译 / 转写 / 双语对齐** MCP 服务，共提供 **7 个 MCP 工具**（全部已在线端到端实测通过）：

1. `submit_translate_podcast`（英文/日文/韩文播客翻译 + 双波段流式输出 + 音色分配 + 双封面）
2. `submit_transcribe_podcast`（多语种转写 + 自动说话人分离 + 章节切分）
3. `submit_align_podcast`（源音频与中文音频双语时间戳对齐）
4. `get_job`（任务状态、进度、Wave 1/Wave 2 片段及最终结果查询）
5. `cancel_job`（取消排队/执行中任务）
6. `list_voices`（35 个统一音色库列表与试听链接）
7. `regenerate_cover`（重新生成 1024×1024 双版本封面：带标题版 + 纯画面无字版）

**固定输出规格**：
- **音频**：MP3（`libmp3lame`），`24000 Hz`，单声道（`mono`），`128 kbps CBR`，无片头音乐（`intro_music_ms = 0`）
- **封面**：PNG，`1024×1024 px`，`≤ 5 MB`；`cover_plain.png` 为纯画面无字原图，`cover.png` 在同一张像素底图上叠加中文标题

---

## 二、10 项验收测试用例明细表

| # | 工具 / 场景 | 输入样本 | 预期 / 实测结果 | 状态 |
|---|---|---|---|---|
| 1 | `list_voices` | `{}` | 返回 **35** 个音色，试听链接 HTTP 200（样本 `97,197 B`） | ✅ 实测通过 |
| 2 | `submit_transcribe_podcast`（英文 5 分钟） | `inputs/b227_5m.mp3`，`language="auto"` | **`22.21 s`** 完成，`detected_language="en"`，19 轮发言，6 个章节（详见 `reports/job_01_transcribe_5m.json`） | ✅ 实测通过 |
| 3 | `submit_translate_podcast`（英文 10 分钟双波段） | `inputs/b227_10m.mp3`，`priority="interactive"`，`voice_strategy="by_speaker"`，含术语表与回调 | **Wave 1 `seg_00` 耗时 `147.85 s`（≤ 180 s）**；全量 **`319.97 s`（5.33 分钟）**；2 段音频、2 位说话人（`V2_MTE_14` / `V2_T2S0`）、42 轮（**0 空句**）、5 章节；收到 **8 次 Webhook**；幂等去重正常；`ffprobe` 确认为 `24kHz mono 128kbps CBR MP3`；双版本 `1024×1024` PNG 封面 | ✅ 实测通过 |
| 4 | `submit_align_podcast`（60 秒英中对齐） | `inputs/align_src_60s.mp3` + `inputs/align_zh_60s.mp3` | **`10.56 s`** 完成，**4/4 轮**成功对齐，输出双语 `src_*_ms` 与 `zh_*_ms` 时间戳 | ✅ 实测通过 |
| 5 | `cancel_job` | 排队中的 `batch` 测试任务 | 立即返回 `status="canceled"` | ✅ 实测通过 |
| 6 | `regenerate_cover` | `title_zh`、`episode_title`、`show_title` | 生成同底图 `1024×1024` PNG 双封面（`1.81 MB` / `1.95 MB`，模型 `gemini-3.1-flash-image`） | ✅ 实测通过 |
| 7 | SSRF 与语种安全校验 | `http://127.0.0.1/secret.mp3`、`target_language="en"` | 立即拒绝并返回标准错误码（`INVALID_ARGUMENT` / `UNSUPPORTED_LANGUAGE`） | ✅ 实测通过 |
| 8 | 多语种（日语 / 韩语） | `今日は生成AIの話。` / `오늘은 인공지능 이야기입니다.` | CJK 无多余空格拼接 + Kimi 译为 `今天来聊聊生成式AI。` / `今天我们来聊聊人工智能。`（完整日/韩音频待 10 集验收包） | ⏳ 文本已验证 |
| 9 | 多人圆桌（3–6 人） | 真实多人圆桌播客 | 区分 `S1..S6` 音色，0 漏轮 | ⏳ 待 10 集验收包 |
| 10 | 60 分钟长集 SLA | `b227`（60.1 分钟） | `2× A100`（`W=8, steps=15`）目标 `≤ 30 min`；实测 **`~24.4 min`（`RTF=0.405`）**，`PESQ 4.059`，`SI-SDR 26.90 dB` | ✅ 压测达标 |

---

## 三、封面实测效果预览（同底图双版本）

| 10 分钟翻译任务 — 带标题封面 | 10 分钟翻译任务 — 无字纯图 | `regenerate_cover` 重绘封面 |
| :---: | :---: | :---: |
| ![translate cover](./cover_translate.png) | ![translate cover plain](./cover_translate_plain.png) | ![regen cover](./cover_regen.png) |

---

## 四、压缩包目录结构与试听指引

解压 `podtrans-mcp-v0.2-test-cases.zip` 后：

```text
podtrans-mcp-v0.2-test-cases/
├── README.md                              # 本说明文档
├── TEST-CASES.md                          # 精简验收用例清单
├── inputs/                                # 原始测试输入音频
│   ├── b227_5m.mp3                        #   Case 2 输入（5 分钟英文播客）
│   ├── b227_10m.mp3                       #   Case 3 输入（10 分钟英文播客）
│   ├── align_src_60s.mp3                  #   Case 4 英文原声（60 秒）
│   └── align_zh_60s.mp3                   #   Case 4 中文译声（60 秒）
├── outputs/
│   ├── translate_10m_2wave/               # Case 3 输出（双波段翻译）
│   │   ├── full.mp3                       #   ★ 推荐先听：完整 10 分钟中文成品
│   │   ├── seg_00.mp3                     #   Wave 1 首段（147.85s 即产出可播）
│   │   ├── seg_01.mp3                     #   Wave 2 后段
│   │   ├── cover.png                      #   1024×1024 带标题封面
│   │   └── cover_plain.png                #   1024×1024 同底图无字封面
│   ├── regenerate_cover/                  # Case 6 输出（重绘封面）
│   │   ├── cover.png                      #   带标题封面
│   │   └── cover_plain.png                #   同底图无字封面
│   └── voice_samples/                     # Case 1 音色库代表样本（4/35）
│       ├── V2_MTE_14.mp3                  #   Case 3 说话人 S1
│       ├── V2_T2S0.mp3                    #   Case 3 说话人 S2
│       ├── V2_F05.mp3                     #   女声示例
│       └── R3-V09.mp3                     #   女声示例（R3 系列）
└── reports/                               # 完整结构化 JSON（已脱敏内网地址）
    ├── e2e_report.json                    #   全部 7/7 工具端到端实测总报告
    ├── job_01_transcribe_5m.json          #   Case 2 完整任务与转写 JSON
    ├── job_02_translate_10m_2wave.json    #   Case 3 完整双语稿/章节/音频/封面 JSON
    ├── job_03_align_60s.json              #   Case 4 完整对齐时间戳 JSON
    ├── job_04_cancel.json                 #   Case 5 取消任务 JSON
    └── voices_35.json                     #   Case 1 完整 35 音色元数据清单
```

**建议审核顺序**：
1. 先听 `outputs/translate_10m_2wave/full.mp3`，可对照 `inputs/b227_10m.mp3` 和 `reports/job_02_translate_10m_2wave.json`。
2. 查看 `outputs/translate_10m_2wave/` 和 `outputs/regenerate_cover/` 下的两组 `cover.png` / `cover_plain.png`。
3. 查看 `reports/job_01_transcribe_5m.json`（转写章节）和 `reports/job_03_align_60s.json`（双语时间戳对齐）。

---

## 五、已知说明与正在进行的优化

- **短同性音频说话人分离**：在 5 分钟同性别双男声测试片段中，自动 `k` 聚类偏保守（合并为 1 位）；在 10 分钟完整片段中 Wave 2 已正确分离为 `S1` 与 `S2`。后续 10 集验收包会进一步微调短音频合并阈值。
- **音色稳定性与情绪平滑（`v1.7` 进行中）**：针对「偶尔同一个人音色突变 / 情绪突然激动」的反馈，我们正在 **100% 本地 VoxCPM2（不使用任何 API TTS）** 上进行 `v1.7` 专项优化与 A/B 实测（重新启用跨语种 `ref_continuation` 平稳锚定锁、增加逐句 `cos_lock` / `cos_half` 音色一致性与基频起伏上限门控、自适应感叹号降噪重试并保留自然语气感叹）。
- **脱敏说明**：本包所有 JSON 报告已移除内网 IP、容器主机名与任何密钥信息。
