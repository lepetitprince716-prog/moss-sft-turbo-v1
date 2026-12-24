# MOSS SFT Turbo v1

[![HF SFT Turbo](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fmoss-sft-turbo-v1%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20SFT%20Turbo&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/moss-sft-turbo-v1) [![HF Base Turbo](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fmoss-turbo-z3%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20Base%20Turbo&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/moss-turbo-z3) [![HF Accel Suite](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fcomfyui-moss-accel%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20Accel%20Suite&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/comfyui-moss-accel) [![HF LatentSR](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fhuggingface.co%2Fapi%2Fmodels%2Fkefallrain%2Fcomfyui-moss-sr%3Fexpand%3DdownloadsAllTime&query=%24.downloadsAllTime&label=HF%20LatentSR&logo=huggingface&logoColor=black&color=FFD21E)](https://huggingface.co/kefallrain/comfyui-moss-sr) [![MOSS HF Collection](https://img.shields.io/badge/HF%20Collection-MOSS%20Suite-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/collections/kefallrain/moss-and-fast-image-gen-suite-6b1e1b23429ea80612c70a82)

A LoRA that makes MOSS-Image-SFT images in 8 steps instead of 25. For ComfyUI, no custom nodes.

| 1024×1024, RTX 5080 16 GB | 25 steps | Turbo, 8 steps | Turbo, 10 steps |
|---|---:|---:|---:|
| New prompt | 9.99 s | **2.81 s** | 3.22 s |
| Same prompt, new seed | 9.01 s | **1.64 s** | 2.04 s |

Time for a whole image with the INT8 model in ComfyUI 0.46.0. Peak VRAM is about 14.9 GiB.

[Showcase](https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/) · [Hugging Face](https://huggingface.co/kefallrain/moss-sft-turbo-v1) · [ModelScope](https://modelscope.cn/models/mypr1nce/moss-sft-turbo-v1) · [Technical report](docs/TECH_REPORT_EN.md) · [For agents](AGENTS_QUICKSTART.md) · [中文](README.zh-CN.md)

## Quickstart

Use ComfyUI 0.46 or later.

### 1. Download four files

| File | Use | Folder |
|---|---|---|
| [`moss_sft_turbo_v1_comfy_fused_qkv.safetensors`](https://huggingface.co/kefallrain/moss-sft-turbo-v1/resolve/main/moss_sft_turbo_v1_comfy_fused_qkv.safetensors) (1.48 GiB) | Turbo LoRA | `ComfyUI/models/loras/` |
| [`moss_image_sft_int8_convrot.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/diffusion_models/moss_image_sft_int8_convrot.safetensors) | MOSS-Image-SFT | `ComfyUI/models/diffusion_models/` |
| [`qwen3.5_9b_bf16.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/tree/main/text_encoders) | Text encoder | `ComfyUI/models/text_encoders/` |
| [`flux2-vae_small.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/vae/flux2-vae_small.safetensors) | VAE | `ComfyUI/models/vae/` |

The text encoder [`qwen3.5_9b_int8_convrot.safetensors`](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/text_encoders/qwen3.5_9b_int8_convrot.safetensors) is half the size. To use it, pick it in the `CLIPLoader` node.

[SHA256SUMS.json](SHA256SUMS.json) has the checksums. `moss_sft_turbo_v1_split_qkv.safetensors` holds the same LoRA with Q, K and V kept apart, for training tools and custom loaders.

### 2. Open a workflow

Open one of these files in ComfyUI, or send it to the API as `{"prompt": <file content>}`:

- [8 steps](workflows/moss_sft_turbo_8nfe_vanilla.api.json)
- [10 steps](workflows/moss_sft_turbo_10nfe_vanilla.api.json), sharper and a little slower
- [8 steps with two style LoRAs](workflows/moss_sft_turbo_8nfe_dual_lora.api.json). It also needs [Niji Sweet Spot v2](https://civitai.com/models/2554999?modelVersionId=3494135) (`NSS_MOSS_v2.safetensors`) and [Wanderer's Sharp Details](https://civitai.com/models/2134096?modelVersionId=3415857) (`MOSSwSh4rpD3tails.safetensors`) from Civitai.

### 3. Press Run

Change the prompt, size and seed as you like. If you build your own graph, use these settings:

- `LoraLoaderModelOnly` with the Turbo LoRA at strength 1.0
- `ModelSamplingAuraFlow` with shift 5.0
- `BasicGuider`, which is CFG 1.0
- `euler` with the `simple` scheduler, 8 or 10 steps
- no `SkipLayerGuidance`

Add style LoRAs after the Turbo LoRA. One or two of them do not slow it down: 1.63 s with the same prompt.

Load Turbo as a LoRA. Merging it into an INT8 checkpoint loses most of its effect, and merging it into BF16 adds noise. The [report](docs/TECH_REPORT_EN.md#2-why-turbo-should-not-be-merged) explains why.

## Community checkpoints

Turbo also runs on these MOSS checkpoints, tested with three prompts each on an RTX 5080. Times are for the same prompt with a new seed.

| Checkpoint | Format | 25 steps | Turbo, 8 steps | Note |
|---|---|---:|---:|---|
| [Dirty-Moss V3](https://civitai.com/models/3015644) | INT8 | 9.99 s | 1.75 s | Images come out brighter |
| [MOSS-Image 2.5D Anime](https://civitai.com/models/3013378) | INT8 | 9.94 s | 1.73 s | Keep the strength at 1.0 |
| [Moody Moss Mix V7.2](https://civitai.com/models/3007871) | FP8 | 16.49 s | 2.91 s | |
| [Realism By Stable Yogi v2.5](https://civitai.com/models/3014108) | FP8 | 16.43 s | 2.80 s | Strength 1.15 is slightly closer to 25 steps |
| [MossYume v0.2](https://civitai.com/models/3050125) | INT8 | 10.05 s | 1.69 s | Use 10 steps for text; 8 steps misspelled a sign |

The full numbers are in [community_compat.json](benchmarks/community_compat.json).

## Comparison with other 8-step LoRAs

24 prompts, scored by automatic metrics against the 25-step image with the same seed. The closer to the 25-step row, the better.

| Version | DINOv2 | SigLIP-2 image | Brightness shift | Sharpness | Variety between seeds |
|---|---:|---:|---:|---:|---:|
| 25 steps (reference) | 1.000 | 1.000 | 0.00 | 1.000 | 100% |
| Turbo, 8 steps | 0.852 | 0.971 | +1.20 | 0.726 | 83.2% |
| Turbo, 10 steps | 0.850 | 0.972 | +1.74 | 0.826 | 85.1% |
| DiffSynth, 8 steps | 0.846 | 0.972 | +3.77 | 0.726 | 96.1% |
| Lodestones, 8 steps | 0.816 | 0.959 | -0.47 | 0.382 | 95.4% |

The [report](docs/TECH_REPORT_EN.md#4-quality-on-24-prompts) has all metrics and confidence intervals, and the [showcase](https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/#compare) has the images.

## Limitations

- It works with MOSS-Image-SFT and LoRAs trained on it. For MOSS-Image-Base, use [MOSS-Image-Base Turbo](https://github.com/lepetitprince716-prog/moss-turbo-z3).
- The negative prompt has no effect at CFG 1.0. Say what you want in the prompt.
- Fine texture is softer than at 25 steps, and different seeds look more alike. 10 steps recover some of the texture.

## Share your timings

These times come from one RTX 5080. To add yours, use the [form](https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/benchmark-submit.html). You can submit it directly, open a GitHub issue, or copy the text.

## License

[Apache-2.0](LICENSE)
