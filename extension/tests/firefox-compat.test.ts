import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildManifestForTarget,
  FIREFOX_GECKO_ID,
  FIREFOX_MIN_VERSION,
} from "../scripts/manifest-builder.mjs";
import { createFirefoxSourceArchive, createZipArchive } from "../scripts/package.mjs";
import { buildCanonicalPageBase, buildGenericMediaKey } from "../src/core/media-sniffer";

const baseManifest = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../public/manifest.json"), "utf8")
);

describe("Firefox MV3 manifest transformation", () => {
  it("preserves the Chromium MV3 manifest unchanged for chrome target", () => {
    const chromeManifest = buildManifestForTarget(baseManifest, "chrome");
    expect(chromeManifest).toEqual(baseManifest);
    expect(chromeManifest.permissions).toContain("offscreen");
    expect(chromeManifest.background).toEqual({
      service_worker: "background.js",
      type: "module",
    });
    expect(chromeManifest.browser_specific_settings).toBeUndefined();
  });

  it("produces a valid Firefox MV3 manifest with Event Page, gecko settings, and optional_permissions", () => {
    const ffManifest = buildManifestForTarget(baseManifest, "firefox");
    expect(ffManifest.manifest_version).toBe(3);
    expect(ffManifest.permissions).not.toContain("offscreen");
    expect(ffManifest.permissions).toEqual(
      expect.arrayContaining(["storage", "activeTab", "scripting"])
    );
    expect(ffManifest.background).toEqual({
      scripts: ["background.js"],
      type: "module",
    });
    expect(ffManifest.optional_host_permissions).toBeUndefined();
    expect(ffManifest.optional_permissions).toEqual(
      expect.arrayContaining(["http://*/*", "https://*/*"])
    );
    expect(ffManifest.host_permissions).toEqual(baseManifest.host_permissions);
    expect(ffManifest.content_scripts).toEqual(baseManifest.content_scripts);
    expect(ffManifest.browser_specific_settings?.gecko).toEqual({
      id: FIREFOX_GECKO_ID,
      strict_min_version: FIREFOX_MIN_VERSION,
      data_collection_permissions: {
        required: ["none"],
      },
    });
  });

  it("rejects unknown build targets", () => {
    expect(() => buildManifestForTarget(baseManifest, "safari")).toThrow(/Unsupported build target/);
  });
});

describe("inline battery-pause notifier for Firefox Event Page", () => {
  class MockBattery extends EventTarget {
    charging = true;
    setCharging(val: boolean): void {
      this.charging = val;
      this.dispatchEvent(new Event("chargingchange"));
    }
  }

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("delivers battery pause updates through the inline notifier without chrome.runtime.sendMessage", async () => {
    const sendMessage = vi.fn(async () => ({ ok: true }));
    vi.stubGlobal("chrome", { runtime: { sendMessage } });
    const battery = new MockBattery();
    vi.stubGlobal("navigator", { getBattery: async () => battery });

    const { setBatteryPause, setBatteryPauseNotifier } = await import(
      "../src/offscreen/battery-pause"
    );
    const states: boolean[] = [];
    setBatteryPauseNotifier(async (paused) => {
      states.push(paused);
      return { ok: true };
    });

    await setBatteryPause(true);
    battery.setCharging(false);
    battery.setCharging(true);

    expect(sendMessage).not.toHaveBeenCalled();
    expect(states).toEqual([false, true, false]);
  });
});

