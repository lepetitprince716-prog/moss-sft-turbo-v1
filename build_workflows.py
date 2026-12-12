#!/usr/bin/env python3
"""Generate clean, public, zero-private-path ComfyUI API workflows for MOSS SFT Turbo v1."""
from __future__ import annotations

import json
import sys
from pathlib import Path

PUB_ROOT = Path("/Users/diobrando/Documents/mono-data/_scratch/2026-12-12-moss-sft-turbo-v1-pub")
WF_DIR = PUB_ROOT / "repo_moss_sft_turbo_v1" / "workflows"
WF_DIR.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(PUB_ROOT / "benchmarks"))

from bench_lib import build_moss_graph

BASE_INT8_NAME = "_".join(("moss", "image", "sft", "int8", "convrot")) + ".safetensors"
TURBO_LORA_NAME = "moss_sft_turbo_v1_comfy_fused_qkv.safetensors"

SAMPLE_PROMPT = (
    "Candid 35mm editorial portrait photograph of an East Asian woman with windswept dark bob hair "
    "seated at a polished walnut bar inside a dimly lit vintage Tokyo jazz club at midnight. Wearing "
    "a matte black leather jacket over a charcoal turtleneck, her right hand rests lightly around a "
    "cut-crystal tumbler of amber iced tea while she turns thoughtfully toward the warm pendant lamp.\n\n"
    "Medium close-up on an 85mm f/1.8 lens with creamy optical bokeh; warm tungsten key light models "
    "her cheekbone and collar while wet neon rain streaks shimmer through the street window behind "
    "hanging brass saxophones.\n\n"
    "Authentic Kodak Portra 400 analog photography with natural skin texture, subtle film grain, deep "
    "walnut shadows, crisp specular glass highlights, zero synthetic smoothing."
)

DUAL_PROMPT = (
    "@NJSW33T. Sh4rpD3tails. Semi-realistic anime digital illustration of a royal clockwork fencer "
    "standing on a sunlit carved marble balcony high above a misty steampunk clocktower metropolis. "
    "Wearing an ivory embroidered tailcoat trimmed in crimson brocade and etched silver pauldrons, "
    "her gloved right hand angles an ornate basket-hilted rapier cleanly downward while her left "
    "hand gathers her billowing velvet cape.\n\n"
    "Heroic low-angle three-quarter shot with sculpted stone balustrades and monumental turning brass "
    "gears receding in bright morning haze; crisp golden sunlight ignites sparkling highlights on "
    "silver filigree, woven threads, and luminous turquoise eyes.\n\n"
    "Ultra-crisp commercial anime illustration with razor-clean metalwork engraving, fine fabric "
    "micro-texture, glowing rim light, and dramatic three-layer depth."
)


def main() -> None:
    workflows = {
        "moss_sft_turbo_8nfe_vanilla.api.json": build_moss_graph(
            unet_name=BASE_INT8_NAME,
            prompt=SAMPLE_PROMPT,
            width=832,
            height=1248,
            seed=2026128011,
            steps=8,
            cfg=1.0,
            shift=5.0,
            use_slg22=False,
            te_mode="bf16",
            loras=[(TURBO_LORA_NAME, 1.0)],
            lora_delivery="vanilla",
            filename_prefix="moss_sft_turbo_8st",
        ),
        "moss_sft_turbo_10nfe_vanilla.api.json": build_moss_graph(
            unet_name=BASE_INT8_NAME,
            prompt=SAMPLE_PROMPT,
            width=832,
            height=1248,
            seed=2026128011,
            steps=10,
            cfg=1.0,
            shift=5.0,
            use_slg22=False,
            te_mode="bf16",
            loras=[(TURBO_LORA_NAME, 1.0)],
            lora_delivery="vanilla",
            filename_prefix="moss_sft_turbo_10st",
        ),
        "moss_sft_turbo_8nfe_w4a8_slim.api.json": build_moss_graph(
            unet_name=BASE_INT8_NAME,
            prompt=SAMPLE_PROMPT,
            width=832,
            height=1248,
            seed=2026128011,
            steps=8,
            cfg=1.0,
            shift=5.0,
            use_slg22=False,
            te_mode="w4a8_slim",
            loras=[(TURBO_LORA_NAME, 1.0)],
            lora_delivery="vanilla",
            filename_prefix="moss_sft_turbo_8st_w4a8",
        ),
        "moss_sft_turbo_8nfe_dual_lora.api.json": build_moss_graph(
            unet_name=BASE_INT8_NAME,
            prompt=DUAL_PROMPT,
            width=832,
            height=1248,
            seed=2026128038,
            steps=8,
            cfg=1.0,
            shift=5.0,
            use_slg22=False,
            te_mode="bf16",
            loras=[
                (TURBO_LORA_NAME, 1.0),
                ("NSS_MOSS_v2.safetensors", 0.70),
                ("MOSSwSh4rpD3tails.safetensors", 0.55),
            ],
            lora_delivery="vanilla",
            filename_prefix="moss_sft_turbo_8st_dual",
        ),
    }
    for fname, graph in workflows.items():
        p = WF_DIR / fname
        p.write_text(json.dumps(graph, indent=2), encoding="utf-8")
        print("WROTE", p)


if __name__ == "__main__":
    main()
