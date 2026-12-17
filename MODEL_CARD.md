---
language:
  - zh
  - en
  - multilingual
license: mit
library_name: onnxruntime
pipeline_tag: audio-classification
tags:
  - audio
  - sponsor-detection
  - ad-skipping
  - temporal-action-localization
  - sensevoice
  - conformer
  - actionformer
  - onnx
  - webgpu
  - local-ai
metrics:
  - f1
  - precision
  - recall
  - pr_auc
model-index:
  - name: SponsorSkipperNet-v1.6
    results:
      - task:
          type: temporal-action-localization
          name: Pure-Audio Sponsor Segment Localization (Default Shipped v1.6, ONNX Q4/Q8)
        dataset:
          name: Bench-Normal v1 (LLM-Audited Gold v3, Creator-Disjoint)
          type: creator-disjoint-validation
          split: test (1,448 gold random videos, 0 creator overlap)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9732
          - name: Sponsor Peak Segment F1 @ IoU>=0.5
            type: f1
            value: 0.9107
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.9051
          - name: Sponsor Segment Precision @ IoU>=0.5 (th=0.85)
            type: precision
            value: 0.9738
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8456
          - name: Sponsor Mean IoU (matched TP, th=0.85)
            type: mean_iou
            value: 0.9346
          - name: Ad-Free False Positive Rate (th=0.85)
            type: fpr
            value: 0.0102
      - task:
          type: temporal-action-localization
          name: Hard-Case Sponsor Localization (Default Shipped v1.6, ONNX Q4/Q8)
        dataset:
          name: Bench-Hard v1 (LLM-Audited Gold v3, Creator-Disjoint)
          type: creator-disjoint-validation
          split: test (678 gold hard videos, 0 creator overlap)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.8859
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.7520
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.6582
      - task:
          type: temporal-action-localization
          name: Loud-BGM (3-8 dB SNR) Continuous Stress Benchmark (Default Shipped v1.6, ONNX Q4/Q8)
        dataset:
          name: Loud-BGM-250 v1 (LLM-Audited Gold v3, Creator-Disjoint)
          type: creator-disjoint-validation
          split: test (250 gold videos, 3-8 dB continuous real BGM)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9623
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.8986
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8333
  - name: SponsorSkipperNet-v1.5
    results:
      - task:
          type: temporal-action-localization
          name: Pure-Audio Sponsor Segment Localization (Previous Shipped v1.5)
        dataset:
          name: Unseen-Creator Held-Out Online Video Audio Benchmark
          type: creator-disjoint-validation
          split: validation (1,249 frozen videos, 0 creator overlap)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9448
          - name: Sponsor Peak Segment F1 @ IoU>=0.5
            type: f1
            value: 0.9183
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.9182
          - name: Sponsor Segment Precision @ IoU>=0.5 (th=0.85)
            type: precision
            value: 0.9784
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8649
          - name: Sponsor Mean IoU (matched TP, th=0.85)
            type: mean_iou
            value: 0.9399
          - name: Ad-Free False Positive Rate (th=0.85)
            type: fpr
            value: 0.0136
      - task:
          type: temporal-action-localization
          name: Loud-BGM (3-8 dB SNR) Continuous Stress Benchmark (Previous Shipped v1.5)
        dataset:
          name: Unseen-Creator Held-Out Continuous Loud-BGM Audio Benchmark
          type: creator-disjoint-validation
          split: validation (300 frozen videos, 3-8 dB continuous real BGM)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9615
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.9383
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8994
  - name: SponsorSkipperNet-v1.4
    results:
      - task:
          type: temporal-action-localization
          name: Pure-Audio Sponsor Segment Localization (Previous Shipped v1.4)
        dataset:
          name: Unseen-Creator Held-Out Online Video Audio Benchmark
          type: creator-disjoint-validation
          split: validation (1,249 frozen videos, 0 creator overlap)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9418
          - name: Sponsor Peak Segment F1 @ IoU>=0.5
            type: f1
            value: 0.9180
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.9144
          - name: Sponsor Segment Precision @ IoU>=0.5 (th=0.85)
            type: precision
            value: 0.9858
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8527
          - name: Sponsor Mean IoU (matched TP, th=0.85)
            type: mean_iou
            value: 0.9389
          - name: Ad-Free False Positive Rate (th=0.85)
            type: fpr
            value: 0.0085
  - name: SponsorSkipperNet-v1.3
    results:
      - task:
          type: temporal-action-localization
          name: Pure-Audio Sponsor Segment Localization (Previous Shipped v1.3)
        dataset:
          name: Unseen-Creator Held-Out Online Video Audio Benchmark
          type: creator-disjoint-validation
          split: validation (1,249 frozen videos, 0 creator overlap)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9427
          - name: Sponsor Segment F1 @ IoU>=0.5 (default th=0.85)
            type: f1
            value: 0.9068
          - name: Sponsor Segment Precision @ IoU>=0.5 (th=0.85)
            type: precision
            value: 0.9810
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8431
          - name: Sponsor Mean IoU (matched TP, th=0.85)
            type: mean_iou
            value: 0.9424
          - name: Ad-Free False Positive Rate (th=0.85 / strict th=0.90)
            type: fpr
            value: 0.0068
  - name: SponsorSkipperNet-v1-Full
    results:
      - task:
          type: temporal-action-localization
          name: Pure-Audio Sponsor Segment Localization (70-Layer Reference)
        dataset:
          name: Unseen-Creator Held-Out Online Video Audio Benchmark
          type: creator-disjoint-validation
          split: validation (1,249 videos, 0 creator overlap)
        metrics:
          - name: Sponsor Frame PR-AUC
            type: pr_auc
            value: 0.9511
          - name: Sponsor Peak Segment F1 @ IoU>=0.5
            type: f1
            value: 0.9193
          - name: Sponsor Segment F1 @ IoU>=0.5 (th=0.85)
            type: f1
            value: 0.9066
          - name: Sponsor Segment Precision @ IoU>=0.5 (th=0.85)
            type: precision
            value: 0.9749
          - name: Sponsor Segment Recall @ IoU>=0.5 (th=0.85)
            type: recall
            value: 0.8472
          - name: Sponsor Mean IoU (matched TP, th=0.85)
            type: mean_iou
            value: 0.9442
          - name: Ad-Free False Positive Rate (th=0.85 / strict th=0.90)
            type: fpr
            value: 0.0153
