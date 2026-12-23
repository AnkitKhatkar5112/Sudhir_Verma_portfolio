#!/usr/bin/env node
/**
 * fetch-assets.mjs
 * Downloads and verifies all live media assets from Sudhir Verma's verified dossier.
 * Checks HTTP 200, non-zero byte length, content-type, and magic bytes.
 *
 * Usage:
 *   node scripts/fetch-assets.mjs
 *   node scripts/fetch-assets.mjs --out "./public/assets"
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_OUT = path.resolve(__dirname, "..", "public", "assets");

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const OUT_ROOT = outIdx !== -1 && args[outIdx + 1] ? path.resolve(args[outIdx + 1]) : DEFAULT_OUT;

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const REQUEST_TIMEOUT_MS = 30000;
const CONCURRENCY = 6;

const HOSPITALS = [
  "logo-manipal.png",
  "logo-aoi.png",
  "logo-hcg.png",
  "logo-narayana.png",
  "logo-cytecare.png",
  "logo-kims.png",
  "logo-aster.png",
  "logo-blk-max.png",
  "logo-artemis.png",
  "logo-aditya-birla.png",
];

const DECK_SLIDES = Array.from({ length: 18 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    dest: `deck/slide-page-${num}.png`,
    urls: [`https://isotopeimaging.com/assets/images/slide-page-${num}.png`],
    kind: "png",
  };
});

const PDFS = [
  "isomax-picorad-calibration-sources-catalogue.pdf",
  "isomax-elora-import-noc-guidelines.pdf",
  "isomax-nema-testing-catalogue.pdf",
  "isomax-crystal-gamma-probe-catalogue.pdf",
  "isomax-relocation-commissioning-catalogue.pdf",
];

/** @type {Array<{ dest: string; urls: string[]; kind: 'jpg'|'png'|'webp'|'svg'|'pdf' }>} */
const ASSETS = [
  // 1. Founder portrait
  {
    dest: "portrait/ceo-sudhir-verma.jpg",
    urls: ["https://isotopeimaging.com/assets/images/ceo-sudhir-verma.jpg"],
    kind: "jpg",
  },

  // 2. Brand logos & icons
  {
    dest: "logos/isomax-logo-light.png",
    urls: ["https://isotopeimaging.com/assets/images/isomax-official-logo-transparent.png"],
    kind: "png",
  },
  {
    dest: "logos/isomax-logo-dark.png",
    urls: ["https://isotopeimaging.com/assets/images/isomax-official-logo-transparent-dark.png"],
    kind: "png",
  },
  {
    dest: "logos/isomax-icon.png",
    urls: ["https://isotopeimaging.com/icon.png"],
    kind: "png",
  },
  {
    dest: "logos/isomaxmb-logo.jpg",
    urls: ["https://www.isomaxmb.com/brand/isomax-logo.jpg"],
    kind: "jpg",
  },
  {
    dest: "logos/isomaxmb-icon.svg",
    urls: ["https://isomaxmb.com/icon.svg"],
    kind: "svg",
  },
  {
    dest: "logos/sip-logo.jpg",
    urls: ["https://sipfoundation.org/images/sip-official-logo.jpg"],
    kind: "jpg",
  },
  {
    dest: "logos/sip-icon.png",
    urls: ["https://sipfoundation.org/images/sip-icon-exact.png"],
    kind: "png",
  },

  // 3. Hospital client logos (10)
  ...HOSPITALS.map((file) => ({
    dest: `hospitals/${file}`,
    urls: [`https://isotopeimaging.com/assets/images/hospitals/${file}`],
    kind: /** @type {'png'} */ ("png"),
  })),

  // 4. ISOMAX venture, product, slot & equipment images (15)
  {
    dest: "isomax/hero-medical-imaging.png",
    urls: ["https://isotopeimaging.com/images/hero-medical-imaging.png"],
    kind: "png",
  },
  {
    dest: "isomax/crystal-gamma-probe.png",
    urls: ["https://isotopeimaging.com/images/products/crystal-gamma-probe.png"],
    kind: "png",
  },
  {
    dest: "isomax/nema-testing-overview.jpg",
    urls: ["https://isotopeimaging.com/images/products/nema-testing-overview.jpg"],
    kind: "jpg",
  },
  {
    dest: "isomax/safe-disposal-overview.jpg",
    urls: ["https://isotopeimaging.com/images/products/safe-disposal-overview.jpg"],
    kind: "jpg",
  },
  {
    dest: "isomax/calibration-phantom-and-line-source.png",
    urls: ["https://isotopeimaging.com/assets/images/products/calibration-phantom-and-line-source.png"],
    kind: "png",
  },
  {
    dest: "isomax/system-petct.png",
    urls: ["https://isotopeimaging.com/assets/images/system-petct.png"],
    kind: "png",
  },
  {
    dest: "isomax/system-gammacamera.png",
    urls: ["https://isotopeimaging.com/assets/images/system-gammacamera.png"],
    kind: "png",
  },
  {
    dest: "isomax/calibration-dose-calibrator.webp",
    urls: [
      "https://isotopeimaging.com/images/products/calibration-dose-calibrator.webp",
      "https://isotopeimaging.com/assets/images/products/calibration-dose-calibrator.webp",
    ],
    kind: "webp",
  },
  {
    dest: "isomax/calibration-line-sources.webp",
    urls: [
      "https://isotopeimaging.com/images/products/calibration-line-sources.webp",
      "https://isotopeimaging.com/assets/images/products/calibration-line-sources.webp",
    ],
    kind: "webp",
  },
  {
    dest: "isomax/calibration-phantoms.webp",
    urls: [
      "https://isotopeimaging.com/images/products/calibration-phantoms.webp",
      "https://isotopeimaging.com/assets/images/products/calibration-phantoms.webp",
    ],
    kind: "webp",
  },
  {
    dest: "isomax/slot_product_pre-owned-systems.jpg",
    urls: [
      "https://isotopeimaging.com/images/slots/slot_product_pre-owned-systems.jpg",
      "https://isotopeimaging.com/assets/images/slots/slot_product_pre-owned-systems.jpg",
    ],
    kind: "jpg",
  },
  {
    dest: "isomax/equip-discovery-iq.jpg",
    urls: [
      "https://isotopeimaging.com/images/equipment/WhatsApp_Image_2026-11-15_at_12_33_02_PM-72b23434.jpeg",
    ],
    kind: "jpg",
  },
  {
    dest: "isomax/equip-discovery-690.jpg",
    urls: ["https://isotopeimaging.com/images/equipment/d_690_jfif-688306c3.jpeg"],
    kind: "jpg",
  },
  {
    dest: "isomax/equip-infinia-hawkeye.jpg",
    urls: ["https://isotopeimaging.com/images/equipment/infinia_jfif-61052e47.jpeg"],
    kind: "jpg",
  },
  {
    dest: "isomax/equip-millennium-mg.jpg",
    urls: ["https://isotopeimaging.com/images/equipment/millennium_jfif-bc1a5746.jpeg"],
    kind: "jpg",
  },

  // 5. Corporate deck slides (18)
  ...DECK_SLIDES,

  // 6. SIP Foundation editorial imagery (3)
  {
    dest: "sip/dawn-sanctuary.jpg",
    urls: ["https://sipfoundation.org/images/dawn-sanctuary.jpg"],
    kind: "jpg",
  },
  {
    dest: "sip/inner-lamp.jpg",
    urls: ["https://sipfoundation.org/images/inner-lamp.jpg"],
    kind: "jpg",
  },
  {
    dest: "sip/morning-mist.jpg",
    urls: ["https://sipfoundation.org/images/morning-mist.jpg"],
    kind: "jpg",
  },

  // 7. PDF catalogues (5)
  ...PDFS.map((file) => ({
    dest: `pdfs/${file}`,
    urls: [`https://isotopeimaging.com/catalogues/${file}`],
    kind: /** @type {'pdf'} */ ("pdf"),
  })),
];

