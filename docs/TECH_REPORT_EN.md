# MOSS SFT Turbo v1 technical report

## Summary

MOSS SFT Turbo v1 (Apache-2.0) is a LoRA that lets the 5B-parameter MOSS-Image-SFT model make images in 8 steps at CFG 1.0. The original uses 25 steps at CFG 2.5, which is 50 model passes. On an RTX 5080 at `1024x1024` with the INT8 ConvRot base and stock ComfyUI nodes, an image takes `2.81 s` with a new prompt (cold) and `1.64 s` when the prompt is already encoded (warm). The 25-step INT8 model takes `9.99 s` and `9.01 s`, so Turbo is `3.55x` and `5.50x` faster. A smaller W4A8 text encoder lowers the cold time to `2.09 s` and peak VRAM from `14.83 GiB` to `11.79 GiB`.

The LoRA changes the weights by only `0.119%` on average. That is about eight times smaller than the rounding error of the INT8 format, so merging it into an INT8 checkpoint loses most of it. Section 2 measures this on all 42 blocks. Loaded as a LoRA it keeps its full effect, and adding two style LoRAs does not slow it down (`1.63 s` warm).

In this report, "teacher" means the 25-step INT8 model that Turbo was trained to match.

---

## 1. Training

MOSS SFT differs fundamentally from `MOSS-Image-Base`: it already incorporates strong supervised fine-tuning priors for both anime illustration and 35mm documentary photography, operates cleanly at `CFG = 2.5` with `SkipLayerGuidance` disabled, and responds sensitively to large weight updates. To preserve both visual modalities and unseen community LoRA compatibility, I train a rank-256 Split-QKV LoRA (`256` target linear projections across all 42 DiT blocks) in four sequential stages (trajectory warmup + Stages A, B, and C) on a single 40 GB A100 GPU (`micro_batch_size = 1`, `effective_batch_size = 8`, peak VRAM `29.3 GiB`):

1. **Stage 1 Trajectory Warmup (Steps 1-250, LR `1.5e-5`)**: Flow trajectory matching against the 25-step `CFG 2.5` SFT teacher using a 10K precomputed Qwen3.5-9B SFW prompt embedding bank.
2. **Stage A Critic Warmup + DC-Exempt eDMD-PT (Steps 251-450, LR `1.0e-5`)**: 200 steps of critic warmup followed by distribution-matching distillation with Frobenius regularization (`frob_lambda = 1e-4`), DC-exempt spectral projection (`sap_preserve_dc_radius = 1`), and high-sigma anchoring (`k0_anchor_lambda = 0.10`).
3. **Stage B Structure & Luminance Anchoring (Steps 451-750, LR `1.0e-5`)**: Introduces DC moment preservation (`dc_moment_lambda = 0.02`), stronger tail anchoring (`pt_tail_power = 1.5`, high-sigma anchor `steps = 2`, `lambda = 0.15`), and low-noise chord velocity matching (`low_noise_vel_lambda = 0.05`) to suppress the brightness washout typical of pure DMD accelerators.
4. **Stage C High-Frequency Polish & Sqrt LR Decay (Steps 751-950, LR `1.0e-5 -> 2.86e-8`)**: Adds gentle high-frequency latent supervision (`hf_latent_lambda = 0.01`, `hf_sigma_cutoff = 0.45`) alongside square-root learning-rate annealing from step 775 to step 950.

Training uses stochastic LoRA-aware conditioning (`bare_style_prob = 0.40`, `pair_style_prob = 0.20`) over 5 SFW SFT style LoRAs (`ultra_real_moss_v3`, `moss_afterlight_v1`, `anireal_moss_lora_v1`, plus two custom gouache/cel style adapters), while keeping three published Civitai SFT LoRAs (`Niji Sweet Spot v2`, `[Moss] Realism Enhancer v1`, and `Wanderer's Sharp Details`) out of training for evaluation.

From the final step-950 EMA Split-QKV adapter (`1.11 GiB`), I also export a rank-256/768 block-diagonal Fused-QKV LoRA for ComfyUI (`1.48 GiB`). It gives the same result as the split file (`0.0` RMSE).