describe("Firefox Xray-safe URL canonicalization", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("canonicalizes URLs and strips tracking params even when URLSearchParams.entries throws under Xray", () => {
    vi.spyOn(URLSearchParams.prototype, "entries").mockImplementation(() => {
      throw new Error("Permission denied to access property Symbol.iterator");
    });

    const withTracking = "https://www.youtube.com/watch?v=jNQXAC9IVRw&themeRefresh=1&pp=abc&t=12s";
    const clean = "https://www.youtube.com/watch?v=jNQXAC9IVRw";

    expect(buildCanonicalPageBase(withTracking)).toBe("www.youtube.com/watch?v=jNQXAC9IVRw");
    expect(buildCanonicalPageBase(withTracking)).toBe(buildCanonicalPageBase(clean));
    expect(buildGenericMediaKey(withTracking, "blob:https://www.youtube.com/random-uuid", 19)).toBe(
      "www.youtube.com/watch?v=jNQXAC9IVRw#d=19"
    );
  });

  it("stably sorts remaining query parameters and handles encoded spaces cleanly", () => {
    expect(
      buildCanonicalPageBase("https://example.org/video?b=2&a=hello+world&utm_source=test&a=1")
    ).toBe("example.org/video?a=hello+world&a=1&b=2");
  });

  it("packages nested files with POSIX forward-slash ZIP paths and rejects sourcemaps", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ssn-pkg-test-"));
    try {
      const srcDir = path.join(tmpDir, "dist");
      fs.mkdirSync(path.join(srcDir, "icons"), { recursive: true });
      fs.writeFileSync(path.join(srcDir, "manifest.json"), '{"manifest_version":3}\n', "utf8");
      fs.writeFileSync(path.join(srcDir, "icons", "icon.txt"), "ok", "utf8");

      const outXpi = path.join(tmpDir, "test.xpi");
      const res = createZipArchive(srcDir, outXpi);
      expect(res.fileCount).toBe(2);
      expect(res.bytes).toBeGreaterThan(0);

      const raw = fs.readFileSync(outXpi);
      expect(raw.includes(Buffer.from("icons/icon.txt", "utf8"))).toBe(true);
      expect(raw.includes(Buffer.from("icons\\icon.txt", "utf8"))).toBe(false);

      fs.writeFileSync(path.join(srcDir, "background.js.map"), "{}", "utf8");
      expect(() => createZipArchive(srcDir, outXpi)).toThrow(/sourcemap/i);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it("packages a clean Firefox AMO source archive excluding node_modules and dist directories", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ssn-src-pkg-test-"));
    try {
      const extRoot = path.join(tmpDir, "extension");
      fs.mkdirSync(path.join(extRoot, "src"), { recursive: true });
      fs.mkdirSync(path.join(extRoot, "public", "models"), { recursive: true });
      fs.mkdirSync(path.join(extRoot, "scripts"), { recursive: true });
      fs.mkdirSync(path.join(extRoot, "tests"), { recursive: true });
      fs.mkdirSync(path.join(extRoot, "node_modules", "pkg"), { recursive: true });
      fs.mkdirSync(path.join(extRoot, "dist-firefox"), { recursive: true });

      fs.writeFileSync(path.join(tmpDir, "LICENSE"), "MIT\n", "utf8");
      for (const rootFile of [
        "package.json",
        "pnpm-lock.yaml",
        "pnpm-workspace.yaml",
        "tsconfig.json",
        "vitest.config.ts",
      ]) {
        fs.writeFileSync(path.join(extRoot, rootFile), "{}\n", "utf8");
      }
      fs.writeFileSync(path.join(extRoot, "src", "index.ts"), "export const x = 1;\n", "utf8");
      fs.writeFileSync(path.join(extRoot, "scripts", "build.mjs"), "// build\n", "utf8");
      fs.writeFileSync(path.join(extRoot, "tests", "smoke.test.ts"), "// test\n", "utf8");
      fs.writeFileSync(path.join(extRoot, "node_modules", "pkg", "index.js"), "ignored", "utf8");
      fs.writeFileSync(path.join(extRoot, "dist-firefox", "background.js"), "ignored", "utf8");

      const outZip = path.join(tmpDir, "source.zip");
      expect(() => createFirefoxSourceArchive(extRoot, outZip, "1.3.3")).toThrow(
        /Missing model file/i
      );

      for (const modelFile of [
        "sensevoice_encoder.onnx",
        "sponsor_head.onnx",
        "sensevoice_cmvn.json",
        "sponsor_head_meta.json",
      ]) {
        fs.writeFileSync(path.join(extRoot, "public", "models", modelFile), "ok", "utf8");
      }

      const res = createFirefoxSourceArchive(extRoot, outZip, "1.3.3");
      expect(res.fileCount).toBe(14);
      const raw = fs.readFileSync(outZip);
      expect(raw.includes(Buffer.from("README_BUILD.md", "utf8"))).toBe(true);
      expect(raw.includes(Buffer.from("LICENSE", "utf8"))).toBe(true);
      expect(raw.includes(Buffer.from("src/index.ts", "utf8"))).toBe(true);
      expect(raw.includes(Buffer.from("public/models/sponsor_head.onnx", "utf8"))).toBe(true);
      expect(raw.includes(Buffer.from("node_modules", "utf8"))).toBe(false);
      expect(raw.includes(Buffer.from("dist-firefox", "utf8"))).toBe(false);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