---

# Model Card: SponsorSkipperNet v1.6

## 1. Model Summary

**SponsorSkipperNet v1.6** is a compact, **pure-audio** temporal segment localization system that detects in-video sponsor reads, self-promotions, interaction reminders, intros, and outros directly from raw audio — without runtime ASR transcripts, video frames, metadata scraping, or cloud APIs.

The default shipped **`v1.6`** release keeps the exact **`38.58 MiB`** footprint and ONNX tensor contract of `v1.5`, pairing the unchanged **14-layer mixed Q4/Q8 SenseVoice audio encoder** (`32.28 MiB` `MatMulNBits`: `enc0 Q8 + Q4 b32 + top-3 tp_encoders Q8 b128`) with a retrained **4.0 Hz temporal localization head** (`6.27 MiB` mixed Q4/Q8 `MatMulNBits`, calibrated temperature `T = 1.35`, default `th=0.85`). The `v1.6` head is built from a **12-checkpoint, 4-trajectory hybrid soup + bit-exact Q4 STE QAT** (`blend_ABD_QAT_50_50`) trained on **33.7k LLM-audited Gold v2 training videos** with a refreshed 70L teacher, mined decoy hard-negative spans, CTA masking, semantic shift alignment, and lightweight balanced-TTS regularization.

Starting with `v1.6`, we evaluate on permanent **3-pass LLM-audited Gold v3 creator-disjoint benchmarks** (`0` creator overlap with training; all model selection and temperature calibration performed strictly on `Bench-Dev v1`):
- **Shipped `v1.6` (`38.58 MiB`, deployed ONNX Q4/Q8, `th=0.85`, `IoU ≥ 0.5`)**:
  - **Bench-Normal v1 (`1,448` gold random / `1,500` incl. ambiguous)**: **`0.9732` PR-AUC** (`+0.0047` vs `v1.5`), **`0.9051` F1** (`+0.0064` vs `0.8987`; `97.38%` P, **`84.56%`** R, `0.935` mIoU, **`1.02%`** ad-free FPR [down from `1.28%`], **`2.38s`** start MAE / **`0.85s`** med, `0.79s` end MAE); peak **`0.9107`** F1 at `th=0.70` (`1.28%` AF-FPR). Including ambiguous items (`1,500`): `0.8784` F1 (`+0.0052` vs `0.8732`).
  - **Bench-Hard v1 (`678` gold hard / `750` incl. ambiguous)**: **`0.8859` PR-AUC** (`+0.0141`), **`0.7520` F1** (**`+0.0394`** vs `0.7126`; `87.70%` P, **`65.82%`** R, **`1.02%`** hard-neg FPR [down from `2.04%`], **`5.61s`** start MAE [`-1.07s`], **`1.56s`** end MAE [`-0.43s`]; `7.02%` AF-FPR vs `6.02%`). Including ambiguous items (`750`): `0.6755` F1 (`+0.0417` vs `0.6338`).
  - **Loud-BGM-250 v1 (`250` gold, 3–8 dB continuous SNR)**: **`0.9623` PR-AUC** (`+0.0060`), **`0.8986` F1** (`+0.0091` vs `0.8895`; `97.48%` P, **`83.33%`** R, `1.27%` AF-FPR, `0.97s` end MAE).
  - **Major slice recall gains** (`Bench-Normal` gold, `v1.5 → v1.6` ONNX): multi-ad `41% → 50%`, short `<15s` `27% → 41%`, tail `≥0.8` `31% → 51%` (single-ad remains `93.2%`, long `>60s` `95.1%`).
