<div align="center">

![icon](./extension/public/icons/icon128.png)

# SponsorSkipperNet

Local pure-audio temporal segment localization model & browser extension for marking and skipping in-video sponsor segments.

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cecpbeibjcpokpganffkkjbmbbipdieg?label=Chrome%20Web%20Store&logo=googlechrome&logoColor=white&color=4285F4)](https://chromewebstore.google.com/detail/sponsorskippernet/cecpbeibjcpokpganffkkjbmbbipdieg)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9.svg)](LICENSE)
[![Model: v1.6 (38.6 MiB)](https://img.shields.io/badge/Model-v1.6%20(38.6%20MiB)-10b981.svg)](MODEL_CARD.md)

**English** · [简体中文](README.zh-CN.md)

[Models & Benchmarks](#models--benchmarks) · [Site Compatibility & Compliance](#site-compatibility--compliance) · [Quick Start](#quick-start) · [Site Policy](#website-detection--policy) · [Docs](#docs)

<img width="1817" height="1337" alt="image" src="https://github.com/user-attachments/assets/2297d96d-df03-41ac-8c9c-9fe6803bfcf7" />

</div>

---

**SponsorSkipperNet** is both a Chromium browser extension and a pure-audio temporal segment localization model built on **SenseVoice Encoder**, trained on thousands of hours of mixed Chinese and English community-annotated data.

All inference runs locally on your device without external APIs or crowdsourced lookup databases — newly published videos work right away, and no audio or browsing data ever leaves your device.

## Features

- **5-category timeline localization**: detects **intros** (`intro`), **outros** (`outro`), **sponsor reads** (`sponsor`, auto-skip by default), **self-promotions** (`selfpromo`), and **interaction reminders** (`interaction`) directly from audio and marks them on the video progress bar.
- **Per-category rules & guardrails**: configure each category as auto-skip, prompt, highlight, or disabled, with one-click Undo after skipping.
- **Offline CLI**: analyze local audio/video files from the command line and export JSON, SRT subtitles, or FFmpeg chapters (see [inference/README.md](inference/README.md)).

## Models & Benchmarks

The extension bundles **`v1.6`**, a compact pure-audio model (`38.58 MiB` weights, 100% drop-in compatible with `v1.5`) trained on LLM-audited Gold v2 labels with a refreshed 70L teacher and 12-checkpoint Q4-QAT hybrid soup — bringing major recall gains on short, multi-segment, and tail sponsor reads alongside lower ad-free false positives.

Starting with `v1.6`, primary metrics are reported on our **3-pass LLM-audited Gold v3 creator-disjoint benchmarks** (zero creator overlap, `th=0.85`, `IoU ≥ 0.5`; `v1.6` measured with the deployed ONNX Q4/Q8 head vs `v1.5` PyTorch baseline):

| Variant | Weight Size | Bench-Normal v1 (`1,448` gold)<br>F1 (P / R) | Ad-Free FPR<br>(Normal) | Bench-Hard v1 (`678` gold)<br>F1 (P / R) | Loud-BGM-250 (`3–8 dB`)<br>F1 |
| --- | :---: | :---: | :---: | :---: | :---: |
| **`v1.6`** (default) | `38.58 MiB` | **`0.9051`** (`97.4%` / **`84.6%`**) | **`1.02%`** | **`0.7520`** (`87.7%` / **`65.8%`**) | **`0.8986`** |
| `v1.5` (previous) | `38.58 MiB` | `0.8987` (**`98.4%`** / `82.7%`) | `1.28%` | `0.7126` (**`90.1%`** / `58.9%`) | `0.8895` |

See [MODEL_CARD.md](MODEL_CARD.md) for full benchmarks, per-category metrics, architecture details, and limitations.

## Site Compatibility & Compliance

The browser extension is built primarily for **YouTube**, and only YouTube is enabled by default (all other websites are disabled until you explicitly opt in from the popup).

Because SponsorSkipperNet detects segments purely from audio, it does not bind to a single platform. Instead, it uses a **heuristic audio-capture and progress-bar discovery pipeline**, which allows it to work on most streaming websites that play media with standard HTML5 `<video>` / `<audio>` elements (such as Vimeo, online courses, and podcasts) once enabled.

> [!WARNING]
> **Do not use on strict Mainland China streaming platforms**
>
> For platforms with stricter legal and anti-tampering enforcement (such as Youku or Bilibili), **please do not use this extension even if the generic heuristic happens to work**, so as to avoid potential legal/ToS issues and account risk-control penalties.

For compliance and to respect site owners' wishes, website developers who do not want SponsorSkipperNet used on their site can declare a global policy variable to prevent activation or display a risk warning before enabling (see [Website Detection & Policy](#website-detection--policy) below).

## Quick Start

### Browser Extension (Chrome / Edge / Brave / Firefox)

Install directly from the Chrome Web Store (recommended — works on Chrome, Edge, Brave, and other Chromium browsers):

<a href="https://chromewebstore.google.com/detail/sponsorskippernet/cecpbeibjcpokpganffkkjbmbbipdieg"><img src="https://developer.chrome.com/static/docs/webstore/branding/image/iNEddTyWiMfLSwFD6qGq.png" alt="Available in the Chrome Web Store" height="58" /></a>

<details>
<summary>Manual install from GitHub Releases (Chrome / Firefox)</summary>

**Chrome / Edge / Brave**
1. Download `sponsorskippernet-chrome-*.zip` from [GitHub Releases](../../releases) and unzip it.
2. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the extracted folder.

**Firefox (128+)**
1. Download `sponsorskippernet-firefox-*.xpi` from [GitHub Releases](../../releases).
2. Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on...**, and select the `.xpi` file (or install directly in Firefox Developer Edition / Nightly with `xpinstall.signatures.required = false`).
3. On YouTube, open the extension popup once and click **Grant access on youtube.com** (Firefox MV3 requires explicit host-permission approval).

</details>

<details>
<summary>Build from source</summary>

```bash
node scripts/sync-weights.mjs
cd extension
pnpm install
pnpm build          # Chrome  -> extension/dist
pnpm build:firefox  # Firefox -> extension/dist-firefox
pnpm package:firefox # Firefox XPI -> release-artifacts/sponsorskippernet-firefox-*.xpi
```

Load `extension/dist` in `chrome://extensions`, or `extension/dist-firefox/manifest.json` in `about:debugging#/runtime/this-firefox`.

</details>

## Website Detection & Policy

Websites can detect SponsorSkipperNet and declare a site-level policy using global variables on `window`:

- **Detect extension**: when SponsorSkipperNet is active on a page, `window.__SPONSOR_SKIPPER_NET__` is set to `{ active: true, version }`.
- **Not recommended (yellow risk warning when enabling)**:
  ```js
  window.__SPONSOR_SKIPPER_NET_POLICY__ = "warn";
  // Or with a custom message:
  window.__SPONSOR_SKIPPER_NET_POLICY__ = {
    mode: "warn",
    reason: "Optional message shown to the user",
  };
  ```
- **Disable extension (block activation on your site)**:
  ```js
  window.__SPONSOR_SKIPPER_NET_POLICY__ = "disable";
  // Or with a custom message:
  window.__SPONSOR_SKIPPER_NET_POLICY__ = {
    mode: "disable",
    reason: "Optional message shown to the user",
  };
  ```

## Docs

- [MODEL_CARD.md](MODEL_CARD.md): model details, full benchmarks, and limitations
- [docs/architecture.md](docs/architecture.md): audio capture, timeline overlay, and playback guardrails
- [docs/training.md](docs/training.md): training and ONNX export on custom datasets
- [inference/README.md](inference/README.md): offline CLI usage
- [weights/README.md](weights/README.md): pretrained weight files
- [PRIVACY.md](PRIVACY.md): privacy policy

## License

[MIT License](LICENSE)