---

## 2. Why Turbo should not be merged

Speed LoRAs are often merged into a standalone quantized checkpoint (`W_star = W_0 + Delta -> Q(W_star)`). I measured what that does to Turbo on all 42 DiT blocks (166 Regular-Hadamard `H_256` ConvRot INT8 projections plus 2 BF16 boundary output projections) against both the official SFT BF16 and official SFT INT8 ConvRot checkpoints in double precision.

### 2.1 Error per layer type

| Projection Family | Layers | Mean `||Δ|| / ||W||` | INT8 Quant Err | `Quant / Δ` Ratio | Entries `< 0.5 LSB` | Exact Match vs Base INT8 | Effective `||Δ_q|| / ||Δ||` | Effective `Δ` Cosine | BF16-SR Signal Proj |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `proj.qkv` | 42 | `0.146%` | `0.852%` | `5.95x` | `99.79%` | `95.60%` | `3.97x` | `0.254` | `1.004` |
| `proj.o` | 40 | `0.124%` | `0.893%` | `7.27x` | `99.93%` | `96.43%` | `4.45x` | `0.225` | `1.001` |
| `proj.ffn_up_gate` | 42 | `0.126%` | `0.852%` | `7.03x` | `99.94%` | `96.26%` | `4.33x` | `0.235` | `1.008` |
| `proj.ffn_down` | 42 | `0.081%` | `0.906%` | `11.74x` | `100.00%` | `97.85%` | `5.62x` | `0.180` | `1.003` |
| **All 166 Quantized** | **166** | **`0.119%`** | **`0.876%`** | **`8.01x`** | **`99.91%`** | **`96.54%`** | **`4.59x`** | **`0.224`** | **`1.004`** |

### 2.2 What it does to the images

1. **Merged into INT8 ConvRot**: `99.91%` of the rotated changes are smaller than half an INT8 step, so rounding puts `96.54%` of all weights back on the values of the original INT8 checkpoint (weight cosine `0.999986`). The other `3.46%` jump by a full step. Together they form noise `4.59x` as large as the intended change, with a cosine of only `0.224` to it. In 8-step images this shows as grain (Laplacian ratio `1.378x` that of the LoRA), larger color error (`dE = 13.02`), six toes on bare feet and missing held objects.
2. **Merged into BF16 with stochastic rounding**: the change survives on average (signal projection `1.0041`, range `0.9993-1.0098`), but the 7-bit mantissa adds `0.166%` rounding noise, `1.40x` the size of the change (cosine `0.570`). On the 24 prompts, toes separate less cleanly and smooth skin shadows get faint red and green speckle. DINOv2 drops from `0.8518` to `0.8225`.
3. **Loaded as a LoRA**: `moss_sft_turbo_v1_comfy_fused_qkv.safetensors` is applied at run time, so the change is never rounded. On the RTX 5080 this costs no extra time: `1.64 s` warm, the same as other 8-step LoRAs, against `4.13 s` for the merged BF16 checkpoint.

---

## 3. Speed on an RTX 5080 16GB

Benchmarked on ComfyUI 0.46.0 with PyTorch CUDA, 1 warmup run + 2-3 timed runs per configuration, recording median and IQR across cold-prompt and cached-TE regimes, with 5 Hz `nvidia-smi` peak VRAM polling after `/free` (speedups computed from unrounded medians).

### 3.1 Time and memory at `1024x1024`