- **Previous `v1.5` (`38.58 MiB` total weights)**: On the same Gold v3 suite (PyTorch BF16 baseline, `T=2.0`): `0.8987` Normal F1 (`1.28%` AF-FPR), `0.7126` Hard F1 (`6.02%` AF-FPR), `0.8895` Loud-BGM-250 F1. On legacy community-labeled Frozen-1249: `0.9448` PR-AUC / `0.9182` F1; Loud-BGM Frozen-300: `0.9383` F1.
- **Previous `v1.4` (`35.15 MiB` total weights)**: `0.9418` Clean PR-AUC, `0.9180` Peak F1, `0.9144` Clean F1 @ `th=0.85` (`98.58%` P, `85.27%` R, `0.9389` mIoU, `0.85%` AF FPR, `3.30s` start MAE, `0.81s` end MAE); Loud-BGM Frozen-300 `0.9419` PR-AUC / `0.8910` F1 (`82.25%` R).
- **Previous `v1.3` (`34.65 MiB` total weights)**: `0.9427` PR-AUC, `0.9108` Peak F1, `0.9068` F1 @ `th=0.85` (`98.10%` P, `84.31%` R, `0.9424` mIoU, `0.68%` AF FPR, `2.08%` hard-neg FPR, `3.04s` start MAE, `0.69s` end MAE).
- **High-Accuracy Reference `v1-full` (`175.26 MiB` weights, 70-layer backbone)**: **`0.9511`** PR-AUC, **`0.9193`** Peak F1 @ IoU ≥ 0.5 (`@0.58`), `0.9066` F1 at default `th=0.85` (`97.49%` precision, `84.72%` recall, `0.9442` mean IoU, `1.53%` ad-free FPR, `0.71s` end MAE; strict `th=0.90` reaches **`0.17%`** ad-free FPR / **`0.00%`** hard-neg FPR; Full-5664 **`0.9543`** PR-AUC / **`0.8985`** Peak F1).

---

## 2. Model Details & Architecture

### Specifications

| Property | Shipped `v1.6` (Default) | Reference `v1-full` |
| --- | --- | --- |
| **Model Name** | `SponsorSkipperNet-v1.6` | `SponsorSkipperNet-v1-Full` |
| **Audio Backbone** | 14-layer SenseVoice SANM encoder (`44.3M` params, `enc0 Q8 + Q4 b32 + tp Q8 b128`, reused from `v1.5`) | 70-layer SenseVoice-Small encoder (`221.1M` params) |
| **Localization Head** | 4.0 Hz 1D U-Net + 5L SwiGLU RoPE Conformer + 1 Hz `raw_to_bottleneck` semantic side-branch + ActionFormer offsets (`d_model=256`, `7.55M` params) | 4.0 Hz 1D U-Net + 6L SwiGLU RoPE Conformer + ActionFormer offsets (`d_model=384`, `19.39M` params) |
| **Temporal Resolution** | `4.0 Hz` (`0.25s` per step) / `1.0 Hz` global reasoning bottleneck | `4.0 Hz` (`0.25s` per step) / `1.0 Hz` global reasoning bottleneck |
| **Output Categories (5)** | `sponsor`, `selfpromo`, `interaction`, `intro`, `outro` | `sponsor`, `selfpromo`, `interaction`, `intro`, `outro` |
| **Default Operating Threshold** | `0.85` (`T = 1.35` baked into ONNX) | `0.85` (`T = 2.5` baked into ONNX) |
| **Quantized Weight Size** | **`38.58 MiB`** (`32.28 MiB` Q4/Q8 enc + `6.27 MiB` Q4/Q8 head) | `175.26 MiB` (`136.01 MiB` Q4 b32 enc + `39.22 MiB` FP16 head) |
| **License** | MIT | MIT |

### End-to-End Architecture

