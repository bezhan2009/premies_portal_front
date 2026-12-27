const minBytes = 256 * 1024;
const maxBytes = 20 * 1024 * 1024;
const maxPixels = 25_000_000;
const maxJpegSide = 2048;

function jpegDimensions(bytes) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  const view = new DataView(bytes.buffer);
  for (let offset = 2; offset + 3 < bytes.length;) {
    if (bytes[offset++] !== 0xff) return null;
    while (bytes[offset] === 0xff) offset++;
    const marker = bytes[offset++];
    if (marker === 0xda || marker === 0xd9 || offset + 2 > bytes.length) return null;
    const size = view.getUint16(offset);
    if (size < 2 || offset + size > bytes.length) return null;
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      if (size < 8) return null;
      return [view.getUint16(offset + 5), view.getUint16(offset + 3)];
    }
    offset += size;
  }
  return null;
}

async function encodeJpeg(file) {
  const header = new Uint8Array(await file.slice(0, minBytes).arrayBuffer());
  const dimensions = jpegDimensions(header);
  if (!dimensions || dimensions[0] * dimensions[1] > maxPixels) return null;
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    const scale = Math.min(1, maxJpegSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
  } finally {
    bitmap.close();
  }
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

async function recompressPng(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  if (view.getUint32(0) !== 0x89504e47 || view.getUint32(4) !== 0x0d0a1a0a) return null;
  const imageData = [];
  let start = 0;
  let end = 0;
  let ended = false;
  for (let offset = 8; offset + 12 <= bytes.length;) {
    const size = view.getUint32(offset);
    const chunk = view.getUint32(offset + 4);
    const next = offset + size + 12;
    if (next > bytes.length || chunk === 0x6163544c || chunk === 0x66644154) return null; // acTL, fdAT
    if (chunk === 0x49444154) { // IDAT
      if (end && offset !== end) return null;
      const contents = bytes.subarray(offset + 4, next - 4);
      if (crc32(contents) !== view.getUint32(next - 4)) return null;
      if (!start) start = offset;
      end = next;
      imageData.push(contents.subarray(4));
    }
    if (chunk === 0x49454e44) { // IEND
      ended = size === 0 && next === bytes.length;
      break;
    }
    offset = next;
  }
  if (!start || !ended) return null;

  let inflated = 0;
  const bounded = new TransformStream({
    transform(chunk, controller) {
      inflated += chunk.byteLength;
      if (inflated > 16 * 1024 * 1024) throw new Error("PNG exceeds compression budget");
      controller.enqueue(chunk);
    },
  });
  const stream = new Blob(imageData).stream()
    .pipeThrough(new DecompressionStream("deflate"))
    .pipeThrough(bounded)
    .pipeThrough(new CompressionStream("deflate"));
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
  if (compressed.length + 12 >= end - start) return null;
  const idat = new Uint8Array(compressed.length + 12);
  const idatView = new DataView(idat.buffer);
  idatView.setUint32(0, compressed.length);
  idatView.setUint32(4, 0x49444154);
  idat.set(compressed, 8);
  idatView.setUint32(idat.length - 4, crc32(idat.subarray(4, idat.length - 4)));
  return new Blob([bytes.subarray(0, start), idat, bytes.subarray(end)], { type: file.type });
}

// General photos may be resized. Scans and documents permit only an exact
// PNG image-stream rewrite. When optimization is unavailable, keep the input.
export async function compressPhoto(file, { preserveDetail = false } = {}) {
  if (file.size < minBytes || file.size > maxBytes) return file;
  try {
    let result;
    if (file.type === "image/png") {
      result = await recompressPng(file);
    } else if (file.type === "image/jpeg" && !preserveDetail) {
      result = await encodeJpeg(file);
    }
    if (result?.type === file.type && result.size > 0 && result.size < file.size) {
      return new File([result], file.name, { type: file.type, lastModified: file.lastModified });
    }
  } catch {
    // Older browsers and files that cannot be safely processed upload as-is.
  }
  return file;
}
