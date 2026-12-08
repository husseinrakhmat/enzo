"use client";
// Brauzerda fonni olib tashlash: ochiq ormbg modeli (Apache-2.0) + onnxruntime-web.
// Model bir marta yuklanadi (~44 MB) va brauzer keshida saqlanadi.
import type { InferenceSession } from "onnxruntime-web";

const ORT = "1.31.1"; // package.json bilan bir xil bo'lsin
const MODEL = "https://huggingface.co/onnx-community/ormbg-ONNX/resolve/034e2d884afbab897e10e78fc5bb566b29533fd6/onnx/model_quantized.onnx";
const SIZE = 1024;
const MAX_W = 1200;

export type Progress = { stage: "model"; pct: number } | { stage: "run" };

let session: Promise<{ ort: typeof import("onnxruntime-web"); s: InferenceSession }> | null = null;

async function loadModel(onProgress: (p: Progress) => void): Promise<ArrayBuffer> {
  const cache = "caches" in globalThis ? await caches.open("enzo-models") : null;
  const hit = await cache?.match(MODEL);
  if (hit) return hit.arrayBuffer();
  const res = await fetch(MODEL);
  if (!res.ok || !res.body) throw new Error("model");
  const total = Number(res.headers.get("content-length")) || 0;
  const reader = res.body.getReader();
  const parts: Uint8Array[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length;
    if (total) onProgress({ stage: "model", pct: Math.round((got / total) * 100) });
  }
  const buf = new Uint8Array(got);
  let o = 0;
  for (const p of parts) { buf.set(p, o); o += p.length; }
  await cache?.put(MODEL, new Response(buf, { headers: { "content-type": "application/octet-stream" } })).catch(() => {});
  return buf.buffer;
}

function getSession(onProgress: (p: Progress) => void) {
  session ??= (async () => {
    const ort = await import("onnxruntime-web/webgpu");
    ort.env.wasm.wasmPaths = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT}/dist/`;
    ort.env.wasm.numThreads = globalThis.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    const model = await loadModel(onProgress);
    const gpu = "gpu" in navigator;
    try {
      return { ort, s: await ort.InferenceSession.create(model, { executionProviders: gpu ? ["webgpu", "wasm"] : ["wasm"] }) };
    } catch (e) {
      if (!gpu) throw e;
      return { ort, s: await ort.InferenceSession.create(model, { executionProviders: ["wasm"] }) };
    }
  })().catch((e) => { session = null; throw e; });
  return session;
}

/** Rasmdan fonni olib tashlaydi: shaffof fonli, buyum bo'yicha kesilgan webp. */
export async function removeBg(src: Blob, onProgress: (p: Progress) => void): Promise<{ blob: Blob; w: number; h: number }> {
  const { ort, s } = await getSession(onProgress);
  onProgress({ stage: "run" });
  const bmp = await createImageBitmap(src);
  const k = Math.min(1, MAX_W / bmp.width), w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);

  // Kirish: 1024×1024, RGB, CHW, 0..1
  const inC = new OffscreenCanvas(SIZE, SIZE);
  const ictx = inC.getContext("2d")!;
  ictx.drawImage(bmp, 0, 0, SIZE, SIZE);
  const px = ictx.getImageData(0, 0, SIZE, SIZE).data;
  const N = SIZE * SIZE, data = new Float32Array(3 * N);
  for (let i = 0; i < N; i++) {
    data[i] = px[i * 4] / 255; data[N + i] = px[i * 4 + 1] / 255; data[2 * N + i] = px[i * 4 + 2] / 255;
  }
  const out = await s.run({ [s.inputNames[0]]: new ort.Tensor("float32", data, [1, 3, SIZE, SIZE]) });
  const m = out[s.outputNames[0]].data as Float32Array;

  // Niqob 0..1 bo'lishi kerak; bo'lmasa min-max
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < N; i++) { if (m[i] < lo) lo = m[i]; if (m[i] > hi) hi = m[i]; }
  const norm = lo < -0.01 || hi > 1.01 ? (v: number) => (v - lo) / (hi - lo || 1) : (v: number) => Math.min(1, Math.max(0, v));
  const maskC = new OffscreenCanvas(SIZE, SIZE);
  const mctx = maskC.getContext("2d")!;
  const md = mctx.createImageData(SIZE, SIZE);
  for (let i = 0; i < N; i++) md.data[i * 4 + 3] = Math.round(norm(m[i]) * 255);
  mctx.putImageData(md, 0, 0);

  // Asl rasm × niqob
  const c = new OffscreenCanvas(w, h);
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(maskC, 0, 0, w, h);

  // Buyum chegarasi bo'yicha kesish (+3% joy)
  const a = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (a[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) throw new Error("empty");
  const pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.03);
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const crop = new OffscreenCanvas(cw, ch);
  crop.getContext("2d")!.drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch);
  return { blob: await crop.convertToBlob({ type: "image/webp", quality: 0.9 }), w: cw, h: ch };
}