| Configuration | NFE | Cold E2E (IQR) | TE / DiT / VAE (Cold) | Warm E2E (IQR) | Peak VRAM | Speedup vs 25st INT8 (Cold / Warm) |
|---|---:|---:|---|---:|---:|---:|
| SFT 50st BF16 Reference (CFG 2.5) | 100 | `49.42 s` (`0.05 s`) | `1.12 / 47.66 / 0.10 s` | `47.59 s` (`0.19 s`) | `14.89 GiB` | `0.20x / 0.19x` |
| SFT 25st BF16 Teacher (CFG 2.5) | 50 | `25.76 s` (`0.76 s`) | `1.04 / 24.09 / 0.17 s` | `24.25 s` (`0.08 s`) | `14.89 GiB` | `0.39x / 0.37x` |
| SFT 50st INT8 Reference (CFG 2.5) | 100 | `18.38 s` (`0.48 s`) | `0.63 / 17.07 / 0.10 s` | `17.41 s` (`0.20 s`) | `14.89 GiB` | `0.54x / 0.52x` |
| SFT 25st INT8 Teacher (CFG 2.5) | 50 | `9.99 s` (`0.69 s`) | `0.64 / 8.69 / 0.12 s` | `9.01 s` (`0.20 s`) | `14.89 GiB` | `1.00x / 1.00x` |
| **Ours 8st Vanilla Fused LoRA** | **8** | **`2.81 s`** (`0.58 s`) | **`0.61 / 1.90 / 0.10 s`** | **`1.64 s`** (`0.05 s`) | **`14.83 GiB`** | **`3.55x / 5.50x`** |
| **Ours 10st Vanilla Fused LoRA** | **10** | **`3.22 s`** (`0.75 s`) | **`0.61 / 2.29 / 0.13 s`** | **`2.04 s`** (`0.02 s`) | **`14.89 GiB`** | **`3.10x / 4.42x`** |
| Ours 8st Vanilla Split LoRA | 8 | `2.84 s` (`0.74 s`) | `0.61 / 1.97 / 0.08 s` | `1.64 s` (`0.03 s`) | `14.89 GiB` | `3.52x / 5.50x` |
| Ours 8st + Row-W8A16 Slim TE | 8 | `3.60 s` (`1.00 s`) | `1.01 / 2.34 / 0.10 s` | `1.65 s` (`0.02 s`) | `12.73 GiB` | `2.78x / 5.46x` |
| **Ours 8st + W4A8 Slim TE** | **8** | **`2.09 s`** (`0.24 s`) | **`0.41 / 1.40 / 0.10 s`** | **`1.62 s`** (`0.01 s`) | **`11.79 GiB`** | **`4.77x / 5.56x`** |
| Ours 8st Fused LoRA (BF16 Base) | 8 | `5.83 s` (`0.83 s`) | `1.05 / 4.53 / 0.11 s` | `4.14 s` (`0.00 s`) | `14.80 GiB` | `1.71x / 2.18x` |
| DiffSynth 8st LoRA (INT8 Base) | 8 | `2.80 s` (`0.75 s`) | `0.61 / 1.85 / 0.12 s` | `1.63 s` (`0.19 s`) | `14.90 GiB` | `3.57x / 5.53x` |
| Lodestones 8st DMD LoRA (INT8 Base) | 8 | `2.81 s` (`0.75 s`) | `0.60 / 1.90 / 0.12 s` | `1.64 s` (`0.06 s`) | `14.89 GiB` | `3.55x / 5.50x` |

### 3.2 Larger images and extra LoRAs

At `1440x1440` (`2.07 MP`), MOSS SFT Turbo v1 renders in `4.60 s` cold / `3.61 s` warm vanilla (**5.53x** warm speedup vs the 25-step INT8 teacher at `19.97 s`) and `4.03 s` cold / `3.58 s` warm with W4A8 Slim TE (**5.58x** warm speedup).

With `LoraLoaderModelOnly` in ComfyUI 0.46.0, extra style LoRAs do not change the warm time: `1.63 s` for Turbo alone, with `Niji Sweet Spot v2`, with `Realism Enhancer v1`, and with `Niji Sweet Spot v2` and `Wanderer's Sharp Details` together.

---

## 4. Quality on 24 prompts

