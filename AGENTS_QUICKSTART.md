# MOSS SFT Turbo v1: quickstart for agents and scripts

How to download MOSS SFT Turbo v1 and call it through the ComfyUI API. No custom nodes are needed. Use ComfyUI 0.46 or later.

## Files

| File | From | Folder |
|---|---|---|
| `moss_sft_turbo_v1_comfy_fused_qkv.safetensors` (1.48 GiB), Turbo LoRA | [kefallrain/moss-sft-turbo-v1](https://huggingface.co/kefallrain/moss-sft-turbo-v1) | `ComfyUI/models/loras/` |
| `moss_image_sft_int8_convrot.safetensors`, base model | [Comfy-Org/MOSS-Image](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/diffusion_models/moss_image_sft_int8_convrot.safetensors) | `ComfyUI/models/diffusion_models/` |
| `qwen3.5_9b_bf16.safetensors`, text encoder | [Comfy-Org/MOSS-Image](https://huggingface.co/Comfy-Org/MOSS-Image/tree/main/text_encoders) | `ComfyUI/models/text_encoders/` |
| `flux2-vae_small.safetensors`, VAE | [Comfy-Org/MOSS-Image](https://huggingface.co/Comfy-Org/MOSS-Image/resolve/main/vae/flux2-vae_small.safetensors) | `ComfyUI/models/vae/` |

```bash
hf download kefallrain/moss-sft-turbo-v1 moss_sft_turbo_v1_comfy_fused_qkv.safetensors --local-dir ComfyUI/models/loras

# or from ModelScope
modelscope download --model mypr1nce/moss-sft-turbo-v1 moss_sft_turbo_v1_comfy_fused_qkv.safetensors --local_dir ComfyUI/models/loras
```

Checksums are in [SHA256SUMS.json](SHA256SUMS.json).

## Settings

- Base model: MOSS-Image-SFT, not MOSS-Image-Base
- Turbo LoRA: `LoraLoaderModelOnly`, strength 1.0
- Steps: 8, or 10 for more detail
- CFG: 1.0 with `BasicGuider`; the negative prompt is not used
- Sampler and scheduler: `euler`, `simple`. Do not use AB2, TCFG or DPM-SDE
- `ModelSamplingAuraFlow(shift=5.0, sampling="flow")`
- No `SkipLayerGuidance`
- Style LoRAs: trained on MOSS-Image-SFT, one `LoraLoaderModelOnly` each, after the Turbo LoRA

## Python caller

Run this from the root of this repository. It uses the standard library only.

```python
import json, urllib.request
from pathlib import Path

COMFY_URL = "http://127.0.0.1:8188"
graph = json.loads(Path("workflows/moss_sft_turbo_8nfe_vanilla.api.json").read_text())
for node in graph.values():
    if node["_meta"]["title"] == "PosEncode":
        node["inputs"]["text"] = "Candid 35mm editorial portrait of a watchmaker in warm workshop light."
    if node["_meta"]["title"] == "Noise":
        node["inputs"]["noise_seed"] = 42

req = urllib.request.Request(
    f"{COMFY_URL}/prompt",
    data=json.dumps({"prompt": graph}).encode("utf-8"),
    headers={"Content-Type": "application/json"},
)
print(json.loads(urllib.request.urlopen(req).read()))
```

It prints the `prompt_id`. The image is saved in ComfyUI's output folder.
