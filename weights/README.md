# Pretrained Model Weights (`v1.5`)

This directory stores the pretrained **`v1.5`** ONNX model bundle (`38.58 MiB` total) synced into the browser extension and used by the standalone CLI.

| File | Description | Size |
| --- | --- | :---: |
| `sensevoice_encoder.onnx` | Distilled 14-layer mixed Q4/Q8 audio encoder (`MatMulNBits`: `enc0 Q8 + Q4 b32 + top-3 tp_encoders Q8 b128`) | `32.28 MiB` |
| `sponsor_head.onnx` | `SponsorSkipperNet v1.5` 4.0 Hz localization head (`MatMulNBits` Q4 `b32` + heads Q8 `b64`, with 1 Hz `raw_to_bottleneck` semantic side-branch) | `6.27 MiB` |
| `sensevoice_cmvn.json` | Kaldi 80-mel Fbank + LFR(`7, 6`) + CMVN parameters | `30.5 KiB` |
| `sponsor_head_meta.json` | Model metadata (`v1.5`), calibrated temperature (`T=2.0`), default threshold (`0.85`), and Clean + Loud-BGM benchmark metrics | `~1.6 KiB` |

## Syncing into the Extension

```bash
node scripts/sync-weights.mjs
cd extension && pnpm build
```

See [MODEL_CARD.md](../MODEL_CARD.md) for the ONNX tensor contract and evaluation benchmarks.
