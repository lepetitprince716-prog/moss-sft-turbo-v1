# MOSS SFT Turbo v1

8-step CFG-free acceleration LoRA for the 5B MOSS SFT image transformer (Apache-2.0).

On an NVIDIA RTX 5080 (ComfyUI 0.46.0, `1024x1024`), MOSS SFT Turbo v1 renders in **2.81 s cold / 1.64 s warm** with stock ComfyUI nodes (zero custom nodes required), cutting latency **3.55x cold / 5.50x warm** versus the 25-step INT8 teacher (`9.99 s` / `9.01 s`) and **17.57x cold / 29.03x warm** versus the 50-step BF16 reference (`49.42 s` / `47.59 s`). Pairing with the quantized W4A8 Slim text encoder drops cold latency to **2.09 s** (`4.77x` vs 25-step INT8) and peak VRAM to **11.79 GiB**.

- **Interactive Showcase**: https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/
- **Community Hardware Benchmark Form (Voluntary, Quick & Detailed)**: https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/benchmark-submit.html
- **Weights (Hugging Face)**: https://huggingface.co/kefallrain/moss-sft-turbo-v1
- **Weights (ModelScope China Mirror)**: https://modelscope.cn/models/mypr1nce/moss-sft-turbo-v1
- **Technical Report**: [English](docs/TECH_REPORT_EN.md) | [中文](docs/TECH_REPORT_ZH.md) | [Agent Quickstart](AGENTS_QUICKSTART.md)
- **Companion Base Release**: [MOSS-Image-Base Turbo v1](https://github.com/lepetitprince716-prog/moss-turbo-z3)

---

## Why Unmerged LoRAs Only (Sub-LSB Quantization Erasure)

Unlike our Base Turbo release, MOSS SFT Turbo v1 ships **only unmerged LoRA files** (`comfy_fused_qkv` and `split_qkv`) and intentionally does **not** ship pre-merged INT8 or BF16 standalone checkpoints.

Across all 42 DiT blocks (166 quantized projections + 2 BF16 boundary projections), our surgical SFT acceleration LoRA has a mean relative weight delta of only **`0.119%`** (`0.143%` across 256 split adapters). Measuring pre-merged checkpoints against the official base checkpoint reveals why static merging fails in this low-norm regime:

| Export Format | Mean Error vs Exact Target | Signal Alignment (Cos) | Effect on Surgical `0.119%` Delta | Release Decision |
|---|---:|---:|---|---|
| **Unmerged ComfyUI Fused-QKV LoRA (`1.48 GiB`)** | **`0.000%`** (`0.0` RMSE vs split) | **`1.000`** | Exact runtime application; zero quantization loss | **SHIP (Primary)** |
| **Unmerged Diffusers Split-QKV LoRA (`1.11 GiB`)** | **`0.000%`** | **`1.000`** | Exact native Q/K/V adapters for Diffusers/PEFT | **SHIP (Diffusers)** |
| Static Pre-Merge BF16 Stochastic (`9.47 GiB`) | `0.166%` (`1.40x` delta) | `0.570` | Orthogonal rounding noise degrades toes & 35mm skin chroma | **Not Shipped** |
| Static Pre-Merge INT8 ConvRot (`5.06 GiB`) | `0.876%` (`8.01x` delta) | `0.224` | `99.91%` below `0.5 LSB`; `96.54%` identical to base INT8; `3.46%` flips add `4.59x` shot noise | **Not Shipped** |

Keeping MOSS SFT Turbo v1 as an unmerged LoRA preserves 100% of the distilled weights, adds `+0.00 s` warm overhead when stacking up to two additional style LoRAs (`1.63 s` warm on RTX 5080), and works cleanly on top of any official SFT INT8 ConvRot or BF16 checkpoint.

---

## 3-Step Quickstart (ComfyUI, Zero Custom Nodes)

1. Download **`moss_sft_turbo_v1_comfy_fused_qkv.safetensors`** (`1.48 GiB`) into `ComfyUI/models/loras/`.
2. Load your official MOSS SFT checkpoint (INT8 ConvRot recommended for 16 GB-class GPUs, or BF16 on 24 GB+ GPUs) with `UNETLoader`, then attach `LoraLoaderModelOnly` at **strength `1.0`**.
3. Use `ModelSamplingAuraFlow` (**shift `5.0`**), `BasicGuider` or `CFGGuider` (**CFG `1.0`**), `KSamplerSelect` (**`euler`**), `BasicScheduler` (**`simple`**, **`8` steps**; or **`10` steps** for extra micro-detail), with **SkipLayerGuidance OFF**.

Ready-to-load API graphs are included in `workflows/`:
- `workflows/moss_sft_turbo_8nfe_vanilla.api.json`: Vanilla ComfyUI 8-step graph (`2.81 s` cold / `1.64 s` warm on RTX 5080)
- `workflows/moss_sft_turbo_10nfe_vanilla.api.json`: Vanilla ComfyUI 10-step high-detail graph (`3.22 s` cold / `2.04 s` warm)
- `workflows/moss_sft_turbo_8nfe_w4a8_slim.api.json`: W4A8 Slim text encoder fast stack (`2.09 s` cold / `1.62 s` warm, `11.79 GiB` VRAM)
- `workflows/moss_sft_turbo_8nfe_dual_lora.api.json`: 3-LoRA stack (Turbo + two community style LoRAs at `1.63 s` warm)

---

## Verified Release Artifacts & SHA-256

| File | Format | Exact Bytes | Size | SHA-256 |
|---|---|---:|---:|---|
| `moss_sft_turbo_v1_comfy_fused_qkv.safetensors` | ComfyUI Fused-QKV LoRA (rank 256/768 block-diag) | `1,590,653,336` | `1.48 GiB` | `62528076f280bde52211d93c26a01da179dbca3e4df6b42b5dc372f923d8a65a` |
| `moss_sft_turbo_v1_split_qkv.safetensors` | Diffusers / PEFT Split-QKV LoRA (rank 256) | `1,194,320,168` | `1.11 GiB` | `ebd81f70c4b866c60a915b3518e2b3cb4b9fc44bb7854680d2412864b29f118f` |

---

## Hardware Benchmarks (NVIDIA RTX 5080 16GB, ComfyUI 0.46.0)

All latencies are medians of 2-3 timed runs after 1 warmup (`1024x1024`, Qwen3.5-9B TE, Flux2 VAE, 5 Hz `nvidia-smi` peak VRAM polling; speedups computed from unrounded medians).

| Configuration | NFE | Cold Prompt E2E | DiT Time | Cached-TE Warm E2E | Peak VRAM | Speedup vs 25st INT8 (Warm) |
|---|---:|---:|---:|---:|---:|---:|
| SFT 50-step BF16 Reference (CFG 2.5) | 100 | `49.42 s` | `47.66 s` | `47.59 s` | `14.89 GiB` | `0.19x` |
| SFT 25-step BF16 Teacher (CFG 2.5) | 50 | `25.76 s` | `24.09 s` | `24.25 s` | `14.89 GiB` | `0.37x` |
| SFT 50-step INT8 Reference (CFG 2.5) | 100 | `18.38 s` | `17.07 s` | `17.41 s` | `14.89 GiB` | `0.52x` |
| SFT 25-step INT8 Teacher (CFG 2.5) | 50 | `9.99 s` | `8.69 s` | `9.01 s` | `14.89 GiB` | `1.00x` |
| **MOSS SFT Turbo v1 (8st Vanilla LoRA)** | **8** | **`2.81 s`** | **`1.90 s`** | **`1.64 s`** | **`14.83 GiB`** | **`5.50x`** |
| **MOSS SFT Turbo v1 (10st Vanilla LoRA)** | **10** | **`3.22 s`** | **`2.29 s`** | **`2.04 s`** | **`14.89 GiB`** | **`4.42x`** |
| **MOSS SFT Turbo v1 (8st + W4A8 Slim TE)** | **8** | **`2.09 s`** | **`1.40 s`** | **`1.62 s`** | **`11.79 GiB`** | **`5.56x`** |
| MOSS SFT Turbo v1 (8st on BF16 Base) | 8 | `5.83 s` | `4.53 s` | `4.14 s` | `14.80 GiB` | `2.18x` |

### Multi-Resolution Scaling (RTX 5080)

| Resolution | Megapixels | 25st INT8 Teacher (Cold / Warm) | Ours 8st Vanilla (Cold / Warm) | Ours 8st + W4A8 TE (Cold / Warm) |
|---|---:|---:|---:|---:|
| `832x1248` | `1.04 MP` | `9.55 s` / `8.97 s` | `2.81 s` / `1.65 s` | `2.08 s` / `1.67 s` |
| `1024x1024` | `1.05 MP` | `9.68 s` / `9.05 s` | `2.82 s` / `1.65 s` | `2.09 s` / `1.68 s` |
| `1248x832` | `1.04 MP` | `9.99 s` / `8.66 s` | `2.81 s` / `1.62 s` | `2.08 s` / `1.64 s` |
| `960x1440` | `1.38 MP` | `13.21 s` / `12.31 s` | `3.35 s` / `2.21 s` | `2.65 s` / `2.20 s` |
| `1280x1280` | `1.64 MP` | `15.78 s` / `14.99 s` | `3.78 s` / `2.67 s` | `3.12 s` / `2.66 s` |
| `1440x1440` | `2.07 MP` | `20.72 s` / `19.97 s` | `4.60 s` / `3.61 s` | `4.03 s` / `3.58 s` |

### Zero-Overhead Community LoRA Stacking (`1024x1024`, RTX 5080)

Stacking unseen published SFT style LoRAs after MOSS SFT Turbo v1 adds zero warm latency penalty:
- Turbo LoRA only: `1.63 s` warm (`2.74 s` cold)
- + 1 Unseen Style LoRA (`Niji Sweet Spot v2` or `Realism Enhancer v1`): `1.63 s` warm (`2.87-2.88 s` cold)
- + 2 Unseen Style LoRAs (`Niji Sweet Spot v2` + `Wanderer's Sharp Details`, 3 LoRAs total): **`1.63 s` warm** (`2.95 s` cold)

---

## N=24 Multi-Genre Blind Benchmark vs Competitors

Evaluated across 24 matched SFW prompts spanning anime portraits, complex hands, barefoot anatomy, 35mm editorial photography, street typography, and unseen published Civitai SFT LoRAs (`Niji Sweet Spot v2`, `Realism Enhancer v1`, `Wanderer's Sharp Details`), scored against the 25-step INT8 Teacher with 2,000-resample 95% bootstrap confidence intervals.

| Method (Same SFT INT8 Base) | DINOv2 CLS (95% CI) | SigLIP-2 Img | SigLIP-2 Txt | SSIM | OKLab dL | OKLab dE | Lap Ratio | Unseen LoRA dE Ratio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 25-step INT8 Teacher (50 NFE) | `1.0000` | `1.0000` | `0.1960` | `1.0000` | `+0.00` | `0.00` | `1.000` | `1.000x` |
| **Ours 8st + W4A8 Slim TE** | **`0.8669`** `[0.833, 0.897]` | `0.9704` | `0.1936` | `0.5879` | **`+1.18`** | `11.05` | `0.750` | n/a |
| **Ours 8st Vanilla LoRA** | **`0.8518`** `[0.809, 0.889]` | `0.9710` | `0.1919` | `0.5900` | **`+1.20`** | **`10.90`** | `0.726` | `0.888x` |
| **Ours 10st Vanilla LoRA** | `0.8497` `[0.813, 0.884]` | **`0.9722`** | **`0.1942`** | `0.5854` | `+1.74` | `11.03` | **`0.826`** | **`0.932x`** |
| DiffSynth 8st LoRA | `0.8460` `[0.811, 0.882]` | `0.9719` | `0.1940` | `0.6096` | `+3.77` | `11.27` | `0.726` | `1.162x` |
| Lodestones 8st DMD LoRA | `0.8161` `[0.763, 0.863]` | `0.9593` | `0.1926` | `0.5138` | `-0.47` | `12.34` | `0.382` | `1.104x` |

Key takeaways:
- **Color and Exposure Stability**: DiffSynth shifts global lightness by `+3.77` OKLab L* (3.1x larger over-brightening than Ours 8st `+1.20`) and loses prompt details on close inspection (dropped book, extra hand on 35mm portraits, melted eye under unseen Niji v2).
- **Texture Preservation**: Lodestones 8st DMD collapses high-frequency Laplacian energy to `0.382x` Teacher (waxy, over-smoothed skin on 35mm portraits and Realism Enhancer renders), whereas Ours retains `0.726x` at 8 steps and `0.826x` at 10 steps.
- **Unseen LoRA Fidelity & Trade-offs**: Ours tracks unseen style LoRA response smoothly (`0.888x-0.932x` vs Teacher) without structural overshoot, while preserving `100.0%` of Teacher SigLIP 4-seed diversity (`0.0373` vs `0.0373`) and `95.5%` pixel RMSE spread (`83.2%` DINO spread; DiffSynth `96.1%` and Lodestones `95.4%` exhibit slightly higher DINO pose spread alongside weaker teacher alignment on close inspection).

---

## Community MOSS Checkpoint Compatibility (N=3 Cross-Genre Probe, RTX 5080)

Because MOSS SFT Turbo v1 ships as an unmerged LoRA, we tested stock `UNETLoader` + `LoraLoaderModelOnly` loading directly on five popular public Civitai MOSS finetunes/merges spanning `INT8 ConvRot`, `FP8-scaled`, `clean-FP8`, and `SFT INT8` (3 matched prompts covering 35mm photography, anime/semi-real portrait, and street signage; each checkpoint scored against its **own** 25-step CFG 2.5 baseline; full machine-readable data in [benchmarks/community_compat.json](benchmarks/community_compat.json)):

| Community Checkpoint | Quant Format | Own 25st Warm | Turbo 8st `@1.0` Warm (Speedup) | 8st DINO / SigLIP / dL / Lap | Turbo 10st `@1.0` (DINO / Lap) | `8st @1.15` DINO | Objective Notes |
|---|---|---:|---:|---|---|---:|---|
| [Dirty-Moss V3](https://civitai.com/models/3015644) | `INT8 ConvRot` | `9.99 s` | **`1.75 s`** (`5.71x`) | **`0.9250`** / `0.9702` / `+4.26` / `0.835` | `2.06 s` (**`0.9317`** / **`0.907`**) | `0.9295` | Preserves photorealism & signage; noticeable `+4.26` brighter lift vs own 25st |
| [MOSS-Image 2.5D Anime](https://civitai.com/models/3013378) | `SFT INT8` | `9.94 s` | **`1.73 s`** (`5.75x`) | **`0.9093`** / `0.9694` / `+0.39` / `0.651` | `2.06 s` (**`0.9264`** / `0.791`) | `0.8788` | High 2.5D fidelity & low color drift (`dE 6.28`); avoid overdriving strength |
| [Moody Moss Mix V7.2](https://civitai.com/models/3007871) | `clean-FP8` | `16.49 s` | **`2.91 s`** (`5.67x`) | `0.8564` / **`0.9794`** / `-0.38` / `0.650` | `3.42 s` (`0.8822` / `0.759`) | `0.8528` | Zero-error FP8 load; lowest exposure drift (`-0.38 dL`) |
| [Realism By Stable Yogi v2.5](https://civitai.com/models/3014108) | `FP8-scaled` | `16.43 s` | **`2.80 s`** (`5.87x`) | `0.8224` / `0.9644` / `+0.38` / `0.538` | `3.40 s` (`0.8293` / `0.592`) | **`0.8488`** | Zero-error FP8-scaled load; `1.15` strength slightly improves alignment |
| [MossYume v0.2](https://civitai.com/models/3050125) | `INT8 ConvRot` | `10.05 s` | **`1.69 s`** (`5.95x`) | `0.8266` / `0.9716` / `-0.16` / `0.420` | `2.09 s` (`0.8344` / `0.517`) | `0.8457` | Clean anime at 8st, but `Lap 0.420` & 1-letter sign typo at 8st; **use `10st @ 1.0`** for text |

Practical findings from this probe:
- **Zero load failures across quant formats**: All 5 checkpoints (`INT8 ConvRot`, `FP8-scaled`, `clean-FP8`, `SFT INT8`) loaded and rendered cleanly with stock ComfyUI nodes (`5.67x-5.95x` warm speedup at 8 steps).
- **Throughput gap between INT8 ConvRot and FP8 on RTX 5080**: `INT8 ConvRot` runs in `1.69-1.75 s` warm at 8 steps versus `2.80-2.91 s` for `FP8` checkpoints (~`1.65x` faster per step).
- **Recommended default**: Keep strength at **`1.0`** (`8` steps default, **`10` steps** for heavily stylized anime finetunes or dense signage); only raise strength toward `1.15` selectively if a heavy photorealism finetune looks slightly under-converged.

---

## Community Hardware Benchmark Collection (Voluntary)

Hardware timings above were measured strictly on a single NVIDIA RTX 5080 16GB. If you would like to share real timings from your GPU (RTX 30/40/50 series, AMD, or Apple Silicon), we host a voluntary benchmark form with both a **15-second Quick Mode** and a **Detailed Mode** (no personal data collected; supports 1-click GitHub Issue submission or 1-click plain-text copy):
- **Online Form**: https://lepetitprince716-prog.github.io/moss-sft-turbo-v1/benchmark-submit.html
- **GitHub Issue Template**: https://github.com/lepetitprince716-prog/moss-sft-turbo-v1/issues/new?template=hardware-benchmark.yml

---

## Scope & Known Limitations

- Designed strictly for **MOSS SFT** checkpoints and SFT-trained community LoRAs; do not apply to `MOSS-Image-Base` (use [MOSS-Image-Base Turbo v1](https://github.com/lepetitprince716-prog/moss-turbo-z3) instead).
- At `CFG 1.0`, negative prompts are ignored by design. Keep subjects, lighting, and hands clearly specified in the positive prompt.
- Use plain `euler` / `simple` with `ModelSamplingAuraFlow` shift `5.0` and `SkipLayerGuidance` disabled. Second-order samplers and custom CFG accelerators are not recommended.
- Hardware timings in this release are measured live on an NVIDIA RTX 5080 16GB (ComfyUI 0.46.0); no estimated or extrapolated timings for other GPUs are reported. Peak VRAM is `14.83 GiB` vanilla and `11.79 GiB` with W4A8 Slim TE (targeting 16 GB-class GPUs).

## License

Released under the [Apache License 2.0](LICENSE).