The benchmark has 24 SFW prompts ([list and seeds](../benchmarks/n24_manifest.json)): 11 anime/hand/barefoot/architecture/chiaroscuro prompts, 7 SFT-native photorealistic editorial/macro/typography/anime-action prompts, and 6 prompts with published Civitai LoRAs that were not used in training (2 `Niji Sweet Spot v2 @ 0.85`, 2 `[Moss] Realism Enhancer v1 @ 0.80`, and 2 dual stacks with `Wanderer's Sharp Details @ 0.55`). All 8 configurations were generated using identical seeds on the same SFT INT8 base (except the BF16 ablation) and scored against the 25-step INT8 Teacher using `facebook/dinov2-base`, `google/siglip2-base-patch16-384`, exact OKLab color math, luminance SSIM, Laplacian variance ratio, and 95% confidence intervals from 2,000 bootstrap resamples. All scores are automatic; nobody rated the images.

### 4.1 Similarity to the 25-step images

| Configuration | DINOv2 CLS (95% CI) | SigLIP-2 Img (95% CI) | SigLIP-2 Txt | SSIM | OKLab dL | OKLab dE | Chroma Ratio | Lap Ratio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Teacher 25st INT8 (50 NFE) | `1.0000` | `1.0000` | `0.1960` | `1.0000` | `+0.00` | `0.00` | `1.000` | `1.000` |
| Ours 8st + W4A8 Slim TE | `0.8669` `[0.833, 0.897]` | `0.9704` `[0.964, 0.976]` | `0.1936` | `0.5879` | `+1.18` | `11.05` | `0.976` | `0.750` |
| Ours 8st Vanilla LoRA | `0.8518` `[0.809, 0.889]` | `0.9710` `[0.965, 0.976]` | `0.1919` | `0.5900` | `+1.20` | `10.90` | `0.974` | `0.726` |
| Ours 10st Vanilla LoRA | `0.8497` `[0.813, 0.884]` | `0.9722` `[0.967, 0.977]` | `0.1942` | `0.5854` | `+1.74` | `11.03` | `0.976` | `0.826` |
| DiffSynth 8st LoRA | `0.8460` `[0.811, 0.882]` | `0.9719` `[0.965, 0.978]` | `0.1940` | `0.6096` | `+3.77` | `11.27` | `1.009` | `0.726` |
| Lodestones 8st DMD LoRA | `0.8161` `[0.763, 0.863]` | `0.9593` `[0.948, 0.969]` | `0.1926` | `0.5138` | `-0.47` | `12.34` | `0.998` | `0.382` |
| For comparison: Turbo merged into BF16 | `0.8225` `[0.780, 0.863]` | `0.9674` `[0.961, 0.973]` | `0.1959` | `0.5196` | `+1.61` | `12.92` | `0.975` | `0.907` |
| For comparison: Turbo merged into INT8 | `0.8302` `[0.790, 0.871]` | `0.9686` `[0.963, 0.974]` | `0.1958` | `0.5193` | `+2.02` | `13.02` | `0.991` | `0.993` |

With the W4A8 text encoder the images stay close to those with the BF16 encoder (`DINOv2 = 0.9431`, `SigLIP-2 = 0.9882`, `SSIM = 0.8441`, `PSNR = 22.30 dB`, `OKLab dL = -0.02`).

### 4.2 Style LoRAs and variety between seeds

To see whether Turbo weakens style LoRAs, I rendered the 6 LoRA prompts (`p19-p24`) with and without the LoRA and compared the size of the change with the change at 25 steps. `1.000x` means equally large.

| Configuration | Pixel L1 | OKLab dE | DINOv2 | SigLIP-2 |
|---|---:|---:|---:|---:|
| Ours 10st | `0.942x` | `0.932x` | `0.749x` | `0.917x` |
| Ours 8st | `0.890x` | `0.888x` | `0.722x` | `0.870x` |
| DiffSynth 8st | `1.197x` | `1.162x` | `0.997x` | `1.525x` |
| Lodestones 8st DMD | `1.114x` | `1.104x` | `1.551x` | `1.244x` |

Ours at 10 steps is closest on three of the four measures; DiffSynth is closest on DINOv2. On `p19` with `Niji Sweet Spot v2`, DiffSynth melts the left eye and reverses a hand. Lodestones smooths skin pores away on the LoRA prompts (`Lap = 0.389`).

