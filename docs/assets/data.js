const MOSS = {
  "license": "Apache-2.0",
  "hardware": "NVIDIA GeForce RTX 5080 16GB · ComfyUI 0.46.0",
  "race": [
    {
      "cold": 49.42,
      "warm": 47.59,
      "vram": 14.89
    },
    {
      "cold": 9.99,
      "warm": 9.01,
      "vram": 14.89
    },
    {
      "cold": 2.81,
      "warm": 1.64,
      "vram": 14.83
    },
    {
      "cold": 2.09,
      "warm": 1.62,
      "vram": 11.79
    }
  ],
  "resolution": [
    {
      "size": "832×1248",
      "teacher": [
        9.55,
        8.97
      ],
      "turbo": [
        2.81,
        1.65
      ],
      "slim": [
        2.08,
        1.67
      ]
    },
    {
      "size": "1024×1024",
      "teacher": [
        9.68,
        9.05
      ],
      "turbo": [
        2.82,
        1.65
      ],
      "slim": [
        2.09,
        1.68
      ]
    },
    {
      "size": "1248×832",
      "teacher": [
        9.99,
        8.66
      ],
      "turbo": [
        2.81,
        1.62
      ],
      "slim": [
        2.08,
        1.64
      ]
    },
    {
      "size": "960×1440",
      "teacher": [
        13.21,
        12.31
      ],
      "turbo": [
        3.35,
        2.21
      ],
      "slim": [
        2.65,
        2.2
      ]
    },
    {
      "size": "1280×1280",
      "teacher": [
        15.78,
        14.99
      ],
      "turbo": [
        3.78,
        2.67
      ],
      "slim": [
        3.12,
        2.66
      ]
    },
    {
      "size": "1440×1440",
      "teacher": [
        20.72,
        19.97
      ],
      "turbo": [
        4.6,
        3.61
      ],
      "slim": [
        4.03,
        3.58
      ]
    }
  ],
  "stacks": [
    {
      "cold_e2e_s": 2.74,
      "cold_dit_s": 1.88,
      "warm_e2e_s": 1.63,
      "vram_gib": 14.83
    },
    {
      "cold_e2e_s": 2.88,
      "cold_dit_s": 1.98,
      "warm_e2e_s": 1.63,
      "vram_gib": 14.89
    },
    {
      "cold_e2e_s": 2.87,
      "cold_dit_s": 1.94,
      "warm_e2e_s": 1.63,
      "vram_gib": 14.89
    },
    {
      "cold_e2e_s": 2.95,
      "cold_dit_s": 2.01,
      "warm_e2e_s": 1.63,
      "vram_gib": 14.9
    }
  ],
  "files": [
    {
      "file": "moss_sft_turbo_v1_comfy_fused_qkv.safetensors",
      "sha256": "62528076f280bde52211d93c26a01da179dbca3e4df6b42b5dc372f923d8a65a",
      "bytes": 1590653336,
      "size_gib": 1.48,
      "role": "Primary ComfyUI LoRA (rank 256/768 block-diagonal fused QKV, exact 0.0 RMSE vs split-QKV)"
    },
    {
      "file": "moss_sft_turbo_v1_split_qkv.safetensors",
      "sha256": "ebd81f70c4b866c60a915b3518e2b3cb4b9fc44bb7854680d2412864b29f118f",
      "bytes": 1194320168,
      "size_gib": 1.11,
      "role": "Diffusers / PEFT native Split-QKV LoRA (rank 256, 256 adapters across 42 DiT blocks)"
    }
  ],
  "n": 24,
  "bootstrap": 2000,
  "quality": {
    "diffsynth_8st": {
      "dinov2_cls_cos": {
        "mean": 0.846,
        "ci95_low": 0.8111,
        "ci95_high": 0.882
      },
      "siglip2_img_cos": {
        "mean": 0.9719,
        "ci95_low": 0.9648,
        "ci95_high": 0.9776
      },
      "siglip2_txt_cos": {
        "mean": 0.194,
        "ci95_low": 0.1832,
        "ci95_high": 0.2043
      },
      "ssim": {
        "mean": 0.6096,
        "ci95_low": 0.5732,
        "ci95_high": 0.6455
      },
      "psnr_db": {
        "mean": 15.5561,
        "ci95_low": 14.7332,
        "ci95_high": 16.2922
      },
      "oklab_dL": {
        "mean": 3.7689,
        "ci95_low": 2.6027,
        "ci95_high": 4.8888
      },
      "oklab_abs_dL": {
        "mean": 10.6734,
        "ci95_low": 9.59,
        "ci95_high": 11.9951
      },
      "oklab_delta_E": {
        "mean": 11.2691,
        "ci95_low": 10.1718,
        "ci95_high": 12.536
      },
      "chroma_ratio": {
        "mean": 1.0093,
        "ci95_low": 0.9633,
        "ci95_high": 1.055
      },
      "laplacian_ratio": {
        "mean": 0.726,
        "ci95_low": 0.6431,
        "ci95_high": 0.8136
      },
      "pixel_rmse": {
        "mean": 43.6582,
        "ci95_low": 39.7013,
        "ci95_high": 48.3675
      }
    },
    "lodestones_8st": {
      "dinov2_cls_cos": {
        "mean": 0.8161,
        "ci95_low": 0.7634,
        "ci95_high": 0.8629
      },
      "siglip2_img_cos": {
        "mean": 0.9593,
        "ci95_low": 0.9482,
        "ci95_high": 0.9686
      },
      "siglip2_txt_cos": {
        "mean": 0.1926,
        "ci95_low": 0.1815,
        "ci95_high": 0.2032
      },
      "ssim": {
        "mean": 0.5138,
        "ci95_low": 0.4804,
        "ci95_high": 0.5462
      },
      "psnr_db": {
        "mean": 14.7049,
        "ci95_low": 13.949,
        "ci95_high": 15.3999
      },
      "oklab_dL": {
        "mean": -0.4725,
        "ci95_low": -1.6084,
        "ci95_high": 0.6965
      },
      "oklab_abs_dL": {
        "mean": 11.5528,
        "ci95_low": 10.3721,
        "ci95_high": 12.9762
      },
      "oklab_delta_E": {
        "mean": 12.3382,
        "ci95_low": 11.1579,
        "ci95_high": 13.7134
      },
      "chroma_ratio": {
        "mean": 0.998,
        "ci95_low": 0.944,
        "ci95_high": 1.0467
      },
      "laplacian_ratio": {
        "mean": 0.3816,
        "ci95_low": 0.3362,
        "ci95_high": 0.4319
      },
      "pixel_rmse": {
        "mean": 47.9495,
        "ci95_low": 44.0589,
        "ci95_high": 52.363
      }
    },
    "ours_s950_10st": {
      "dinov2_cls_cos": {
        "mean": 0.8497,
        "ci95_low": 0.8134,
        "ci95_high": 0.8842
      },
      "siglip2_img_cos": {
        "mean": 0.9722,
        "ci95_low": 0.9671,
        "ci95_high": 0.9768
      },
      "siglip2_txt_cos": {
        "mean": 0.1942,
        "ci95_low": 0.1831,
        "ci95_high": 0.2051
      },
      "ssim": {
        "mean": 0.5854,
        "ci95_low": 0.5516,
        "ci95_high": 0.6189
      },
      "psnr_db": {
        "mean": 15.4526,
        "ci95_low": 14.7124,
        "ci95_high": 16.1502
      },
      "oklab_dL": {
        "mean": 1.7443,
        "ci95_low": 0.8958,
        "ci95_high": 2.6318
      },
      "oklab_abs_dL": {
        "mean": 10.3779,
        "ci95_low": 9.3809,
        "ci95_high": 11.6274
      },
      "oklab_delta_E": {
        "mean": 11.0289,
        "ci95_low": 10.0146,
        "ci95_high": 12.2669
      },
      "chroma_ratio": {
        "mean": 0.9757,
        "ci95_low": 0.9358,
        "ci95_high": 1.0154
      },
      "laplacian_ratio": {
        "mean": 0.8264,
        "ci95_low": 0.7446,
        "ci95_high": 0.9072
      },
      "pixel_rmse": {
        "mean": 44.055,
        "ci95_low": 40.2503,
        "ci95_high": 48.4045
      }
    },
    "ours_s950_8st": {
      "dinov2_cls_cos": {
        "mean": 0.8518,
        "ci95_low": 0.8089,
        "ci95_high": 0.8891
      },
      "siglip2_img_cos": {
        "mean": 0.971,
        "ci95_low": 0.9651,
        "ci95_high": 0.9762
      },
      "siglip2_txt_cos": {
        "mean": 0.1919,
        "ci95_low": 0.1801,
        "ci95_high": 0.2036
      },
      "ssim": {
        "mean": 0.59,
        "ci95_low": 0.5549,
        "ci95_high": 0.624
      },
      "psnr_db": {
        "mean": 15.5654,
        "ci95_low": 14.7951,
        "ci95_high": 16.2453
      },
      "oklab_dL": {
        "mean": 1.1969,
        "ci95_low": 0.4815,
        "ci95_high": 1.9338
      },
      "oklab_abs_dL": {
        "mean": 10.2487,
        "ci95_low": 9.1739,
        "ci95_high": 11.5616
      },
      "oklab_delta_E": {
        "mean": 10.8966,
        "ci95_low": 9.8206,
        "ci95_high": 12.1729
      },
      "chroma_ratio": {
        "mean": 0.9735,
        "ci95_low": 0.9418,
        "ci95_high": 1.0056
      },
      "laplacian_ratio": {
        "mean": 0.726,
        "ci95_low": 0.6651,
        "ci95_high": 0.7944
      },
      "pixel_rmse": {
        "mean": 43.4648,
        "ci95_low": 39.8093,
        "ci95_high": 47.7927
      }
    },
    "ours_s950_bf16_8st": {
      "dinov2_cls_cos": {
        "mean": 0.8225,
        "ci95_low": 0.7805,
        "ci95_high": 0.8632
      },
      "siglip2_img_cos": {
        "mean": 0.9674,
        "ci95_low": 0.9611,
        "ci95_high": 0.9729
      },
      "siglip2_txt_cos": {
        "mean": 0.1959,
        "ci95_low": 0.184,
        "ci95_high": 0.2077
      },
      "ssim": {
        "mean": 0.5196,
        "ci95_low": 0.4846,
        "ci95_high": 0.5562
      },
      "psnr_db": {
        "mean": 14.253,
        "ci95_low": 13.6137,
        "ci95_high": 14.9314
      },
      "oklab_dL": {
        "mean": 1.6133,
        "ci95_low": 0.6418,
        "ci95_high": 2.6355
      },
      "oklab_abs_dL": {
        "mean": 12.1378,
        "ci95_low": 11.0564,
        "ci95_high": 13.3537
      },
      "oklab_delta_E": {
        "mean": 12.9241,
        "ci95_low": 11.8512,
        "ci95_high": 14.1102
      },
      "chroma_ratio": {
        "mean": 0.975,
        "ci95_low": 0.9262,
        "ci95_high": 1.0244
      },
      "laplacian_ratio": {
        "mean": 0.9066,
        "ci95_low": 0.8356,
        "ci95_high": 0.9812
      },
      "pixel_rmse": {
        "mean": 50.3263,
        "ci95_low": 46.5147,
        "ci95_high": 54.2399
      }
    },
    "ours_s950_int8_8st": {
      "dinov2_cls_cos": {
        "mean": 0.8302,
        "ci95_low": 0.7902,
        "ci95_high": 0.8707
      },
      "siglip2_img_cos": {
        "mean": 0.9686,
        "ci95_low": 0.9632,
        "ci95_high": 0.9735
      },
      "siglip2_txt_cos": {
        "mean": 0.1958,
        "ci95_low": 0.1845,
        "ci95_high": 0.2072
      },
      "ssim": {
        "mean": 0.5193,
        "ci95_low": 0.4858,
        "ci95_high": 0.5548
      },
      "psnr_db": {
        "mean": 14.1705,
        "ci95_low": 13.5505,
        "ci95_high": 14.805
      },
      "oklab_dL": {
        "mean": 2.0229,
        "ci95_low": 0.9898,
        "ci95_high": 3.0738
      },
      "oklab_abs_dL": {
        "mean": 12.2465,
        "ci95_low": 11.2195,
        "ci95_high": 13.4136
      },
      "oklab_delta_E": {
        "mean": 13.0219,
        "ci95_low": 12.0136,
        "ci95_high": 14.156
      },
      "chroma_ratio": {
        "mean": 0.9912,
        "ci95_low": 0.939,
        "ci95_high": 1.0432
      },
      "laplacian_ratio": {
        "mean": 0.9931,
        "ci95_low": 0.9059,
        "ci95_high": 1.0779
      },
      "pixel_rmse": {
        "mean": 50.725,
        "ci95_low": 47.0983,
        "ci95_high": 54.5693
      }
    },
    "ours_s950_w4a8_8st": {
      "dinov2_cls_cos": {
        "mean": 0.8669,
        "ci95_low": 0.8331,
        "ci95_high": 0.8973
      },
      "siglip2_img_cos": {
        "mean": 0.9704,
        "ci95_low": 0.9642,
        "ci95_high": 0.9758
      },
      "siglip2_txt_cos": {
        "mean": 0.1936,
        "ci95_low": 0.1826,
        "ci95_high": 0.2049
      },
      "ssim": {
        "mean": 0.5879,
        "ci95_low": 0.5535,
        "ci95_high": 0.6207
      },
      "psnr_db": {
        "mean": 15.5087,
        "ci95_low": 14.725,
        "ci95_high": 16.2107
      },
      "oklab_dL": {
        "mean": 1.1817,
        "ci95_low": 0.373,
        "ci95_high": 2.0325
      },
      "oklab_abs_dL": {
        "mean": 10.3983,
        "ci95_low": 9.2746,
        "ci95_high": 11.7267
      },
      "oklab_delta_E": {
        "mean": 11.0454,
        "ci95_low": 9.923,
        "ci95_high": 12.3525
      },
      "chroma_ratio": {
        "mean": 0.9756,
        "ci95_low": 0.9404,
        "ci95_high": 1.0117
      },
      "laplacian_ratio": {
        "mean": 0.7504,
        "ci95_low": 0.6895,
        "ci95_high": 0.8108
      },
      "pixel_rmse": {
        "mean": 43.7764,
        "ci95_low": 39.9748,
        "ci95_high": 48.1311
      }
    },
    "teacher_25st": {
      "dinov2_cls_cos": {
        "mean": 1,
        "ci95_low": 1,
        "ci95_high": 1
      },
      "siglip2_img_cos": {
        "mean": 1,
        "ci95_low": 1,
        "ci95_high": 1
      },
      "siglip2_txt_cos": {
        "mean": 0.196,
        "ci95_low": 0.1842,
        "ci95_high": 0.2074
      },
      "ssim": {
        "mean": 1,
        "ci95_low": 1,
        "ci95_high": 1
      },
      "psnr_db": {
        "mean": 99,
        "ci95_low": 99,
        "ci95_high": 99
      },
      "oklab_dL": {
        "mean": 0,
        "ci95_low": 0,
        "ci95_high": 0
      },
      "oklab_abs_dL": {
        "mean": 0,
        "ci95_low": 0,
        "ci95_high": 0
      },
      "oklab_delta_E": {
        "mean": 0,
        "ci95_low": 0,
        "ci95_high": 0
      },
      "chroma_ratio": {
        "mean": 1,
        "ci95_low": 1,
        "ci95_high": 1
      },
      "laplacian_ratio": {
        "mean": 1,
        "ci95_low": 1,
        "ci95_high": 1
      },
      "pixel_rmse": {
        "mean": 0,
        "ci95_low": 0,
        "ci95_high": 0
      }
    }
  },
  "diversity": {
    "diffsynth_8st": {
      "dinov2_div": 0.2021,
      "dinov2_ratio_vs_teacher": 0.9606,
      "siglip2_div": 0.0425,
      "rmse_div": 75.59,
      "rmse_ratio_vs_teacher": 1.0819
    },
    "lodestones_8st": {
      "dinov2_div": 0.2007,
      "dinov2_ratio_vs_teacher": 0.9537,
      "siglip2_div": 0.0394,
      "rmse_div": 72.42,
      "rmse_ratio_vs_teacher": 1.0365
    },
    "ours_s950_10st": {
      "dinov2_div": 0.1791,
      "dinov2_ratio_vs_teacher": 0.8513,
      "siglip2_div": 0.0311,
      "rmse_div": 68.9,
      "rmse_ratio_vs_teacher": 0.9861
    },
    "ours_s950_8st": {
      "dinov2_div": 0.175,
      "dinov2_ratio_vs_teacher": 0.8316,
      "siglip2_div": 0.0373,
      "rmse_div": 66.71,
      "rmse_ratio_vs_teacher": 0.9547
    },
    "teacher_25st": {
      "dinov2_div": 0.2104,
      "dinov2_ratio_vs_teacher": 1,
      "siglip2_div": 0.0373,
      "rmse_div": 69.87,
      "rmse_ratio_vs_teacher": 1
    }
  },
  "response": {
    "diffsynth_8st": {
      "l1_ratio_vs_teacher": 1.197,
      "dE_ratio_vs_teacher": 1.162,
      "dino_shift_ratio_vs_teacher": 0.997,
      "siglip_shift_ratio_vs_teacher": 1.525
    },
    "lodestones_8st": {
      "l1_ratio_vs_teacher": 1.114,
      "dE_ratio_vs_teacher": 1.104,
      "dino_shift_ratio_vs_teacher": 1.551,
      "siglip_shift_ratio_vs_teacher": 1.244
    },
    "ours_s950_10st": {
      "l1_ratio_vs_teacher": 0.942,
      "dE_ratio_vs_teacher": 0.932,
      "dino_shift_ratio_vs_teacher": 0.749,
      "siglip_shift_ratio_vs_teacher": 0.917
    },
    "ours_s950_8st": {
      "l1_ratio_vs_teacher": 0.89,
      "dE_ratio_vs_teacher": 0.888,
      "dino_shift_ratio_vs_teacher": 0.722,
      "siglip_shift_ratio_vs_teacher": 0.87
    },
    "ours_s950_bf16_8st": {
      "l1_ratio_vs_teacher": 1.042,
      "dE_ratio_vs_teacher": 1.032,
      "dino_shift_ratio_vs_teacher": 0.898,
      "siglip_shift_ratio_vs_teacher": 1.009
    },
    "ours_s950_int8_8st": {
      "l1_ratio_vs_teacher": 0.994,
      "dE_ratio_vs_teacher": 0.983,
      "dino_shift_ratio_vs_teacher": 0.856,
      "siglip_shift_ratio_vs_teacher": 1
    },
    "teacher_25st": {
      "l1_ratio_vs_teacher": 1,
      "dE_ratio_vs_teacher": 1,
      "dino_shift_ratio_vs_teacher": 1,
      "siglip_shift_ratio_vs_teacher": 1
    }
  },
  "blocks": [
    {
      "block": 0,
      "rel_delta_l2_pct": 0.1384,
      "int8_err_pct": 0.8715,
      "bf16_sr_err_pct": 0.1701,
      "quant_to_delta_x": 7.71,
      "exact_int8_match_pct": 95.82,
      "int8_shot_amp_x": 4.46,
      "int8_delta_cos": 0.2374,
      "bf16_delta_cos": 0.5939
    },
    {
      "block": 1,
      "rel_delta_l2_pct": 0.1212,
      "int8_err_pct": 0.8813,
      "bf16_sr_err_pct": 0.1696,
      "quant_to_delta_x": 8.07,
      "exact_int8_match_pct": 96.64,
      "int8_shot_amp_x": 4.66,
      "int8_delta_cos": 0.2204,
      "bf16_delta_cos": 0.567
    },
    {
      "block": 2,
      "rel_delta_l2_pct": 0.116,
      "int8_err_pct": 0.8751,
      "bf16_sr_err_pct": 0.1681,
      "quant_to_delta_x": 8.21,
      "exact_int8_match_pct": 96.78,
      "int8_shot_amp_x": 4.71,
      "int8_delta_cos": 0.217,
      "bf16_delta_cos": 0.5572
    },
    {
      "block": 3,
      "rel_delta_l2_pct": 0.111,
      "int8_err_pct": 0.8774,
      "bf16_sr_err_pct": 0.1662,
      "quant_to_delta_x": 8.46,
      "exact_int8_match_pct": 96.89,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.2122,
      "bf16_delta_cos": 0.5473
    },
    {
      "block": 4,
      "rel_delta_l2_pct": 0.1141,
      "int8_err_pct": 0.8786,
      "bf16_sr_err_pct": 0.1681,
      "quant_to_delta_x": 8.29,
      "exact_int8_match_pct": 96.84,
      "int8_shot_amp_x": 4.75,
      "int8_delta_cos": 0.2145,
      "bf16_delta_cos": 0.5524
    },
    {
      "block": 5,
      "rel_delta_l2_pct": 0.1132,
      "int8_err_pct": 0.8729,
      "bf16_sr_err_pct": 0.1678,
      "quant_to_delta_x": 8.25,
      "exact_int8_match_pct": 96.86,
      "int8_shot_amp_x": 4.75,
      "int8_delta_cos": 0.2145,
      "bf16_delta_cos": 0.5509
    },
    {
      "block": 6,
      "rel_delta_l2_pct": 0.1112,
      "int8_err_pct": 0.8807,
      "bf16_sr_err_pct": 0.1667,
      "quant_to_delta_x": 8.56,
      "exact_int8_match_pct": 96.92,
      "int8_shot_amp_x": 4.84,
      "int8_delta_cos": 0.2108,
      "bf16_delta_cos": 0.5453
    },
    {
      "block": 7,
      "rel_delta_l2_pct": 0.1144,
      "int8_err_pct": 0.8752,
      "bf16_sr_err_pct": 0.1682,
      "quant_to_delta_x": 8.02,
      "exact_int8_match_pct": 96.84,
      "int8_shot_amp_x": 4.67,
      "int8_delta_cos": 0.2164,
      "bf16_delta_cos": 0.5572
    },
    {
      "block": 8,
      "rel_delta_l2_pct": 0.1126,
      "int8_err_pct": 0.8721,
      "bf16_sr_err_pct": 0.1673,
      "quant_to_delta_x": 8.41,
      "exact_int8_match_pct": 96.85,
      "int8_shot_amp_x": 4.79,
      "int8_delta_cos": 0.2138,
      "bf16_delta_cos": 0.5488
    },
    {
      "block": 9,
      "rel_delta_l2_pct": 0.1147,
      "int8_err_pct": 0.8781,
      "bf16_sr_err_pct": 0.1681,
      "quant_to_delta_x": 8.36,
      "exact_int8_match_pct": 96.79,
      "int8_shot_amp_x": 4.77,
      "int8_delta_cos": 0.2147,
      "bf16_delta_cos": 0.5529
    },
    {
      "block": 10,
      "rel_delta_l2_pct": 0.1134,
      "int8_err_pct": 0.8816,
      "bf16_sr_err_pct": 0.1677,
      "quant_to_delta_x": 8.43,
      "exact_int8_match_pct": 96.84,
      "int8_shot_amp_x": 4.79,
      "int8_delta_cos": 0.2132,
      "bf16_delta_cos": 0.5503
    },
    {
      "block": 11,
      "rel_delta_l2_pct": 0.1122,
      "int8_err_pct": 0.8837,
      "bf16_sr_err_pct": 0.1672,
      "quant_to_delta_x": 8.47,
      "exact_int8_match_pct": 96.86,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.2122,
      "bf16_delta_cos": 0.5485
    },
    {
      "block": 12,
      "rel_delta_l2_pct": 0.115,
      "int8_err_pct": 0.8806,
      "bf16_sr_err_pct": 0.1683,
      "quant_to_delta_x": 8.3,
      "exact_int8_match_pct": 96.81,
      "int8_shot_amp_x": 4.75,
      "int8_delta_cos": 0.2152,
      "bf16_delta_cos": 0.5546
    },
    {
      "block": 13,
      "rel_delta_l2_pct": 0.1119,
      "int8_err_pct": 0.8809,
      "bf16_sr_err_pct": 0.1669,
      "quant_to_delta_x": 8.47,
      "exact_int8_match_pct": 96.88,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.2121,
      "bf16_delta_cos": 0.5482
    },
    {
      "block": 14,
      "rel_delta_l2_pct": 0.1112,
      "int8_err_pct": 0.8832,
      "bf16_sr_err_pct": 0.1661,
      "quant_to_delta_x": 8.51,
      "exact_int8_match_pct": 96.89,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.212,
      "bf16_delta_cos": 0.548
    },
    {
      "block": 15,
      "rel_delta_l2_pct": 0.1133,
      "int8_err_pct": 0.882,
      "bf16_sr_err_pct": 0.1669,
      "quant_to_delta_x": 8.38,
      "exact_int8_match_pct": 96.83,
      "int8_shot_amp_x": 4.76,
      "int8_delta_cos": 0.2141,
      "bf16_delta_cos": 0.553
    },
    {
      "block": 16,
      "rel_delta_l2_pct": 0.1131,
      "int8_err_pct": 0.8809,
      "bf16_sr_err_pct": 0.1668,
      "quant_to_delta_x": 8.46,
      "exact_int8_match_pct": 96.81,
      "int8_shot_amp_x": 4.78,
      "int8_delta_cos": 0.2138,
      "bf16_delta_cos": 0.5514
    },
    {
      "block": 17,
      "rel_delta_l2_pct": 0.1108,
      "int8_err_pct": 0.8878,
      "bf16_sr_err_pct": 0.1654,
      "quant_to_delta_x": 8.65,
      "exact_int8_match_pct": 96.9,
      "int8_shot_amp_x": 4.84,
      "int8_delta_cos": 0.211,
      "bf16_delta_cos": 0.5471
    },
    {
      "block": 18,
      "rel_delta_l2_pct": 0.109,
      "int8_err_pct": 0.8756,
      "bf16_sr_err_pct": 0.165,
      "quant_to_delta_x": 8.64,
      "exact_int8_match_pct": 96.84,
      "int8_shot_amp_x": 4.84,
      "int8_delta_cos": 0.2107,
      "bf16_delta_cos": 0.5427
    },
    {
      "block": 19,
      "rel_delta_l2_pct": 0.109,
      "int8_err_pct": 0.873,
      "bf16_sr_err_pct": 0.1649,
      "quant_to_delta_x": 8.54,
      "exact_int8_match_pct": 96.81,
      "int8_shot_amp_x": 4.81,
      "int8_delta_cos": 0.2116,
      "bf16_delta_cos": 0.544
    },
    {
      "block": 20,
      "rel_delta_l2_pct": 0.1092,
      "int8_err_pct": 0.8736,
      "bf16_sr_err_pct": 0.1648,
      "quant_to_delta_x": 8.59,
      "exact_int8_match_pct": 96.88,
      "int8_shot_amp_x": 4.82,
      "int8_delta_cos": 0.2111,
      "bf16_delta_cos": 0.5438
    },
    {
      "block": 21,
      "rel_delta_l2_pct": 0.1076,
      "int8_err_pct": 0.8733,
      "bf16_sr_err_pct": 0.1639,
      "quant_to_delta_x": 8.65,
      "exact_int8_match_pct": 96.76,
      "int8_shot_amp_x": 4.84,
      "int8_delta_cos": 0.2104,
      "bf16_delta_cos": 0.5417
    },
    {
      "block": 22,
      "rel_delta_l2_pct": 0.108,
      "int8_err_pct": 0.8677,
      "bf16_sr_err_pct": 0.1638,
      "quant_to_delta_x": 8.56,
      "exact_int8_match_pct": 96.71,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.212,
      "bf16_delta_cos": 0.5433
    },
    {
      "block": 23,
      "rel_delta_l2_pct": 0.1073,
      "int8_err_pct": 0.8712,
      "bf16_sr_err_pct": 0.1625,
      "quant_to_delta_x": 8.55,
      "exact_int8_match_pct": 96.79,
      "int8_shot_amp_x": 4.78,
      "int8_delta_cos": 0.2121,
      "bf16_delta_cos": 0.5453
    },
    {
      "block": 24,
      "rel_delta_l2_pct": 0.1138,
      "int8_err_pct": 0.8709,
      "bf16_sr_err_pct": 0.1643,
      "quant_to_delta_x": 7.85,
      "exact_int8_match_pct": 96.63,
      "int8_shot_amp_x": 4.55,
      "int8_delta_cos": 0.2211,
      "bf16_delta_cos": 0.5677
    },
    {
      "block": 25,
      "rel_delta_l2_pct": 0.1159,
      "int8_err_pct": 0.8809,
      "bf16_sr_err_pct": 0.1626,
      "quant_to_delta_x": 8.16,
      "exact_int8_match_pct": 96.75,
      "int8_shot_amp_x": 4.59,
      "int8_delta_cos": 0.2227,
      "bf16_delta_cos": 0.5712
    },
    {
      "block": 26,
      "rel_delta_l2_pct": 0.1051,
      "int8_err_pct": 0.874,
      "bf16_sr_err_pct": 0.1605,
      "quant_to_delta_x": 8.87,
      "exact_int8_match_pct": 96.93,
      "int8_shot_amp_x": 4.86,
      "int8_delta_cos": 0.2097,
      "bf16_delta_cos": 0.5409
    },
    {
      "block": 27,
      "rel_delta_l2_pct": 0.1032,
      "int8_err_pct": 0.8752,
      "bf16_sr_err_pct": 0.1601,
      "quant_to_delta_x": 8.91,
      "exact_int8_match_pct": 96.9,
      "int8_shot_amp_x": 4.89,
      "int8_delta_cos": 0.2076,
      "bf16_delta_cos": 0.5367
    },
    {
      "block": 28,
      "rel_delta_l2_pct": 0.1058,
      "int8_err_pct": 0.8722,
      "bf16_sr_err_pct": 0.1614,
      "quant_to_delta_x": 8.71,
      "exact_int8_match_pct": 96.81,
      "int8_shot_amp_x": 4.83,
      "int8_delta_cos": 0.2107,
      "bf16_delta_cos": 0.5426
    },
    {
      "block": 29,
      "rel_delta_l2_pct": 0.1061,
      "int8_err_pct": 0.8705,
      "bf16_sr_err_pct": 0.161,
      "quant_to_delta_x": 8.7,
      "exact_int8_match_pct": 96.83,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.2116,
      "bf16_delta_cos": 0.544
    },
    {
      "block": 30,
      "rel_delta_l2_pct": 0.1075,
      "int8_err_pct": 0.8689,
      "bf16_sr_err_pct": 0.1614,
      "quant_to_delta_x": 8.59,
      "exact_int8_match_pct": 96.82,
      "int8_shot_amp_x": 4.76,
      "int8_delta_cos": 0.2135,
      "bf16_delta_cos": 0.5481
    },
    {
      "block": 31,
      "rel_delta_l2_pct": 0.1063,
      "int8_err_pct": 0.8736,
      "bf16_sr_err_pct": 0.1608,
      "quant_to_delta_x": 8.68,
      "exact_int8_match_pct": 96.88,
      "int8_shot_amp_x": 4.8,
      "int8_delta_cos": 0.2118,
      "bf16_delta_cos": 0.5458
    },
    {
      "block": 32,
      "rel_delta_l2_pct": 0.1265,
      "int8_err_pct": 0.8785,
      "bf16_sr_err_pct": 0.1659,
      "quant_to_delta_x": 7.37,
      "exact_int8_match_pct": 96.53,
      "int8_shot_amp_x": 4.34,
      "int8_delta_cos": 0.2359,
      "bf16_delta_cos": 0.5983
    },
    {
      "block": 33,
      "rel_delta_l2_pct": 0.1298,
      "int8_err_pct": 0.8693,
      "bf16_sr_err_pct": 0.1686,
      "quant_to_delta_x": 6.84,
      "exact_int8_match_pct": 96.37,
      "int8_shot_amp_x": 4.19,
      "int8_delta_cos": 0.2404,
      "bf16_delta_cos": 0.6085
    },
    {
      "block": 34,
      "rel_delta_l2_pct": 0.1274,
      "int8_err_pct": 0.8746,
      "bf16_sr_err_pct": 0.1675,
      "quant_to_delta_x": 7.09,
      "exact_int8_match_pct": 96.45,
      "int8_shot_amp_x": 4.27,
      "int8_delta_cos": 0.2369,
      "bf16_delta_cos": 0.602
    },
    {
      "block": 35,
      "rel_delta_l2_pct": 0.1308,
      "int8_err_pct": 0.873,
      "bf16_sr_err_pct": 0.1673,
      "quant_to_delta_x": 7.05,
      "exact_int8_match_pct": 96.33,
      "int8_shot_amp_x": 4.22,
      "int8_delta_cos": 0.2412,
      "bf16_delta_cos": 0.6093
    },
    {
      "block": 36,
      "rel_delta_l2_pct": 0.1294,
      "int8_err_pct": 0.8719,
      "bf16_sr_err_pct": 0.1648,
      "quant_to_delta_x": 7.35,
      "exact_int8_match_pct": 96.38,
      "int8_shot_amp_x": 4.27,
      "int8_delta_cos": 0.2408,
      "bf16_delta_cos": 0.6057
    },
    {
      "block": 37,
      "rel_delta_l2_pct": 0.1386,
      "int8_err_pct": 0.872,
      "bf16_sr_err_pct": 0.1679,
      "quant_to_delta_x": 6.79,
      "exact_int8_match_pct": 96.14,
      "int8_shot_amp_x": 4.09,
      "int8_delta_cos": 0.2508,
      "bf16_delta_cos": 0.626
    },
    {
      "block": 38,
      "rel_delta_l2_pct": 0.1376,
      "int8_err_pct": 0.8729,
      "bf16_sr_err_pct": 0.1664,
      "quant_to_delta_x": 6.94,
      "exact_int8_match_pct": 96.04,
      "int8_shot_amp_x": 4.12,
      "int8_delta_cos": 0.2503,
      "bf16_delta_cos": 0.6242
    },
    {
      "block": 39,
      "rel_delta_l2_pct": 0.1551,
      "int8_err_pct": 0.8741,
      "bf16_sr_err_pct": 0.1708,
      "quant_to_delta_x": 6,
      "exact_int8_match_pct": 95.54,
      "int8_shot_amp_x": 3.8,
      "int8_delta_cos": 0.2691,
      "bf16_delta_cos": 0.6628
    },
    {
      "block": 40,
      "rel_delta_l2_pct": 0.1747,
      "int8_err_pct": 0.8726,
      "bf16_sr_err_pct": 0.1756,
      "quant_to_delta_x": 5.35,
      "exact_int8_match_pct": 94.6,
      "int8_shot_amp_x": 3.56,
      "int8_delta_cos": 0.2886,
      "bf16_delta_cos": 0.6936
    },
    {
      "block": 41,
      "rel_delta_l2_pct": 0.191,
      "int8_err_pct": 0.8696,
      "bf16_sr_err_pct": 0.1768,
      "quant_to_delta_x": 4.58,
      "exact_int8_match_pct": 91.32,
      "int8_shot_amp_x": 3.22,
      "int8_delta_cos": 0.3124,
      "bf16_delta_cos": 0.7358
    }
  ],
  "summary": {
    "n_blocks": 42,
    "n_quantized_projections": 166,
    "n_kept_boundary_bf16": 2,
    "rel_delta_l2": {
      "mean": 0.00119,
      "median": 0.001198,
      "min": 0.000681,
      "max": 0.002374
    },
    "int8_rel_quant_err": {
      "mean": 0.008756,
      "median": 0.008545,
      "min": 0.008499,
      "max": 0.009418
    },
    "quant_to_delta_ratio": {
      "mean": 8.006717,
      "median": 7.302,
      "min": 3.584,
      "max": 13.296
    },
    "snr_delta_to_int8": {
      "mean": 0.136672,
      "median": 0.13695,
      "min": 0.0752,
      "max": 0.279
    },
    "sub_half_lsb_frac": {
      "mean": 0.999136,
      "median": 1,
      "min": 0.92187,
      "max": 1
    },
    "exact_int8_match_vs_official": {
      "mean": 0.965379,
      "median": 0.96541,
      "min": 0.85632,
      "max": 0.98174
    },
    "boundary_flip_frac": {
      "mean": 0.034621,
      "median": 0.03459,
      "min": 0.01826,
      "max": 0.14368
    },
    "int8_eff_delta_over_true": {
      "mean": 4.594554,
      "median": 4.428,
      "min": 2.814,
      "max": 6.085
    },
    "int8_eff_delta_cos": {
      "mean": 0.223636,
      "median": 0.22605,
      "min": 0.1644,
      "max": 0.3557
    },
    "int8_weight_cos_vs_official": {
      "mean": 0.999986,
      "median": 0.999986,
      "min": 0.999975,
      "max": 0.999992
    },
    "bf16_sr_rel_err": {
      "mean": 0.001662,
      "median": 0.001689,
      "min": 0.001382,
      "max": 0.001984
    },
    "bf16_sr_signal_proj": {
      "mean": 1.004074,
      "median": 1.0035,
      "min": 0.9993,
      "max": 1.0098
    },
    "bf16_sr_delta_cos": {
      "mean": 0.570257,
      "median": 0.5815,
      "min": 0.438,
      "max": 0.7939
    }
  },
  "splitDelta": 0.0014254796571661612,
  "gallery": [
    {
      "webp": "assets/img/gallery/01_bare_torii_storm_katana.webp",
      "category": "bare_anime",
      "width": 832,
      "height": 1248,
      "seed": 2026128001,
      "bare": true,
      "styles": [],
      "prompt": "Anime-style digital illustration of a silver-haired swordswoman crouched gracefully atop a rain-slicked vermilion torii crossbar at midnight. Wearing a dark indigo pleated hakama and crimson-lined haori snapping in the gale, her right hand grips an unsheathed steel katana catching cold cyan lightning while her left hand steadies the lacquered scabbard.\n\nDramatic low-angle upward shot with glowing paper stone lanterns receding down misty mountain steps far below; bright moonlight rim-lights her windblown strands and steel edge against deep midnight storm clouds and warm amber lantern mist.\n\nModern theatrical anime key visual with crisp ink linework, a modern anime face with clear balanced features, large detailed gradient-iris eyes with layered highlights, glossy silver hair with fine strand lines, slate indigo and crimson gold."
    },
    {
      "webp": "assets/img/gallery/02_bare_kyoto_veranda_barefoot.webp",
      "category": "bare_anime_barefoot",
      "width": 960,
      "height": 1440,
      "seed": 2026128002,
      "bare": true,
      "styles": [],
      "prompt": "Anime-style digital illustration of a woman koto player seated sideways along the cedar veranda edge of a Kyoto garden in autumn. Wearing a deep emerald kimono sashed in pale gold with her bare feet resting naturally on the sunlit wooden porch plank, her right fingertips pluck silk koto strings while her left hand presses an ivory bridge.\n\nFull-body three-quarter side view from the garden path past red maple boughs and a still koi pond; slanted afternoon sunlight casts dappled crimson shadows across her face, silk folds, and bare ankles against cool interior shade.\n\nModern theatrical anime illustration with clean ink linework, a modern anime face with balanced features, detailed gradient-iris eyes, glossy dark hair with fine strands, warm cedar and vermilion."
    },
    {
      "webp": "assets/img/gallery/04_bare_glasshouse_alchemist.webp",
      "category": "bare_anime",
      "width": 832,
      "height": 1248,
      "seed": 2026128004,
      "bare": true,
      "styles": [],
      "prompt": "Anime-style digital illustration of a woman alchemist working beside a tall brass distillation column inside an arched twilight botanical conservatory. Wearing an ivory pleated blouse under a fitted midnight-blue vest, her right hand tilts a slender crystal flask pouring glowing sapphire liquid into a coiled glass condenser while her left hand steadies an open copper notebook.\n\nMedium three-quarter shot framed through cascading night-blooming vines and hanging amber lamps; vivid bioluminescent blue light illuminates her cheekbones, eyelashes, and fingertips against deep indigo glass panes speckled with rain.\n\nModern theatrical anime illustration with luminous glass rendering, crisp ink contours, a modern anime face with balanced features, detailed gradient-iris eyes, glossy obsidian hair with fine strands, sapphire glow and antique brass."
    },
    {
      "webp": "assets/img/gallery/09_bare_baroque_opera_cellist.webp",
      "category": "bare_anime",
      "width": 832,
      "height": 1248,
      "seed": 2026128009,
      "bare": true,
      "styles": [],
      "prompt": "Anime-style digital illustration of a woman cellist performing solo inside a gilded crimson-velvet opera box overlooking a darkened grand theater hall. Wearing a midnight-black satin evening gown with silver lace cuffs, her left hand presses the ebony fingerboard while her right hand draws a horsehair bow cleanly across the gleaming spruce cello body.\n\nDramatic side three-quarter portrait with cascading crystal chandeliers and misty stage beams receding across tiered balconies behind her; warm spotlight gold kisses her cheekbone, collar, and polished wood grain against velvety obsidian shadows.\n\nModern theatrical anime illustration with refined ink linework, a modern anime face with balanced features, large detailed gradient-iris eyes, glossy raven hair pinned loosely with fine strands, deep burgundy, antique gold, and midnight indigo."
    },
    {
      "webp": "assets/img/gallery/11_bare_photo_tokyo_jazz_bar.webp",
      "category": "bare_photo",
      "width": 832,
      "height": 1248,
      "seed": 2026128011,
      "bare": true,
      "styles": [],
      "prompt": "Candid 35mm editorial portrait photograph of an East Asian woman with windswept dark bob hair seated at a polished walnut bar inside a dimly lit vintage Tokyo jazz club at midnight. Wearing a matte black leather jacket over a charcoal turtleneck, her right hand rests lightly around a cut-crystal tumbler of amber iced tea while she turns thoughtfully toward the warm pendant lamp.\n\nMedium close-up on an 85mm f/1.8 lens with creamy optical bokeh; warm tungsten key light models her cheekbone and collar while wet neon rain streaks shimmer through the street window behind hanging brass saxophones.\n\nAuthentic Kodak Portra 400 analog photography with natural skin texture, subtle film grain, deep walnut shadows, crisp specular glass highlights, zero synthetic smoothing."
    },
    {
      "webp": "assets/img/gallery/12_bare_photo_kyoto_ceramicist.webp",
      "category": "bare_photo",
      "width": 1024,
      "height": 1024,
      "seed": 2026128012,
      "bare": true,
      "styles": [],
      "prompt": "Documentary editorial photograph of a Japanese ceramicist shaping a wet stoneware vase on a spinning pottery wheel inside a sunlit Kyoto craft studio. Wearing a faded indigo linen apron with rolled sleeves, both clay-dusted hands gently steady the rising neck of the vessel while pale slip water glistens against dark stoneware.\n\nThree-quarter medium shot angled across dusty timber shelves lined with unfired bisque bowls; crisp morning sunlight streams through translucent shoji paper screens, rim-lighting wet clay ridges, knuckles, and floating studio dust.\n\nNatural Leica 50mm documentary photography with crisp micro-contrast on terracotta clay, coarse linen weave, authentic skin pores, and balanced warm daylight."
    },
    {
      "webp": "assets/img/gallery/13_bare_photo_paris_rain_bridge.webp",
      "category": "bare_photo",
      "width": 832,
      "height": 1248,
      "seed": 2026128013,
      "bare": true,
      "styles": [],
      "prompt": "High-fashion 35mm street editorial photograph of a poised European woman walking across a rain-glistening stone bridge over the Seine in Paris at blue hour. Wearing a belted camel wool trench coat over an ivory turtleneck, her right hand holds the curved wooden handle of a black umbrella angled against drizzle while her left hand slips into her coat pocket.\n\nMedium-full 50mm shot along ornate wrought-iron streetlamps receding toward misty Haussmann facades; warm golden gaslight and emerald traffic reflections shimmer across wet granite paving and rain-speckled wool.\n\nCrisp editorial film photography with authentic moisture on fabric, natural skin tone, subtle halations around wet lamps, and rich blue-hour tonal depth."
    },
    {
      "webp": "assets/img/gallery/16_bare_photo_kyoto_matcha_still.webp",
      "category": "bare_photo",
      "width": 1024,
      "height": 1024,
      "seed": 2026128016,
      "bare": true,
      "styles": [],
      "prompt": "Editorial culinary still-life photograph of a handmade black raku chawan bowl filled with vivid jade-green frothy whisked matcha resting on a charred sugi cedar tray beside a bamboo chasen whisk and a translucent amber autumn wagashi sweet on dark stoneware.\n\nIntimate 65mm overhead-angled tabletop composition inside a quiet Kyoto machiya tearoom; a single narrow beam of crisp afternoon sunlight slices diagonally across dark tatami weave, illuminating delicate tea micro-foam, glazed ceramic speckles, and rising steam wisps.\n\nRefined medium-format editorial food photography with rich chiaroscuro shadows, tactile wood grain, authentic ceramic craquelure, and natural color rendition."
    },
    {
      "webp": "assets/img/gallery/19_bare_typo_edinburgh_bookshop.webp",
      "category": "bare_typography",
      "width": 1248,
      "height": 832,
      "seed": 2026128019,
      "bare": true,
      "styles": [],
      "prompt": "Atmospheric evening street photograph of an independent corner bookshop storefront in rain-slicked Edinburgh. Above the arched forest-green timber facade hangs a weathered wooden signboard painted in crisp cream serif lettering reading 'NORTHERN STAR BOOKS', while a glowing brass plaque beside the glass door clearly reads 'OPEN LATE'.\n\nEye-level 35mm street shot from across the wet cobblestone lane; warm golden interior window light reveals stacked hardcover volumes and a hanging paper globe lamp, casting long amber reflections across dark wet stones against twilight blue fog.\n\nRich cinematic street photography with sharp legible typography, raindrop texture on glass panes, authentic weathered paint grain, and balanced warm-cool contrast."
    },
    {
      "webp": "assets/img/gallery/24_bare_world_orbital_observatory.webp",
      "category": "bare_world",
      "width": 1248,
      "height": 832,
      "seed": 2026128024,
      "bare": true,
      "styles": [],
      "prompt": "Anime-style sci-fi architectural illustration of a vast vaulted orbital botanical greenhouse curving gracefully along a rotating space station ring overlooking a luminous sapphire crescent Earth and blazing golden orbital sunrise. Terraced stone pathways wind between sunlit citrus trees, glass water channels, and sleek brushed-titanium structural ribs.\n\nGrand wide-angle perspective from an upper observation balcony looking down the sweeping radial corridor toward giant panoramic viewports; crisp solar flare rims the curved metal beams and drifting mist against deep velvet starlight.\n\nHigh-craft theatrical anime background painting with immaculate hard-surface perspective, vivid atmospheric horizon glow, emerald foliage, titanium silver, and brilliant solar gold."
    },
    {
      "webp": "assets/img/gallery/25_niji_celestial_observatory.webp",
      "category": "pub_lora_niji",
      "width": 832,
      "height": 1248,
      "seed": 2026128025,
      "bare": false,
      "styles": [
        {
          "name": "Niji Sweet Spot",
          "strength": 0.85,
          "url": "https://civitai.com/models/2554999?modelVersionId=3494135"
        }
      ],
      "prompt": "@NJSW33T. Semi-realistic anime digital illustration of a celestial navigator standing beneath a brass-and-glass astronomical dome at midnight. Wearing a navy velvet astronomer coat trimmed with antique gold embroidery over a crisp ruffled collar, her right hand adjusts a spinning gilded armillary sphere while her left hand lifts a glowing sapphire star crystal.\n\nLow three-quarter medium shot looking upward through swirling golden starlight dust toward a deep indigo nebula outside the dome; dramatic rim lighting traces delicate shadow filigree across her cheekbones, shoulders, and luminous amber eyes.\n\nLuminous contemporary anime painting with razor-sharp foreground metalwork, emissive gem-like irises, creamy bokeh depth, and sapphire-and-gold harmony."
    },
    {
      "webp": "assets/img/gallery/28_niji_winter_lantern_lake.webp",
      "category": "pub_lora_niji",
      "width": 832,
      "height": 1248,
      "seed": 2026128028,
      "bare": false,
      "styles": [
        {
          "name": "Niji Sweet Spot",
          "strength": 0.85,
          "url": "https://civitai.com/models/2554999?modelVersionId=3494135"
        }
      ],
      "prompt": "@NJSW33T. Semi-realistic anime digital illustration of a young woman standing on the bow of a dark wooden skiff gliding across a misty frozen alpine lake at twilight. Wearing an ivory velvet winter cloak trimmed with silver fur over a crimson brocade dress, both hands cradle a glowing lotus paper lantern floating gently toward the dark water.\n\nIntimate medium three-quarter shot with hundreds of warm drifting water lanterns receding into blue winter fog behind snow-crowned pines; golden candlelight illuminates her eyelashes, snowflakes on her dark hair, and brilliant turquoise eyes.\n\nLuminous contemporary anime painting with jewel-like bokeh orbs, plush fur and velvet texture, crisp foreground focus, and rich sapphire-gold glow."
    },
    {
      "webp": "assets/img/gallery/32_realism_lisbon_tram_sunset.webp",
      "category": "pub_lora_realism",
      "width": 832,
      "height": 1248,
      "seed": 2026128032,
      "bare": false,
      "styles": [
        {
          "name": "[Moss] Realism Enhancer",
          "strength": 0.8,
          "url": "https://civitai.com/models/3023438?modelVersionId=3433342"
        }
      ],
      "prompt": "Candid 85mm golden-hour street portrait photograph of a young Portuguese woman pausing on a steep cobblestone terrace in Lisbon as a yellow vintage streetcar rattles past painted azulejo tile facades behind her. Wearing a linen rust-red blouse and woven leather crossbody strap, her right hand tucks windblown chestnut curls behind her ear with an easy unposed glance.\n\nMedium portrait shot into warm low Atlantic sunlight with shallow f/1.8 depth turning tiled walls and wrought-iron balconies into soft golden bokeh; warm amber rim light catches flyaway hair and natural skin pores.\n\nAuthentic 35mm European editorial photography with honest daylight exposure, natural linen weave, subtle Kodak grain, and rich terracotta-and-cobalt tones."
    },
    {
      "webp": "assets/img/gallery/33_realism_alpine_chalet_fire.webp",
      "category": "pub_lora_realism",
      "width": 832,
      "height": 1248,
      "seed": 2026128033,
      "bare": false,
      "styles": [
        {
          "name": "[Moss] Realism Enhancer",
          "strength": 0.8,
          "url": "https://civitai.com/models/3023438?modelVersionId=3433342"
        }
      ],
      "prompt": "Intimate 50mm editorial portrait photograph of a woman mountaineer resting beside a rough stone hearth inside a dark timber alpine chalet at dusk. Wearing a thick charcoal cashmere turtleneck, both hands wrap warmly around a speckled stoneware mug of hot cider while snow drifts gently outside a frosted mullioned window behind her.\n\nMedium close-up lit primarily by flickering amber hearth glow from the right balanced against cool steel-blue twilight from the snowy window on the left; fine knit wool fibers, natural weathered skin, and reflective eyes read with documentary honesty.\n\nNatural low-light full-frame photography with gentle shadow grain, authentic warm-cool split lighting, crisp ceramic texture, and zero artificial polish."
    },
    {
      "webp": "assets/img/gallery/35_anireal_lighthouse_spyglass.webp",
      "category": "pub_lora_anireal",
      "width": 832,
      "height": 1248,
      "seed": 2026128035,
      "bare": false,
      "styles": [
        {
          "name": "Anireal | Anime Realism",
          "strength": 0.8,
          "url": "https://civitai.com/models/3006790?modelVersionId=3411644"
        }
      ],
      "prompt": "Semi-realistic anime-realism digital painting of a woman harbor lookout standing on the iron walkway of a coastal lighthouse above crashing twilight surf. Wearing a heavyweight navy wool pea coat with brass buttons and a fluttering crimson scarf, her right hand raises a polished brass spyglass while her left hand braces against the salt-crusted railing.\n\nDramatic medium three-quarter shot with glowing revolving lighthouse beams sweeping across foggy coastal cliffs behind her; cool storm mist and warm amber lantern bounce carve crisp sculptural highlights across her face, wool fabric, and windswept dark hair.\n\nPainterly anime-realism synthesis combining expressive delicate anime eyes with tactile wool, weathered brass, sea spray, and atmospheric cinematic depth."
    },
    {
      "webp": "assets/img/gallery/38_dual_niji_sharp_clockwork.webp",
      "category": "pub_lora_dual",
      "width": 832,
      "height": 1248,
      "seed": 2026128038,
      "bare": false,
      "styles": [
        {
          "name": "Niji Sweet Spot",
          "strength": 0.7,
          "url": "https://civitai.com/models/2554999?modelVersionId=3494135"
        },
        {
          "name": "Wanderer's Sharp Details",
          "strength": 0.55,
          "url": "https://civitai.com/models/2134096?modelVersionId=3415857"
        }
      ],
      "prompt": "@NJSW33T. Sh4rpD3tails. Semi-realistic anime digital illustration of a royal clockwork fencer standing on a sunlit carved marble balcony high above a misty steampunk clocktower metropolis. Wearing an ivory embroidered tailcoat trimmed in crimson brocade and etched silver pauldrons, her gloved right hand angles an ornate basket-hilted rapier cleanly downward while her left hand gathers her billowing velvet cape.\n\nHeroic low-angle three-quarter shot with sculpted stone balustrades and monumental turning brass gears receding in bright morning haze; crisp golden sunlight ignites sparkling highlights on silver filigree, woven threads, and luminous turquoise eyes.\n\nUltra-crisp commercial anime illustration with razor-clean metalwork engraving, fine fabric micro-texture, glowing rim light, and dramatic three-layer depth."
    },
    {
      "webp": "assets/img/gallery/39_dual_niji_sharp_venice_gondola.webp",
      "category": "pub_lora_dual",
      "width": 832,
      "height": 1248,
      "seed": 2026128039,
      "bare": false,
      "styles": [
        {
          "name": "Niji Sweet Spot",
          "strength": 0.7,
          "url": "https://civitai.com/models/2554999?modelVersionId=3494135"
        },
        {
          "name": "Wanderer's Sharp Details",
          "strength": 0.55,
          "url": "https://civitai.com/models/2134096?modelVersionId=3415857"
        }
      ],
      "prompt": "@NJSW33T. Sh4rpD3tails. Semi-realistic anime digital illustration of a Venetian masquerade musician seated inside a gilded black gondola drifting down a lantern-lit midnight canal. Wearing a midnight-velvet bodice laced with intricate gold embroidery and holding a filigree porcelain half-mask lightly against her cheek with her right hand while her left fingertips trail above glowing emerald canal ripples.\n\nIntimate low waterside three-quarter shot with weathered Renaissance palazzos and flickering amber wall torches reflecting in shimmering ribbons across dark water; dramatic warm lantern glow carves sparkling detail on gold lace, water droplets, and gem-bright violet eyes.\n\nUltra-detailed luminous anime painting with crisp filigree ornament, rich velvet sheen, glowing water reflections, and sumptuous Venetian night palette."
    },
    {
      "webp": "assets/img/gallery/40_dual_realism_sharp_luthier.webp",
      "category": "pub_lora_dual",
      "width": 1248,
      "height": 832,
      "seed": 2026128040,
      "bare": false,
      "styles": [
        {
          "name": "[Moss] Realism Enhancer",
          "strength": 0.7,
          "url": "https://civitai.com/models/3023438?modelVersionId=3433342"
        },
        {
          "name": "Wanderer's Sharp Details",
          "strength": 0.55,
          "url": "https://civitai.com/models/2134096?modelVersionId=3415857"
        }
      ],
      "prompt": "Sh4rpD3tails. Editorial documentary photograph of a master Italian luthier inspecting a newly carved pale spruce cello soundboard inside a sunlit alpine violin workshop in Cremona. Wearing a worn indigo denim workshirt and heavy canvas apron, both hands angle the sculpted wood plate toward a tall north window while hand chisels, curled maple shavings, and amber varnish jars crowd the scarred workbench.\n\nMedium-wide 50mm horizontal composition with finished varnished violins hanging in warm bokeh along aged timber walls; crisp directional window light rakes across fine spruce grain lines, floating sawdust motes, and authentic skin detail on knuckles.\n\nRazor-sharp medium-format documentary photography with extraordinary tactile clarity in wood fibers, steel blade edges, linen weave, and natural workshop shadows."
    }
  ]
};