function verifyMagic(buf, kind) {
  if (!buf || buf.length === 0) return { ok: false, reason: "empty buffer" };
  switch (kind) {
    case "png": {
      const ok =
        buf.length >= 8 &&
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a;
      return ok ? { ok: true, sig: "PNG" } : { ok: false, reason: `bad PNG header: ${buf.subarray(0, 8).toString("hex")}` };
    }
    case "jpg": {
      const ok = buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
      return ok ? { ok: true, sig: "JPEG" } : { ok: false, reason: `bad JPEG header: ${buf.subarray(0, 8).toString("hex")}` };
    }
    case "webp": {
      const riff = buf.subarray(0, 4).toString("ascii");
      const webp = buf.subarray(8, 12).toString("ascii");
      const ok = buf.length >= 12 && riff === "RIFF" && webp === "WEBP";
      return ok ? { ok: true, sig: "WEBP" } : { ok: false, reason: `bad WEBP header: ${riff}/${webp}` };
    }
    case "pdf": {
      const head = buf.subarray(0, 5).toString("ascii");
      const ok = head === "%PDF-";
      return ok ? { ok: true, sig: "PDF" } : { ok: false, reason: `bad PDF header: ${head}` };
    }
    case "svg": {
      const text = buf.subarray(0, 1024).toString("utf8").trim();
      const ok = text.includes("<svg") || text.startsWith("<?xml");
      return ok ? { ok: true, sig: "SVG" } : { ok: false, reason: `bad SVG content start: ${text.slice(0, 40)}` };
    }
    default:
      return { ok: false, reason: `unknown kind ${kind}` };
  }
}

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": USER_AGENT, Accept: "*/*" },
      redirect: "follow",
    });
    if (!res.ok) {
      return { ok: false, status: res.status, contentType: res.headers.get("content-type") || "", url };
    }
    const contentType = res.headers.get("content-type") || "";
    const arrayBuf = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);
    return { ok: true, status: res.status, contentType, buffer, url };
  } catch (err) {
    return { ok: false, status: "ERR", contentType: "", url, error: err?.message || String(err) };
  } finally {
    clearTimeout(timer);
  }
}

async function downloadAsset(item) {
  const attempts = [];
  for (const url of item.urls) {
    const res = await fetchWithTimeout(url);
    if (!res.ok) {
      attempts.push({ url, status: res.status, reason: res.error || `HTTP ${res.status}` });
      continue;
    }
    const magic = verifyMagic(res.buffer, item.kind);
    if (!magic.ok) {
      attempts.push({ url, status: res.status, reason: magic.reason, contentType: res.contentType });
      continue;
    }
    const destPath = path.join(OUT_ROOT, item.dest);
    await fs.mkdir(path.dirname(destPath), { recursive: true });
    await fs.writeFile(destPath, res.buffer);
    return {
      ok: true,
      dest: item.dest,
      url,
      status: res.status,
      bytes: res.buffer.length,
      contentType: res.contentType,
      sig: magic.sig,
    };
  }
  return {
    ok: false,
    dest: item.dest,
    kind: item.kind,
    attempts,
  };
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let nextIdx = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (true) {
      const idx = nextIdx++;
      if (idx >= items.length) break;
      results[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return results;
}

async function main() {
  console.log(`Fetching ${ASSETS.length} assets into: ${OUT_ROOT}\n`);
  const results = await runPool(ASSETS, CONCURRENCY, downloadAsset);

  const okList = results.filter((r) => r.ok);
  const failList = results.filter((r) => !r.ok);
  const totalBytes = okList.reduce((sum, r) => sum + r.bytes, 0);

  for (const r of okList) {
    console.log(`[OK] ${r.dest} | ${r.bytes} B | ${r.sig} | ${r.contentType}`);
  }
  if (failList.length > 0) {
    console.log("\n--- FAILURES ---");
    for (const f of failList) {
      console.log(`[FAIL] ${f.dest} | ${JSON.stringify(f.attempts)}`);
    }
  }

  console.log(`\nSummary: ${okList.length}/${ASSETS.length} succeeded, ${failList.length} failed, ${totalBytes} total bytes.`);

  const manifestPath = path.resolve(__dirname, "..", "asset-manifest.json");
  await fs.writeFile(
    manifestPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        outRoot: OUT_ROOT,
        total: ASSETS.length,
        succeeded: okList.length,
        failed: failList.length,
        totalBytes,
        assets: results,
      },
      null,
      2
    )
  );
  console.log(`Manifest written: ${manifestPath}`);

  if (failList.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
