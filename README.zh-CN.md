# MOSS SFT Turbo v1

面向 5B 参数 MOSS SFT 图像扩散 Transformer 的 8 步无 CFG 加速 LoRA（Apache-2.0 开源）。

在 NVIDIA RTX 5080（ComfyUI 0.46.0，`1024x1024`）上，仅用 ComfyUI 原生节点（零自定义节点）即可实现 **冷态 2.81 秒 / 温态（缓存文本编码）1.64 秒** 出图：相比 25 步 INT8 教师模型（`9.99 s` / `9.01 s`）提速 **3.55x 冷态 / 5.50x 温态**，相比 50 步 BF16 参考（`49.42 s` / `47.59 s`）提速 **17.57x 冷态 / 29.03x 温态**。搭配 W4A8 Slim 文本编码器后，冷态降至 **2.09 秒**（`4.77x`），峰值显存由 `14.83 GiB` 降至 **11.79 GiB**（显著拓宽 16 GB 级显卡余量）。

- **交互式演示页**: https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/
- **社区多显卡实测填表（纯自愿 · 极速版 / 详细版）**: https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/benchmark-submit.html
- **权重下载（Hugging Face）**: https://huggingface.co/kefallrain/moss-sft-turbo-v1
- **国内镜像（ModelScope 魔搭）**: https://modelscope.cn/models/mypr1nce/moss-sft-turbo-v1
- **完整技术报告**: [中文报告](docs/TECH_REPORT_ZH.md) | [English Report](docs/TECH_REPORT_EN.md) | [Agent 快速接入](AGENTS_QUICKSTART.md)
- **Base 版本配套发布**: [MOSS-Image-Base Turbo v1](https://github.com/lepetitprince716-prog/moss-turbo-z3)

---

## 为什么只发布独立 LoRA（Sub-LSB 静态合并量化擦除机制）

与 Base 版不同，MOSS SFT Turbo v1 **只发布独立未合并的 LoRA 权重**（`comfy_fused_qkv` 与 `split_qkv`），明确**不发布**预合并的 INT8 或 BF16 独立底模。

在对全部 42 个 DiT Block（166 个量化投影层 + 2 个 BF16 边界层）做逐层审计后，我们测得本次 SFT 加速 LoRA 的平均相对权重增量仅为 **`0.119%`**（256 个拆分适配器均值 `0.143%`）。当增量小到这个量级时，任何静态合并重编码都会引入严重退化：

| 导出形态 | 相对目标权重误差 | 与真实 Δ 余弦对齐 | 对 `0.119%` 精细增量的物理影响 | 发布决策 |
|---|---:|---:|---|---|
| **ComfyUI Fused-QKV LoRA（`1.48 GiB`）** | **`0.000%`**（相对 Split `0.0` RMSE） | **`1.000`** | 运行时无损叠加，零量化误差 | **主力发布** |
| **Diffusers Split-QKV LoRA（`1.11 GiB`）** | **`0.000%`** | **`1.000`** | Diffusers / PEFT 原生 Q/K/V 适配器 | **同步发布** |
| 静态合并 BF16 随机舍入（`9.47 GiB`） | `0.166%`（增量 1.40 倍） | `0.570` | 正交舍入噪声导致赤足多趾与 35mm 肤色色斑 | **不发布** |
| 静态合并 INT8 ConvRot（`5.06 GiB`） | `0.876%`（增量 8.01 倍） | `0.224` | `99.91%` 权重落入 `0.5 LSB` 以下；`96.54%` 码字与官方原版完全相同；`3.46%` 翻转放大为 `4.59x` 散粒噪声 | **不发布** |

保留为未合并 LoRA 既能做到 100% 无损推理，在 ComfyUI 0.46.0 下叠挂最多两个社区风格 LoRA（共 3 个 LoRA）时温态耗时仍稳定在 **`1.63 秒`（`+0.00 s` 额外开销）**，可直接套在官方 SFT INT8 ConvRot 或 BF16 权重上即插即用。

---

## 三步快速上手（ComfyUI 原生节点）

1. 下载 **`moss_sft_turbo_v1_comfy_fused_qkv.safetensors`**（`1.48 GiB`）放入 `ComfyUI/models/loras/`。
2. 用 `UNETLoader` 加载官方 MOSS SFT 底模（16 GB 级显卡推荐 INT8 ConvRot，24 GB+ 大显存可用 BF16），后接 `LoraLoaderModelOnly`，**强度设为 `1.0`**。
3. 参数设为 `ModelSamplingAuraFlow`（**shift `5.0`**）、**CFG `1.0`**、采样器 **`euler`**、调度器 **`simple`**、步数 **`8`**（追求极致细节可设 **`10`**）、**关闭 SkipLayerGuidance（SLG）**。

`workflows/` 目录提供 4 份开箱即用的 API 工作流：
- `workflows/moss_sft_turbo_8nfe_vanilla.api.json`：原生 8 步标准流（RTX 5080 冷态 `2.81 s` / 温态 `1.64 s`）
- `workflows/moss_sft_turbo_10nfe_vanilla.api.json`：原生 10 步高细节流（冷态 `3.22 s` / 温态 `2.04 s`）
- `workflows/moss_sft_turbo_8nfe_w4a8_slim.api.json`：搭配 W4A8 Slim 文本编码器极速省显存流（冷态 `2.09 s`，显存 `11.79 GiB`）
- `workflows/moss_sft_turbo_8nfe_dual_lora.api.json`：Turbo + 双社区风格 LoRA 叠挂示例（温态 `1.63 s`）

---

## 正式发布文件与 SHA-256 校验

| 文件名 | 格式说明 | 精确字节数 | 体积 | SHA-256 |
|---|---|---:|---:|---|
| `moss_sft_turbo_v1_comfy_fused_qkv.safetensors` | ComfyUI Fused-QKV LoRA（rank 256/768 块对角精确转换） | `1,590,653,336` | `1.48 GiB` | `62528076f280bde52211d93c26a01da179dbca3e4df6b42b5dc372f923d8a65a` |
| `moss_sft_turbo_v1_split_qkv.safetensors` | Diffusers / PEFT 原生 Split-QKV LoRA（rank 256） | `1,194,320,168` | `1.11 GiB` | `ebd81f70c4b866c60a915b3518e2b3cb4b9fc44bb7854680d2412864b29f118f` |

---

## 硬件实测（NVIDIA RTX 5080 16GB，ComfyUI 0.46.0）

`1024x1024` 分辨率下 1 次预热后取 2-3 次计时中位数，使用 `nvidia-smi` 5 Hz 轮询记录峰值显存（加速比由未舍入中位数计算）。

| 配置 | NFE | 冷态端到端 | DiT 耗时 | 温态端到端（缓存 TE） | 峰值显存 | 对比 25 步 INT8 加速比（温态） |
|---|---:|---:|---:|---:|---:|---:|
| SFT 50 步 BF16 参考（CFG 2.5） | 100 | `49.42 s` | `47.66 s` | `47.59 s` | `14.89 GiB` | `0.19x` |
| SFT 25 步 BF16 教师（CFG 2.5） | 50 | `25.76 s` | `24.09 s` | `24.25 s` | `14.89 GiB` | `0.37x` |
| SFT 50 步 INT8 参考（CFG 2.5） | 100 | `18.38 s` | `17.07 s` | `17.41 s` | `14.89 GiB` | `0.52x` |
| SFT 25 步 INT8 教师（CFG 2.5） | 50 | `9.99 s` | `8.69 s` | `9.01 s` | `14.89 GiB` | `1.00x` |
| **MOSS SFT Turbo v1（8 步原生 LoRA）** | **8** | **`2.81 s`** | **`1.90 s`** | **`1.64 s`** | **`14.83 GiB`** | **`5.50x`** |
| **MOSS SFT Turbo v1（10 步原生 LoRA）** | **10** | **`3.22 s`** | **`2.29 s`** | **`2.04 s`** | **`14.89 GiB`** | **`4.42x`** |
| **MOSS SFT Turbo v1（8 步 + W4A8 Slim TE）** | **8** | **`2.09 s`** | **`1.40 s`** | **`1.62 s`** | **`11.79 GiB`** | **`5.56x`** |
| MOSS SFT Turbo v1（8 步 + BF16 底模） | 8 | `5.83 s` | `4.53 s` | `4.14 s` | `14.80 GiB` | `2.18x` |

### 多分辨率扩展（RTX 5080）

| 分辨率 | 像素量 | 25 步 INT8 教师（冷 / 温） | 本方案 8 步原生（冷 / 温） | 本方案 8 步 + W4A8 TE（冷 / 温） |
|---|---:|---:|---:|---:|
| `832x1248` | `1.04 MP` | `9.55 s` / `8.97 s` | `2.81 s` / `1.65 s` | `2.08 s` / `1.67 s` |
| `1024x1024` | `1.05 MP` | `9.68 s` / `9.05 s` | `2.82 s` / `1.65 s` | `2.09 s` / `1.68 s` |
| `1248x832` | `1.04 MP` | `9.99 s` / `8.66 s` | `2.81 s` / `1.62 s` | `2.08 s` / `1.64 s` |
| `960x1440` | `1.38 MP` | `13.21 s` / `12.31 s` | `3.35 s` / `2.21 s` | `2.65 s` / `2.20 s` |
| `1280x1280` | `1.64 MP` | `15.78 s` / `14.99 s` | `3.78 s` / `2.67 s` | `3.12 s` / `2.66 s` |
| `1440x1440` | `2.07 MP` | `20.72 s` / `19.97 s` | `4.60 s` / `3.61 s` | `4.03 s` / `3.58 s` |

---

## N=24 多题材盲测对比（对比 25 步 INT8 教师）

24 条无重提示词涵盖二次元人像、复杂手部、赤足全身、35mm 纪实胶片摄影、街景英文招牌排版以及 6 条未见公开 LoRA 盲测提示词（覆盖 3 款训练期完全留出的 Civitai SFT LoRA：`Niji Sweet Spot v2`、`Realism Enhancer v1`、`Wanderer's Sharp Details`），采用 2,000 次自助法 95% 置信区间统计。

| 方案（同一 SFT INT8 底模） | DINOv2 CLS（95% CI） | SigLIP-2 图相似 | SigLIP-2 文本对齐 | SSIM | OKLab 亮度漂移 dL | OKLab 色差 dE | 拉普拉斯锐度比 | 未见 LoRA 响应比 dE |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 25 步 INT8 教师（50 NFE） | `1.0000` | `1.0000` | `0.1960` | `1.0000` | `+0.00` | `0.00` | `1.000` | `1.000x` |
| **本方案 8 步 + W4A8 Slim TE** | **`0.8669`** `[0.833, 0.897]` | `0.9704` | `0.1936` | `0.5879` | **`+1.18`** | `11.05` | `0.750` | n/a |
| **本方案 8 步原生 LoRA** | **`0.8518`** `[0.809, 0.889]` | `0.9710` | `0.1919` | `0.5900` | **`+1.20`** | **`10.90`** | `0.726` | `0.888x` |
| **本方案 10 步原生 LoRA** | `0.8497` `[0.813, 0.884]` | **`0.9722`** | **`0.1942`** | `0.5854` | `+1.74` | `11.03` | **`0.826`** | **`0.932x`** |
| DiffSynth 8 步 LoRA | `0.8460` `[0.811, 0.882]` | `0.9719` | `0.1940` | `0.6096` | `+3.77` | `11.27` | `0.726` | `1.162x` |
| Lodestones 8 步 DMD LoRA | `0.8161` `[0.763, 0.863]` | `0.9593` | `0.1926` | `0.5138` | `-0.47` | `12.34` | `0.382` | `1.104x` |

实测差异与取舍说明：
- **曝光与结构稳定**：DiffSynth 8 步存在明显过曝泛白（`dL +3.77`，为本方案 `+1.20` 的 3.1 倍），显微核查可见丢书本、35mm 人像多手以及未见 `Niji v2` 眼部融化。
- **肤质与高频纹理**：Lodestones 8 步 DMD 的高频拉普拉斯能量跌至 `0.382x`（人像磨皮蜡化明显），本方案在 8 步与 10 步下分别保留 `0.726x` 与 `0.826x`。
- **多样性与适用范围**：4 种子多样性测试中，本方案 8 步 SigLIP 多样性与教师完全一致（`0.0373` vs `0.0373`，`100.0%`），像素 RMSE 展开度达 `95.5%`（DINO 展开度 `83.2%`，略低于 DiffSynth `96.1%` 与 Lodestones `95.4%`，属于贴近教师构图稳定性的常见取舍）。

---

## 市面社区 MOSS 底模实测兼容矩阵（N=3 跨题材抽测，RTX 5080）

为验证独立 LoRA 在社区微调/融合底模与不同量化格式上的实际表现，我们在 ComfyUI 0.46.0 原生节点下实测了 5 款热门公开 Civitai MOSS 底模（覆盖 `INT8 ConvRot`、`FP8-scaled`、`clean-FP8`、`SFT INT8`，共 3 组跨题材提示词：35mm 人像、二次元/半写实人像、街景英文招牌；每款底模均对照**其自身** 25 步 CFG 2.5 教师打分；完整原始数据见 [benchmarks/community_compat.json](benchmarks/community_compat.json)）：

| 社区底模 | 量化格式 | 自身 25 步温态 | Turbo 8 步 `@1.0`（加速比） | 8 步 DINO / SigLIP / dL / Lap | Turbo 10 步 `@1.0`（DINO / Lap） | `8st @1.15` DINO | 客观实测说明 |
|---|---|---:|---:|---|---|---:|---|
| [Dirty-Moss V3](https://civitai.com/models/3015644) | `INT8 ConvRot` | `9.99 s` | **`1.75 s`**（`5.71x`） | **`0.9250`** / `0.9702` / `+4.26` / `0.835` | `2.06 s`（**`0.9317`** / **`0.907`**） | `0.9295` | 完整保留胶片写实画风与招牌文字；相对自身 25 步整体偏亮 `+4.26 dL` |
| [MOSS-Image 2.5D Anime](https://civitai.com/models/3013378) | `SFT INT8` | `9.94 s` | **`1.73 s`**（`5.75x`） | **`0.9093`** / `0.9694` / `+0.39` / `0.651` | `2.06 s`（**`0.9264`** / `0.791`） | `0.8788` | 2.5D 风格一致度高、色差低（`dE 6.28`）；不建议超推强度 |
| [Moody Moss Mix V7.2](https://civitai.com/models/3007871) | `clean-FP8` | `16.49 s` | **`2.91 s`**（`5.67x`） | `0.8564` / **`0.9794`** / `-0.38` / `0.650` | `3.42 s`（`0.8822` / `0.759`） | `0.8528` | 原生 FP8 零报错加载；亮度漂移最小（`-0.38 dL`） |
| [Realism By Stable Yogi v2.5](https://civitai.com/models/3014108) | `FP8-scaled` | `16.43 s` | **`2.80 s`**（`5.87x`） | `0.8224` / `0.9644` / `+0.38` / `0.538` | `3.40 s`（`0.8293` / `0.592`） | **`0.8488`** | 原生 FP8-scaled 零报错加载；强度微调至 `1.15` 对齐度小幅提升 |
| [MossYume v0.2](https://civitai.com/models/3050125) | `INT8 ConvRot` | `10.05 s` | **`1.69 s`**（`5.95x`） | `0.8266` / `0.9716` / `-0.16` / `0.420` | `2.09 s`（`0.8344` / `0.517`） | `0.8457` | 8 步二次元人像干净但高频锐度降至 `0.420` 且招牌有 1 字母误拼；含文字场景建议改用 **`10 步 @ 1.0`** |

实测要点：
- **跨量化零报错**：5 款社区底模（`INT8 ConvRot` / `FP8-scaled` / `clean-FP8` / `SFT INT8`）均由 ComfyUI 原生节点零报错加载，8 步温态稳定提速 **`5.67x-5.95x`**。
- **RTX 5080 量化吞吐实测差**：同样 8 步下，`INT8 ConvRot` 底模温态 `1.69-1.75 s`，比 `FP8` 底模（`2.80-2.91 s`）快约 **`1.65x`**。
- **参数建议**：全组优先保持强度 **`1.0`**（默认 `8` 步；二次元偏移较重或含清晰文字的底模建议 `10` 步），不要盲目把强度拉到 `1.15` 以上。

---

## 社区多显卡实测数据自愿征集（极速版 / 详细版）

本仓库全部官方测速均仅来自单张 NVIDIA RTX 5080 16GB。欢迎其他显卡/内存配置的用户**纯自愿**分享真实跑图耗时，我们提供了支持 **15 秒极速版** 与 **详细版** 的在线填表页（不收集任何个人隐私，支持一键复制发 B 站评论区/魔搭讨论区，或一键预填 GitHub Issue）：
- **在线填表（手机端适配）**: https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/benchmark-submit.html
- **GitHub Issue 表单**: https://github.com/lepetitprince716-prog/moss-sft-turbo-v1/issues/new?template=hardware-benchmark.yml

---

## 使用边界与注意事项

- 仅适用于 **MOSS SFT** 系列底模与 SFT 训练的社区 LoRA；请勿用于 `MOSS-Image-Base`（Base 系列请使用 [MOSS-Image-Base Turbo v1](https://github.com/lepetitprince716-prog/moss-turbo-z3)）。
- `CFG 1.0` 下反向提示词不参与运算，请在正向提示词里明确画面主体、手部锚点与光影关系。
- 请固定使用 `euler` + `simple`、`ModelSamplingAuraFlow` shift `5.0` 并关闭 `SkipLayerGuidance`。
- 本版全部测速均于 NVIDIA RTX 5080 16GB（ComfyUI 0.46.0）现场实测，未包含其他显卡的推算耗时；原生 8 步峰值显存 `14.83 GiB`，搭配 W4A8 Slim TE 峰值 `11.79 GiB`（面向 16 GB 级显卡）。

## 开源协议

本项目基于 [Apache License 2.0](LICENSE) 开源。