```mermaid
flowchart TD
    A["16 kHz Mono Audio Waveform"] --> B["Kaldi 80-Mel Fbank (25ms/10ms)<br/>+ LFR(7, 6) + CMVN [T_lfr, 560]"]
    A --> C["8-Dim Local Acoustic Cues (4.0 Hz)<br/>RMS, Silence, RMS-Std, ZCR,<br/>Low/High Mel, Flux, Contrast"]
    B --> D["Distilled 14L Audio Encoder ONNX<br/>(30s chunks, 2s overlap)<br/>[B, T_lfr, 512]"]
    D --> E["4.0 Hz Temporal Grid Pooling<br/>[B, T, 512]"]
    E --> F["ONNX-Native 10-Ch Symmetric Cues<br/>bwd/fwd jumps (0.25s/1s/4s),<br/>4s & 12s L/R contrast, global_dev, norm"]
    E --> G["Stem Fusion (d_model = 256)"]
    C --> G
    F --> G
    P["3-Ch Position Features<br/>rel_pos, dist_start, dist_end"] --> G
    G --> H["4.0 Hz Local Conv Encoder (k=7, dil=1,2)"]
    H --> I["2.0 Hz Downsample + Local Conv"]
    I --> J["1.0 Hz Bottleneck: Local Conv +<br/>5-Layer SwiGLU RoPE Conformer (dw k=15)"]
    J --> K["2.0 Hz Skip-Connected U-Net Decoder"]
    K --> L["4.0 Hz Skip-Connected U-Net Decoder"]
    L --> M1["Frame Probs [B, T, 5]<br/>(Temperature T=2.0)"]
    L --> M2["Boundary Probs [B, T, 5, 2]<br/>(Start / End Gaussian Peaks)"]
    L --> M3["ActionFormer Offsets [B, T, 5, 2]<br/>(d_left, d_right in seconds)"]
    J --> M4["Attention-Pooled Video Probs [B, 5]"]
    M1 --> N["Post-Processing Decoder<br/>O(T) Moving-Average Dual-Gate + Short-Segment Guard<br/>+ Double-Boundary Split + Offset Median Consensus"]
    M2 --> N
    M3 --> N
    M4 --> N
    N --> O["Continuous Skip Segments<br/>(category, start, end, confidence)"]
```

### ONNX Tensor I/O Contract

All model versions share the exact same ONNX tensor contract:

| Model File | Input Tensors | Output Tensors |
| --- | --- | --- |
| `sensevoice_encoder.onnx` | `speech: float32[B, T_lfr, 560]`<br>`speech_lengths: int32[B]` | `encoder_out: float32[B, T_lfr, 512]` |
| `sponsor_head.onnx` | `feats: float32[B, T, 512]`<br>`acoustic_feats: float32[B, T, 8]`<br>`pos_feats: float32[B, T, 3]`<br>`mask: float32[B, T]` | `frame_probs: float32[B, T, 5]`<br>`boundary_probs: float32[B, T, 5, 2]`<br>`offset_preds: float32[B, T, 5, 2]`<br>`video_probs: float32[B, 5]` |

---

## 3. Intended Use & Out-of-Scope Uses

### Intended Uses
- Client-side browser playback enhancement for skipping or marking embedded sponsor reads, intros, outros, and promos on standard HTML5 `<video>` / `<audio>` players.
- Offline media indexing, subtitle generation, and chapter extraction via `inference/predict.py`.
- Open-source research on pure-audio temporal action localization and edge WebGPU model compression.

### Out-of-Scope Uses
- Automated content moderation, legal compliance adjudication, or ad-billing verification without human review.
- Zero-latency (<1s) live broadcast streams (SponsorSkipperNet uses bidirectional temporal windows for high boundary precision).
- Platform-specific API scraping or bypassing DRM/access controls (inference operates strictly on local decoded PCM audio).

---

## 4. Training Data & Privacy

- **Corpus Composition**: Trained on a diverse crowd-labeled online video audio corpus spanning **~41.7k community-annotated videos** (tech reviews, commentary, tutorials, gaming, vlogs, science, and podcasts), including both sponsored videos and verified ad-free / hard-negative videos, with **5,664 held-out validation videos across 1,357 unseen creators**.
- **Data Hygiene**:
  - Malformed and full-video spam annotations (`>= 85%` of total duration) are stripped prior to target generation.
  - Strict **creator-disjoint GroupSplit** guarantees **0 creator overlap** between training and validation so metrics measure generalization to unseen speakers, microphones, and transition styles.
- **Privacy**:
  - At runtime, no transcripts or text are generated, stored, or transmitted.
  - All runtime inference executes locally on-device (WebGPU or CPU WASM / ONNX Runtime).

---

## 5. Training & Distillation Procedure

