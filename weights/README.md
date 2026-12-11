# Pretrained Model Weights (`v1.4`)

This directory stores the pretrained **`v1.4`** ONNX model bundle (`35.15 MiB` total) synced into the browser extension and used by the standalone CLI.

| File | Description | Size |
| --- | --- | :---: |
| `sensevoice_encoder.onnx` | Distilled 14-layer mixed Q4/Q8 audio encoder (`MatMulNBits`) | `28.85 MiB` |
| `sponsor_head.onnx` | `SponsorSkipperNet v1.4` 4.0 Hz localization head (`MatMulNBits` Q4/Q8 mixed) | `6.27 MiB` |
| `sensevoice_cmvn.json` | Kaldi 80-mel Fbank + LFR(`7, 6`) + CMVN parameters | `30.5 KiB` |
| `sponsor_head_meta.json` | Model metadata (`v1.4`), calibrated temperature (`T=2.0`), default threshold (`0.85`), and benchmark metrics | `~1.3 KiB` |

## Syncing into the Extension

```bash
node scripts/sync-weights.mjs
cd extension && pnpm build
```

See [MODEL_CARD.md](../MODEL_CARD.md) for the ONNX tensor contract and evaluation benchmarks.
