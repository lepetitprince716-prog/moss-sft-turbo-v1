# MOSS SFT Turbo v1

[![HF SFT Turbo](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fmoss-sft-turbo-v1%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20SFT%20Turbo&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/moss-sft-turbo-v1) [![HF Base Turbo](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fmoss-turbo-z3%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20Base%20Turbo&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/moss-turbo-z3) [![HF Accel Suite](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fcomfyui-moss-accel%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20Accel%20Suite&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/comfyui-moss-accel) [![HF LatentSR](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fcomfyui-moss-sr%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20LatentSR&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/comfyui-moss-sr) [![MOSS HF Collection](https://img.shields.io/badge/HF%20Collection-MOSS%20Suite-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/collections/kefallrain/moss-and-fast-image-gen-suite-6b1e1b23429ea80612c70a82)

一个 LoRA，让 MOSS-Image-SFT 用 8 步出图，原来要 25 步。用于 ComfyUI，不需要自定义节点。

| 1024×1024，RTX 5080 16 GB | 25 步 | Turbo，8 步 | Turbo，10 步 |
|---|---:|---:|---:|
| 新提示词 | 9.99 秒 | **2.81 秒** | 3.22 秒 |
| 提示词不变，换种子 | 9.01 秒 | **1.64 秒** | 2.04 秒 |

这是在 ComfyUI 0.46.0 里用 INT8 底模出一整张图的时间。显存峰值约 14.9 GiB。

[展示页](https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/) · [Hugging Face](https://huggingface.co/kefallrain/moss-sft-turbo-v1) · [ModelScope](https://modelscope.cn/models/mypr1nce/moss-sft-turbo-v1) · [技术报告](docs/TECH_REPORT_ZH.md) · [给 AI agent](AGENTS_QUICKSTART.md) · [English](README.md)

## 快速上手

需要 ComfyUI 0.46 或更新版本。

### 1. 下载四个文件

| 文件 | 用途 | 目录 |
|---|---|---|
| [`moss_sft_turbo_v1_comfy_fused_qkv.safetensors`](https://huggingface.co/kefallrain/moss-sft-turbo-v1/resolve/main/moss_sft_turbo_v1_comfy_fused_qkv.safetensors)（1.48 GiB） | Turbo LoRA | `ComfyUI/models/loras/` |
| [`moss_image_sft_int8_convrot.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/diffusion_models/moss_image_sft_int8_convrot.safetensors) | MOSS-Image-SFT 底模 | `ComfyUI/models/diffusion_models/` |
| [`qwen3.5_9b_bf16.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/tree/main/text_encoders) | 文本编码器 | `ComfyUI/models/text_encoders/` |
| [`flux2-vae_small.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/vae/flux2-vae_small.safetensors) | VAE | `ComfyUI/models/vae/` |

文本编码器 [`qwen3.5_9b_int8_convrot.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/text_encoders/qwen3.5_9b_int8_convrot.safetensors) 只有一半大，想用就在 `CLIPLoader` 节点里选它。

校验值在 [SHA256SUMS.json](SHA256SUMS.json)。`moss_sft_turbo_v1_split_qkv.safetensors` 是同一个 LoRA，Q、K、V 分开存放，给训练工具和自己写的加载器用。

### 2. 打开工作流

在 ComfyUI 里打开下面任意一个文件，或者写成 `{"prompt": <文件内容>}` 发给 API：

- [8 步](workflows/moss_sft_turbo_8nfe_vanilla.api.json)
- [10 步](workflows/moss_sft_turbo_10nfe_vanilla.api.json)，更锐一些，也稍慢一些
- [8 步加两个画风 LoRA](workflows/moss_sft_turbo_8nfe_dual_lora.api.json)。还需要从 Civitai 下载 [Niji Sweet Spot v2](https://civitai.com/models/2554999?modelVersionId=3494135)（`NSS_MOSS_v2.safetensors`）和 [Wanderer's Sharp Details](https://civitai.com/models/2134096?modelVersionId=3415857)（`MOSSwSh4rpD3tails.safetensors`）。

### 3. 点运行

提示词、尺寸和种子可以随便改。自己搭图时用这些参数：

- `LoraLoaderModelOnly` 加载 Turbo LoRA，强度 1.0
- `ModelSamplingAuraFlow`，shift 5.0
- `BasicGuider`，也就是 CFG 1.0
- `euler` 配 `simple` 调度器，8 步或 10 步
- 不加 `SkipLayerGuidance`

画风 LoRA 接在 Turbo LoRA 后面。加一两个不会变慢，提示词不变时都是 1.63 秒。

请把 Turbo 当 LoRA 加载。合并进 INT8 底模会丢掉大部分效果，合并进 BF16 会带来噪声，原因见[报告](docs/TECH_REPORT_ZH.md#2-为什么不要合并-turbo)。

## 社区底模

Turbo 也能用在下面这些 MOSS 底模上，每个在 RTX 5080 上测了三条提示词。时间是提示词不变、换种子时的耗时。

| 底模 | 格式 | 25 步 | Turbo，8 步 | 说明 |
|---|---|---:|---:|---|
| [Dirty-Moss V3](https://civitai.com/models/3015644) | INT8 | 9.99 秒 | 1.75 秒 | 画面会偏亮 |
| [MOSS-Image 2.5D Anime](https://civitai.com/models/3013378) | INT8 | 9.94 秒 | 1.73 秒 | 强度保持 1.0 |
| [Moody Moss Mix V7.2](https://civitai.com/models/3007871) | FP8 | 16.49 秒 | 2.91 秒 | |
| [Realism By Stable Yogi v2.5](https://civitai.com/models/3014108) | FP8 | 16.43 秒 | 2.80 秒 | 强度 1.15 稍微更接近 25 步 |
| [MossYume v0.2](https://civitai.com/models/3050125) | INT8 | 10.05 秒 | 1.69 秒 | 画面有文字时用 10 步，8 步拼错过招牌 |

完整数据见 [community_compat.json](benchmarks/community_compat.json)。

## 与其他 8 步 LoRA 对比

24 条提示词，用自动指标和同种子的 25 步图比较。越接近 25 步那一行越好。

| 版本 | DINOv2 | SigLIP-2 图像 | 亮度偏移 | 锐度 | 换种子的变化 |
|---|---:|---:|---:|---:|---:|
| 25 步（参考） | 1.000 | 1.000 | 0.00 | 1.000 | 100% |
| Turbo，8 步 | 0.852 | 0.971 | +1.20 | 0.726 | 83.2% |
| Turbo，10 步 | 0.850 | 0.972 | +1.74 | 0.826 | 85.1% |
| DiffSynth，8 步 | 0.846 | 0.972 | +3.77 | 0.726 | 96.1% |
| Lodestones，8 步 | 0.816 | 0.959 | -0.47 | 0.382 | 95.4% |

全部指标和置信区间见[报告](docs/TECH_REPORT_ZH.md#4-24-题画质对比)，图片见[展示页](https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/#compare)。

## 局限

- 只能用于 MOSS-Image-SFT 和基于它训练的 LoRA。MOSS-Image-Base 请用 [MOSS-Image-Base Turbo](https://github.com/lepetitprince716-prog/moss-turbo-z3)。
- CFG 1.0 下反向提示词不起作用，要什么就写进正向提示词。
- 细小纹理比 25 步软，换种子时画面也更相似。10 步能找回一部分纹理。

## 分享你的耗时

这里的时间都来自一张 RTX 5080。想加上你的显卡，请用[这个表单](https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/benchmark-submit.html)。可以直接提交，可以发 GitHub issue，也可以复制文字。

## 许可证

[Apache-2.0](LICENSE)