1. **Encoder Distillation (`SenseVoice-Lite-14L v1.5`)**: Distilled from the 70-layer SenseVoice-Small teacher using **Bit-Exact Mixed-QAT Full-Vocab Distillation** with a **2,500-clip real train-only BGM & gameplay-SFX bank** (speed/pitch jitter + 20% dual-layer BGM/SFX mixing):
   - Upgraded ONNX Runtime `MatMulNBits` symmetric signed-max STE quantization (`enc0` Q8 `b128`, middle 10 layers Q4 `b32`, top-3 `tp_encoders` Q8 `b128`), achieving **`0.9992`** end-to-end ONNX cosine parity;
   - Parameter-free LayerNorm before intermediate tap cosine alignment (fixing DC-bias shift across `tp_norm`) paired with 60 ms + 4.0 Hz + 1.0 Hz pooled alignment and `2.5×` non-blank lexical-frame feature weighting;
   - Exact **full 25,055-token CTC partition KL** + `T=1.0` sharp top-1 CE (eliminating out-of-top-64 unpenalized hallucinations; **`73.4%`** clean / **`62.2%`** loud-BGM non-blank CTC match, `+8.0%` / `+12.9%` over `v1.2`), plus bounded **Bernoulli probability KL** 70L teacher task-KD.
