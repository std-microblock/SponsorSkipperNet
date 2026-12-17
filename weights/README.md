# Pretrained Model Weights (`v1.6`)

This directory stores the pretrained **`v1.6`** ONNX model bundle (`38.58 MiB` total) synced into the browser extension and used by the standalone CLI.

| File | Description | Size |
| --- | --- | :---: |
| `sensevoice_encoder.onnx` | Distilled 14-layer mixed Q4/Q8 audio encoder (`MatMulNBits`: `enc0 Q8 + Q4 b32 + top-3 tp_encoders Q8 b128`, unchanged from `v1.5`) | `32.28 MiB` |
| `sponsor_head.onnx` | `SponsorSkipperNet v1.6` 4.0 Hz localization head (`MatMulNBits` Q4 `b32` + heads Q8 `b64`, 12-checkpoint hybrid soup + bit-exact Q4 STE QAT, `T=1.35`) | `6.27 MiB` |
| `sensevoice_cmvn.json` | Kaldi 80-mel Fbank + LFR(`7, 6`) + CMVN parameters | `30.5 KiB` |
| `sponsor_head_meta.json` | Model metadata (`v1.6`), calibrated temperature (`T=1.35`), default threshold (`0.85`), and Gold v3 Benchmarks v1 metrics | `~3.3 KiB` |

## Syncing into the Extension

```bash
node scripts/sync-weights.mjs
cd extension && pnpm build
```

See [MODEL_CARD.md](../MODEL_CARD.md) for the ONNX tensor contract and evaluation benchmarks.
