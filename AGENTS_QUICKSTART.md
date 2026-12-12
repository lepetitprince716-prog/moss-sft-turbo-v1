# MOSS SFT Turbo v1: Agent & Automation Quickstart

Machine-readable integration guide for coding agents, ComfyUI API runners, and automated rendering pipelines.

## Hard Runtime Invariants

| Parameter | Required Value | Notes |
|---|---|---|
| Base Checkpoint Family | Official MOSS SFT (INT8 ConvRot or BF16) | Never apply to `MOSS-Image-Base` |
| Turbo LoRA (ComfyUI) | `moss_sft_turbo_v1_comfy_fused_qkv.safetensors` | Strength `1.0`, via `LoraLoaderModelOnly` |
| Turbo LoRA (Diffusers/PEFT) | `moss_sft_turbo_v1_split_qkv.safetensors` | Strength `1.0`, 256 split Q/K/V/O/FFN adapters |
| Steps | `8` (default) or `10` (high-detail) | 8 NFE or 10 NFE total |
| CFG Scale | `1.0` | Use `BasicGuider` (negative prompt ignored) |
| Sampler / Scheduler | `euler` / `simple` | Do not use AB2, TCFG, or DPM-SDE |
| Flow Shift | `5.0` | `ModelSamplingAuraFlow(shift=5.0, sampling="flow")` |
| SkipLayerGuidance | Disabled (`OFF`) | Guidance is already distilled into the LoRA |
| Additional Community LoRAs | Stack after Turbo LoRA | Zero warm latency overhead up to 3 total LoRAs (`1.63 s` on RTX 5080) |

## Verified Artifacts (SHA-256)

```json
{
  "moss_sft_turbo_v1_comfy_fused_qkv.safetensors": {
    "bytes": 1590653336,
    "sha256": "62528076f280bde52211d93c26a01da179dbca3e4df6b42b5dc372f923d8a65a"
  },
  "moss_sft_turbo_v1_split_qkv.safetensors": {
    "bytes": 1194320168,
    "sha256": "ebd81f70c4b866c60a915b3518e2b3cb4b9fc44bb7854680d2412864b29f118f"
  }
}
```

## Minimal Zero-Dependency Python Caller (ComfyUI API)

```python
import json, urllib.request
from pathlib import Path

COMFY_URL = "http://127.0.0.1:8188"
graph = json.loads(Path("workflows/moss_sft_turbo_8nfe_vanilla.api.json").read_text())
# Update positive prompt text (node "6") and seed (node "8") as needed
for node in graph.values():
    if node.get("_meta", {}).get("title") == "PosEncode":
        node["inputs"]["text"] = "Candid 35mm editorial portrait of a watchmaker in warm workshop light."
    if node.get("_meta", {}).get("title") == "Noise":
        node["inputs"]["noise_seed"] = 42

req = urllib.request.Request(
    f"{COMFY_URL}/prompt",
    data=json.dumps({"prompt": graph}).encode("utf-8"),
    headers={"Content-Type": "application/json"},
)
print(json.loads(urllib.request.urlopen(req).read()))
```

## Download CLI (Hugging Face / ModelScope)

```bash
# Hugging Face (ComfyUI primary file)
hf download kefallrain/moss-sft-turbo-v1 moss_sft_turbo_v1_comfy_fused_qkv.safetensors --local-dir ./loras

# ModelScope (China mirror)
modelscope download --model mypr1nce/moss-sft-turbo-v1 moss_sft_turbo_v1_comfy_fused_qkv.safetensors --local_dir ./loras
```
