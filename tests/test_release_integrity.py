"""Checks that the workflows, checksums and result files agree with each other."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TURBO = "moss_sft_turbo_v1_comfy_fused_qkv.safetensors"
STEPS = {
    "moss_sft_turbo_8nfe_vanilla.api.json": 8,
    "moss_sft_turbo_10nfe_vanilla.api.json": 10,
    "moss_sft_turbo_8nfe_dual_lora.api.json": 8,
}


def load(rel: str):
    return json.loads((ROOT / rel).read_text(encoding="utf-8"))


def nodes(graph: dict, class_type: str) -> list[dict]:
    return [n["inputs"] for n in graph.values() if n["class_type"] == class_type]


def test_every_workflow_uses_the_documented_settings() -> None:
    assert {p.name for p in (ROOT / "workflows").glob("*.json")} == set(STEPS)
    for name, steps in STEPS.items():
        graph = load(f"workflows/{name}")
        assert nodes(graph, "LoraLoaderModelOnly")[0]["lora_name"] == TURBO, name
        assert nodes(graph, "LoraLoaderModelOnly")[0]["strength_model"] == 1.0, name
        assert [n["steps"] for n in nodes(graph, "BasicScheduler")] == [steps], name
        assert [n["shift"] for n in nodes(graph, "ModelSamplingAuraFlow")] == [5.0], name
        assert nodes(graph, "BasicGuider") and not nodes(graph, "SkipLayerGuidanceDiTSimple"), name


def test_workflow_links_point_at_existing_nodes() -> None:
    for name in STEPS:
        graph = load(f"workflows/{name}")
        for node in graph.values():
            for value in node["inputs"].values():
                if isinstance(value, list):
                    assert value[0] in graph, name


def test_results_list_the_same_files_as_the_checksums() -> None:
    sums = {v["file"]: (v["sha256"], v["bytes"]) for v in load("SHA256SUMS.json").values()}
    results = {v["file"]: (v["sha256"], v["bytes"]) for v in load("benchmarks/results.json")["files"].values()}
    assert sums == results


def test_site_loads_nothing_from_a_cdn() -> None:
    for rel in ("docs/index.html", "docs/assets/styles.css"):
        text = (ROOT / rel).read_text(encoding="utf-8")
        for host in ("googleapis.com", "gstatic.com", "jsdelivr.net", "unpkg.com", "cloudflare.com"):
            assert host not in text, rel