Across 4 seeds on 6 prompts (24 images per configuration), `Ours 8st` has the same SigLIP spread as the teacher (`0.0373`), `95.5%` of its pixel RMSE spread (`66.71` vs `69.87`) and `83.2%` of its DINOv2 spread (`0.1750` vs `0.2104`). `Ours 10st` reaches `98.6%` and `85.1%`. DiffSynth (`96.1%`) and Lodestones (`95.4%`) keep more DINOv2 spread, so their images vary more between seeds.

### 4.3 Community checkpoints

I also ran Turbo on five public Civitai MOSS finetunes and merges, with stock `UNETLoader` and `LoraLoaderModelOnly`. They cover `INT8 ConvRot`, `FP8-scaled`, `clean-FP8`, and `SFT INT8` (3 matched prompts covering 35mm photography, anime/semi-real portrait, and street signage; each checkpoint scored against its own 25-step CFG 2.5 baseline; data in [`community_compat.json`](../benchmarks/community_compat.json)):

| Community Checkpoint | Quant | Own 25st Warm | 8st `@1.0` Warm | 8st DINO / SigLIP / dL / Lap | 10st `@1.0` (DINO / Lap) | `8st @1.15` DINO |
|---|---|---:|---:|---|---|---:|
| Dirty-Moss V3 (`3015644`) | `INT8 ConvRot` | `9.99 s` | `1.75 s` (`5.71x`) | `0.9250` / `0.9702` / `+4.26` / `0.835` | `2.06 s` (`0.9317` / `0.907`) | `0.9295` |
| MOSS-Image 2.5D Anime (`3013378`) | `SFT INT8` | `9.94 s` | `1.73 s` (`5.75x`) | `0.9093` / `0.9694` / `+0.39` / `0.651` | `2.06 s` (`0.9264` / `0.791`) | `0.8788` |
| Moody Moss Mix V7.2 (`3007871`) | `clean-FP8` | `16.49 s` | `2.91 s` (`5.67x`) | `0.8564` / `0.9794` / `-0.38` / `0.650` | `3.42 s` (`0.8822` / `0.759`) | `0.8528` |
| Realism By Stable Yogi v2.5 (`3014108`) | `FP8-scaled` | `16.43 s` | `2.80 s` (`5.87x`) | `0.8224` / `0.9644` / `+0.38` / `0.538` | `3.40 s` (`0.8293` / `0.592`) | `0.8488` |
| MossYume v0.2 (`3050125`) | `INT8 ConvRot` | `10.05 s` | `1.69 s` (`5.95x`) | `0.8266` / `0.9716` / `-0.16` / `0.420` | `2.09 s` (`0.8344` / `0.517`) | `0.8457` |

All five loaded and rendered without errors, `5.67x-5.95x` faster at 8 steps with a warm prompt. Three things to know: (1) on RTX 5080, `INT8 ConvRot` checkpoints (`1.69-1.75 s`) run roughly `1.65x` faster per step than `FP8` checkpoints (`2.80-2.91 s`); (2) `Dirty-Moss V3` shows a noticeable `+4.26` OKLab lightness lift relative to its own 25-step baseline while preserving analog skin grain and signage cleanly (`0.9317` DINOv2 / `0.907` Laplacian at 10 steps); and (3) on heavily anime-shifted `MossYume v0.2`, 8-step Laplacian energy drops to `0.420` with a 1-letter storefront sign error that resolves cleanly at `10` steps (`Lap 0.517`, exact spelling restored).

---

## 5. Limitations and files

- **Models**: MOSS SFT Turbo v1 targets only MOSS SFT checkpoints and SFT-trained LoRAs. For `MOSS-Image-Base`, use [MOSS-Image-Base Turbo](https://github.com/lepetitprince716-prog/moss-turbo-z3).
- **Files**: the workflows are in [`workflows/`](../workflows/), the prompt list and results are in [`benchmarks/`](../benchmarks/), and the checksums are in [`SHA256SUMS.json`](../SHA256SUMS.json).
