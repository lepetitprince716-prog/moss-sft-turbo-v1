"""Release integrity test suite for MOSS SFT Turbo v1 public repository."""

from __future__ import annotations

import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

SHIPPED_WEIGHTS = {
    "moss_sft_turbo_v1_comfy_fused_qkv.safetensors": {
        "bytes": 1590653336,
        "sha256": "62528076f280bde52211d93c26a01da179dbca3e4df6b42b5dc372f923d8a65a",
    },
    "moss_sft_turbo_v1_split_qkv.safetensors": {
        "bytes": 1194320168,
        "sha256": "ebd81f70c4b866c60a915b3518e2b3cb4b9fc44bb7854680d2412864b29f118f",
    },
}

REJECTED_STATIC_MERGES = (
    "moss_sft_turbo_v1_int8_convrot.safetensors",
    "moss_sft_turbo_v1_bf16_stochastic.safetensors",
)


def test_required_top_level_files_present() -> None:
    for rel in (
        "LICENSE",
        "README.md",
        "README.zh-CN.md",
        "AGENTS_QUICKSTART.md",
        "llms.txt",
        "SHA256SUMS.json",
        "benchmarks/master_truth.json",
        "docs/TECH_REPORT_EN.md",
        "docs/TECH_REPORT_ZH.md",
        "docs/index.html",
        "docs/assets/styles.css",
        "docs/assets/app.js",
        "docs/assets/charts.js",
        "docs/assets/data.js",
    ):
        p = REPO_ROOT / rel
        assert p.is_file() and p.stat().st_size > 0, f"Missing or empty: {rel}"


def test_sha256sums_ships_only_two_unmerged_loras() -> None:
    data = json.loads((REPO_ROOT / "SHA256SUMS.json").read_text(encoding="utf-8"))
    files = {v["file"]: v for v in data.values()}
    assert set(files.keys()) == set(SHIPPED_WEIGHTS.keys())
    for fname, expected in SHIPPED_WEIGHTS.items():
        assert files[fname]["bytes"] == expected["bytes"]
        assert files[fname]["sha256"] == expected["sha256"]
    for rej in REJECTED_STATIC_MERGES:
        assert rej not in files


def test_five_editorial_figures_present_and_retina() -> None:
    for i in range(1, 6):
        svg = REPO_ROOT / f"figures/card{i}.svg"
        png = REPO_ROOT / f"figures/card{i}.png"
        assert svg.is_file() and svg.stat().st_size > 5000, f"Invalid SVG: {svg}"
        assert png.is_file() and png.stat().st_size > 20000, f"Invalid PNG: {png}"
        txt = svg.read_text(encoding="utf-8")
        assert "<svg" in txt and "</svg>" in txt
        assert "zenodo" not in txt.lower()


def test_comfyui_workflows_enforce_sft_turbo_invariants() -> None:
    expected = [
        ("moss_sft_turbo_8nfe_vanilla.api.json", 8),
        ("moss_sft_turbo_10nfe_vanilla.api.json", 10),
        ("moss_sft_turbo_8nfe_w4a8_slim.api.json", 8),
        ("moss_sft_turbo_8nfe_dual_lora.api.json", 8),
    ]
    for name, steps in expected:
        wf = json.loads((REPO_ROOT / "workflows" / name).read_text(encoding="utf-8"))
        raw = json.dumps(wf)
        assert "moss_sft_turbo_v1_comfy_fused_qkv.safetensors" in raw
        assert "SkipLayerGuidance" not in raw
        step_vals = [
            n["inputs"]["steps"]
            for n in wf.values()
            if isinstance(n, dict) and isinstance(n.get("inputs"), dict) and "steps" in n["inputs"]
        ]
        assert steps in step_vals, f"{name}: missing steps={steps}"
        shifts = [
            n["inputs"]["shift"]
            for n in wf.values()
            if isinstance(n, dict) and n.get("class_type") == "ModelSamplingAuraFlow"
        ]
        assert any(float(s) == 5.0 for s in shifts), f"{name}: missing shift=5.0"


def test_no_private_paths_or_zenodo_in_public_text() -> None:
    banned_patterns = [
        re.compile(r"/Users/diobrando"),
        re.compile(r"/Volumes/diskz1"),
        re.compile(r"zenodo\.org", re.I),
        re.compile(r"192\.168\.\d+\.\d+"),
    ]
    exts = {".md", ".txt", ".html", ".css", ".js", ".svg", ".json"}
    for p in REPO_ROOT.rglob("*"):
        if not p.is_file() or p.suffix.lower() not in exts:
            continue
        if "tests" in p.relative_to(REPO_ROOT).parts:
            continue
        txt = p.read_text(encoding="utf-8", errors="replace")
        for pat in banned_patterns:
            assert not pat.search(txt), f"Banned pattern {pat.pattern!r} matched in {p}"


def test_docs_pages_site_has_zero_external_cdn_links() -> None:
    html = (REPO_ROOT / "docs/index.html").read_text(encoding="utf-8")
    css = (REPO_ROOT / "docs/assets/styles.css").read_text(encoding="utf-8")
    for cdn in ("fonts.googleapis.com", "fonts.gstatic.com", "cdn.jsdelivr.net", "unpkg.com", "cdnjs.cloudflare.com"):
        assert cdn not in html
        assert cdn not in css


def test_master_truth_matches_shipped_manifest() -> None:
    mt = json.loads((REPO_ROOT / "benchmarks/master_truth.json").read_text(encoding="utf-8"))
    for key, meta in mt["shipped_artifacts"].items():
        fname = meta["file"]
        assert fname in SHIPPED_WEIGHTS
        assert meta["sha256"] == SHIPPED_WEIGHTS[fname]["sha256"]
        assert meta["bytes"] == SHIPPED_WEIGHTS[fname]["bytes"]
    assert mt["headline"]["vanilla_8st_cold_s"] == 2.81
    assert mt["headline"]["vanilla_8st_warm_s"] == 1.64
    assert mt["headline"]["w4a8_8st_cold_s"] == 2.09
    assert mt["headline"]["w4a8_8st_vram_gib"] == 11.79