2. **Offline Label Cleaning & Head Training (`SponsorSkipperNet v1.6`)**: All **41,738** community-annotated videos were audited offline via cascaded CTC transcription + multi-pass LLM verification (Gold v2 for training, Gold v3 for held-out benchmarks; `6,565` disputed/soft/multi-ad training videos re-verified on full 70L transcripts), yielding **33,678 clean gold training videos** (`4,722` refined boundaries, `+1,759` recovered sponsor segments, `216` false positives flipped to hard negatives, `2,055` ambiguous/excluded items removed):
   - Augmented with **33,958** mined decoy hard-negative spans, **18,037** CTA-masked training segments, **5,086** balanced 50/50 TTS clips (applied at 15% weight via model soup for PR-AUC regularization without degrading real-audio boundary sharpness), and `Qwen3-Embedding-0.6B` semantic shift alignment over `13,251` 70L-transcribed training videos;
   - Trained a refreshed 70L teacher (`teacher41k_v16`, `19.39M` params) on the cleaned corpus, then distilled into the `7.55M` student head (keeping `v1.5`'s `2L` 1 Hz `raw_to_bottleneck` semantic side-branch for zero latency/size regression) across multiple trajectories (`Exp A` pure clean, `Exp B` TTS-regularized, `Exp D` stronger KD + semantic shift + soft-ad boost).
3. **12-Checkpoint Hybrid Q4/Q8 QAT Soup & Calibration**:
   - Averaged 10 checkpoints across 3 FP/BF16 trajectories (`0.45 ExpA + 0.15 ExpB + 0.40 ExpD`), ran 2 epochs of bit-exact ORT `Q4 b32` (backbone) + `Q8 b64` (output heads) STE QAT, and blended `50/50` into the final **12-checkpoint `blend_ABD_QAT_50_50`** (`zero` inference overhead and near-zero quantization loss);
   - Calibrated logit temperature **`T = 1.35`** strictly on `Bench-Dev v1` (`Q4-sim`) and baked it into `sponsor_head.onnx` (default threshold remains `0.85`).

---

## 6. Evaluation Results

All primary metrics below are measured on the **1,249-video frozen unseen-creator validation set** (`0` creator overlap with training), alongside **Expanded-1783** and **Full-5664 (1,357 unseen creators)** splits.

### Sponsor Localization Operating Points

#### Shipped Default: `SponsorSkipperNet v1.6` (`38.58 MiB` Total Weights, Gold v3 Benchmarks v1)

Head-to-head comparison on permanent **3-pass LLM-audited Gold v3** creator-disjoint benchmarks (`th = 0.85`, `IoU ≥ 0.5`, `1,441` held-out creators excluded from training):

| Benchmark | Model | Slice | n | PR-AUC | F1 | Precision | Recall | Mean IoU | Ad-Free FPR | Hard-Neg FPR | Start MAE (Med) | End MAE |
| :--- | :--- | :--- | ---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Bench-Normal v1** | `v1.6` **ONNX Q4/Q8** | GOLD | 1,448 | **`0.9732`** | **`0.9051`** | `97.38%` | **`84.56%`** | `0.935` | **`1.02%`** | **`0.00%`** | **`2.38s`** (`0.85s`) | `0.79s` |
| **Bench-Normal v1** | `v1.6` PT (BF16) | GOLD | 1,448 | `0.9721` | **`0.9090`** | `97.49%` | **`85.15%`** | `0.933` | **`1.02%`** | **`0.00%`** | `2.40s` (`0.88s`) | `0.85s` |
| **Bench-Normal v1** | `v1.5` PT baseline | GOLD | 1,448 | `0.9685` | `0.8987` | **`98.39%`** | `82.70%` | `0.937` | `1.28%` | **`0.00%`** | `2.40s` (`0.96s`) | `0.78s` |
| **Bench-Normal v1** | `v1.6` **ONNX Q4/Q8** | GOLD+AMBIG | 1,500 | **`0.9661`** | **`0.8784`** | `97.00%` | **`80.26%`** | `0.933` | **`1.02%`** | **`0.00%`** | `2.42s` (`0.85s`) | `0.81s` |
| **Bench-Normal v1** | `v1.5` PT baseline | GOLD+AMBIG | 1,500 | `0.9604` | `0.8732` | **`98.16%`** | `78.63%` | `0.935` | `1.28%` | **`0.00%`** | `2.43s` (`0.95s`) | `0.80s` |
| **Bench-Hard v1** | `v1.6` **ONNX Q4/Q8** | GOLD | 678 | `0.8859` | **`0.7520`** | `87.70%` | **`65.82%`** | `0.876` | `7.02%` | **`1.02%`** | **`5.61s`** (`3.13s`) | **`1.56s`** |
| **Bench-Hard v1** | `v1.6` PT (BF16) | GOLD | 678 | **`0.8876`** | `0.7500` | `86.82%` | **`66.01%`** | **`0.878`** | `8.03%` | `2.04%` | **`5.54s`** (`3.08s`) | **`1.47s`** |
| **Bench-Hard v1** | `v1.5` PT baseline | GOLD | 678 | `0.8718` | `0.7126` | **`90.09%`** | `58.94%` | `0.868` | **`6.02%`** | `2.04%` | `6.68s` (`5.05s`) | `1.99s` |
| **Bench-Hard v1** | `v1.6` **ONNX Q4/Q8** | GOLD+AMBIG | 750 | **`0.8593`** | **`0.6755`** | `88.25%` | **`54.71%`** | `0.874` | `7.00%` | **`1.01%`** | `5.52s` (`2.77s`) | `1.66s` |
| **Bench-Hard v1** | `v1.5` PT baseline | GOLD+AMBIG | 750 | `0.8473` | `0.6338` | **`90.69%`** | `48.71%` | `0.871` | **`6.00%`** | `2.02%` | `6.34s` (`4.14s`) | `1.96s` |
| **Loud-BGM-250 v1** | `v1.6` **ONNX Q4/Q8** | GOLD | 250 | **`0.9623`** | **`0.8986`** | **`97.48%`** | **`83.33%`** | `0.927` | `1.27%` | **`0.00%`** | `2.34s` (`0.83s`) | `0.97s` |
| **Loud-BGM-250 v1** | `v1.5` PT baseline | GOLD | 250 | `0.9563` | `0.8895` | `96.84%` | `82.26%` | `0.935` | `1.27%` | **`0.00%`** | `2.03s` (`0.85s`) | `0.95s` |

- **Peak / Safe (`AF-FPR ≤ 2%`) on `Bench-Normal v1` GOLD (ONNX Q4/Q8)**: **`0.9107` F1** at `th = 0.70` (`96.68%` P / `86.08%` R / `1.28%` AF-FPR). Users preferring stricter precision can raise the threshold to `0.90–0.92`.
- **Legacy Frozen-1249 / Loud-BGM-300 rows below** are retained for historical comparison of `v1.5` and earlier releases.

#### Previous Release: `SponsorSkipperNet v1.5` (`38.58 MiB` Total Weights, Legacy Frozen-1249)

| Benchmark / Operating Point | Threshold | IoU | F1 | Precision | Recall | Mean IoU | Ad-Free FPR | Hard-Neg FPR | Start MAE (Med) | End MAE |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Clean-1249 Peak / High Recall** | `0.80` | `≥ 0.5` | **`0.9183`** | `97.69%` | **`86.63%`** | `0.9398` | `1.53%` | `2.08%` | **`2.96s`** (`1.15s`) | `0.78s` |
| **Clean-1249 Default (Recommended)** | `0.85` | `≥ 0.5` | **`0.9182`** | **`97.84%`** | **`86.49%`** | **`0.9399`** | **`1.36%`** | `2.08%` | `2.99s` (`1.27s`) | **`0.78s`** |
| **Loud-BGM 300 (3–8 dB Continuous)** | `0.85` | `≥ 0.5` | **`0.9383`** | **`98.06%`** | **`89.94%`** | `0.9329` | `2.11%` | **`0.00%`** | `3.66s` (`1.63s`) | **`0.69s`** |

- **Overall `v1.5` Sponsor Frame PR-AUC**: **`0.9448`** on Clean Frozen-1249 (`+0.30%` vs `v1.4`) and **`0.9615`** on Loud-BGM Frozen-300 (`+1.96%` vs `v1.4`). Under 3–8 dB continuous BGM, `v1.5` improves F1 by **`+0.0473`** (`0.8910 → 0.9383`) and cuts missed ads by **`43%`** (`30 → 17` FN).

#### Previous Release: `SponsorSkipperNet v1.4` (`35.15 MiB` Total Weights)

| Operating Point | Threshold | IoU | F1 | Precision | Recall | Mean IoU | Ad-Free FPR | Hard-Neg FPR | Start MAE (Med) | End MAE |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Peak F1** | — | `≥ 0.5` | `0.9180` | `97.11%` | `87.04%` | `0.9381` | `2.20%` | `2.08%` | `3.23s` (`1.24s`) | `0.83s` |
| **High Recall** | `0.80` | `≥ 0.5` | `0.9145` | `97.53%` | `86.08%` | `0.9385` | `1.86%` | `0.00%` | `3.27s` (`1.31s`) | `0.82s` |
| **Default** | `0.85` | `≥ 0.5` | `0.9144` | `98.58%` | `85.27%` | `0.9389` | `0.85%` | `0.00%` | `3.30s` (`1.35s`) | `0.81s` |
| **Loud-BGM 300 (3–8 dB)** | `0.85` | `≥ 0.5` | `0.8910` | `97.20%` | `82.25%` | — | — | — | — | — |

- **Overall `v1.4` Sponsor Frame PR-AUC**: `0.9418` on Clean Frozen-1249 (`0.9419` on Loud-BGM Frozen-300).

#### Previous Release: `SponsorSkipperNet v1.3` (`34.65 MiB` Total Weights)

| Operating Point | Threshold | IoU | F1 | Precision | Recall | Mean IoU | Ad-Free FPR | Hard-Neg FPR | Start MAE (Med) | End MAE |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Peak F1** | `0.74` | `≥ 0.5` | `0.9108` | — | — | — | — | — | — | — |
| **Default** | `0.85` | `≥ 0.5` | `0.9068` | `98.10%` | `84.31%` | `0.9424` | `0.68%` | `2.08%` | `3.04s` (`1.17s`) | `0.69s` |
| **Strict** | `0.90` | `≥ 0.5` | `0.8986` | — | — | — | `0.68%` | — | — | — |

- **Overall `v1.3` Sponsor Frame PR-AUC**: `0.9427` on Frozen-1249 (`0.9467` on Expanded-1783; `0.9470` on Full-5664).

#### High-Accuracy Reference: `SponsorSkipperNet v1-Full` (70-Layer Teacher Backbone, `175.26 MiB`)

| Operating Point | Threshold | IoU | F1 | Precision | Recall | Mean IoU | Ad-Free FPR | Hard-Neg FPR | Start MAE (Med) | End MAE (Med / ≤2s) | TP / FP / FN |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Peak F1** | `0.58` | `≥ 0.5` | **`0.9193`** | `94.65%` | **`89.36%`** | `0.9430` | `2.88%` | `6.25%` | **`2.61s`** (`0.85s`) | `0.73s` (`0.26s` / `94.8%`) | `655 / 37 / 78` |
| **Default** | `0.85` | `≥ 0.5` | **`0.9066`** | **`97.49%`** | **`84.72%`** | **`0.9442`** | `1.53%` | `4.17%` | `2.78s` (`1.07s`) | **`0.71s`** (`0.26s` / **`95.5%`**) | `621 / 16 / 112` |
| **Default (relaxed IoU)** | `0.85` | `≥ 0.3` | **`0.9109`** | **`97.96%`** | **`85.13%`** | `0.9418` | `1.53%` | `4.17%` | `2.96s` (`1.08s`) | `0.82s` (`0.26s` / `95.4%`) | `624 / 13 / 109` |
| **Strict** | `0.90` | `≥ 0.5` | `0.8666` | **`98.95%`** | `77.08%` | **`0.9483`** | **`0.17%`** | **`0.00%`** | `2.87s` (`1.19s`) | **`0.70s`** (`0.26s` / **`96.3%`**) | `565 / 6 / 168` |

- **Overall `v1-full` Sponsor Frame PR-AUC**: **`0.9511`** on Frozen-1249 (`62.32%` of matched starts within ±2s; **`95.49%`** of matched ends within ±2s at `@0.85`).
- **Full 5,664-video (1,357 unseen creators) split**: **`0.9543`** PR-AUC, Peak F1 **`0.8985`** (`@0.74`), Default `@0.85` F1 **`0.8853`** (`97.12%` P / `81.34%` R / `0.9353` mIoU / `2.67%` AF FPR / `6.38%` hard-neg FPR / `2.73s` start MAE [`1.06s` med] / `0.90s` end MAE), Strict `@0.90` F1 `0.8016` (`1.13%` AF FPR).

### All 5 Categories (Unseen-Creator Validation, Frozen-1249)

| Category | `v1.3` Frame PR-AUC | `v1-full` Frame PR-AUC | Default Action |
| --- | :---: | :---: | :---: |
| **`sponsor`** | **`0.9448`** (`v1.4`: `0.9418`, `v1.3`: `0.9427`) | **`0.9511`** (Full-5664 **`0.9543`**) | Auto Skip |
| `intro` | `0.6060` | **`0.6602`** | Manual Prompt |
| `selfpromo` | **`0.4508`** | `0.3989` | Manual Prompt |
| `interaction` | `0.2256` | **`0.2386`** | Manual Prompt |
| `outro` | `0.1174` | **`0.1586`** | Manual Prompt |

> [!NOTE]
> `sponsor` and `intro` carry the strongest audio-only signal. Secondary classes (`selfpromo`, `interaction`, `outro`) default to **Manual Prompt** to avoid unwanted auto-skips.

### Compression & Real-Audio Quantization Parity

Verified end-to-end on real unseen-creator raw audio files (including short `< 20s` segments and hard negatives) at `th = 0.85`:

| Variant | Encoder Size | Head Size | Total Weights | Real-Audio Feat Cos | 1,249-Video Val PR-AUC / F1 (`@0.85`) | Ad-Free FPR (`@0.85`) | Status |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **FP32 Reference (70L)** | `885.98 MB` | `77.86 MB` | `963.8 MB` | `1.000` | `0.9511` / `0.9066` (`0.9193` peak) | `1.53%` (`0.17%` @0.90) | Reference |
| **`v1-full` Q4 (`b32`) + FP16 Head (70L)** | `136.01 MiB` | `39.22 MiB` | `175.26 MiB` | `0.967` | **`0.9511`** / `0.9066` (**`0.9193`** peak) | `1.53%` (`0.17%` @0.90) | Reference (`v1.4.0+` Release) |
| **`v1.3` Mixed Q4(`b64`)+TP-Q8(`b128`) + 5L SwiGLU Q4 Head (14L)** | `28.85 MiB` | `5.76 MiB` | `34.65 MiB` | `1.0000` | `0.9427` / `0.9068` (`0.9108` peak) | `0.68%` | Previous (`v1.4.0`) |
| **`v1.4` Mixed Q4(`b64`)+TP-Q8(`b128`) + 5L SwiGLU Q4/Q8 Head (14L)** | `28.85 MiB` | `6.27 MiB` | `35.15 MiB` | `0.9995` | `0.9418` / `0.9144` (`0.9180` peak) | `0.85%` | Previous (`v1.4.1`) |
| **`v1.5` `enc0-Q8`+Q4(`b32`)+TP-Q8(`b128`) + 1Hz-Sem Q4/Q8 Head (14L)** | `32.28 MiB` | `6.27 MiB` | `38.58 MiB` | `0.9992` | `0.9448` / `0.9182` (`0.9183` peak) | `1.36%` | Previous (`v1.5.0`) |
| **Shipped `v1.6` (reused `v1.5` enc + 12-ckpt QAT Soup Head, 14L)** | **`32.28 MiB`** | **`6.27 MiB`** | **`38.58 MiB`** | **`0.9992`** | **`0.9732` / `0.9051` (Gold v3 Normal)** | **`1.02%`** | **Shipped Default (`v1.6.0+`)** |

---

## 7. Limitations & Risks

- **Soft-Segue Start Variance**: Creators often bridge naturally from content into a sponsor read ("speaking of which..."). End boundaries are sharp (`0.69s` MAE), while start boundaries have higher natural annotation ambiguity (`3.04s` MAE, `1.17s` median). The player UI always provides a one-click **Undo** action.
- **Language Distribution**: Although the SenseVoice backbone is multilingual (Mandarin, Cantonese, English, Japanese, Korean), the localization head was primarily trained on Chinese-dominant and bilingual creator speech; other languages benefit from fine-tuning via `docs/training.md`.
- **Full-Video Sponsored Reviews**: Dedicated product-review videos whose entire duration sounds promotional are protected by the **≥75% Full-Video Guardrail**, which demotes full-length spans to a manual prompt instead of skipping to EOF.
- **DRM / Opaque Streams**: When a site blocks range prefetching, the extension falls back to live Web Audio capture and analyzes audio as it plays.

---

## 8. Compute Footprint

- **Training**: Single consumer RTX-class GPU (BF16 mixed precision); `SponsorSkipperNet v1.3` head training completes in under 1.5 hours on pre-extracted 4 Hz features.
- **Inference**: Runs locally on WebGPU (~30–100× realtime) or CPU WASM / ONNX Runtime (~10–30× realtime) with zero cloud server footprint.

---

## 9. Citation

```bibtex
@software{sponsorskippernet,
  title   = {SponsorSkipperNet: Local Pure-Audio Neural Sponsor Localization},
  author  = {SponsorSkipperNet Contributors},
  year    = {2026},
  version = {1.6},
  license = {MIT}
}
```
