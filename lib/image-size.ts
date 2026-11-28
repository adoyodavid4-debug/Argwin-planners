// lib/image-size.ts — read an image's pixel dimensions from its file header.
//
// Product gallery images have no stored dimensions, so the page couldn't
// reserve space for them and every image pushed the layout down as it loaded
// (mobile CLS > 1.0). We fetch only the first bytes of each file (a Range
// request, cached for a day) and parse the header — no full download, no
// image library. Supports WebP (VP8 / VP8L / VP8X), PNG and JPEG.

export interface ImageSize { width: number; height: number }

const HEAD_BYTES = 65_536

function webp(b: Uint8Array): ImageSize | null {
  if (b.length < 30) return null
  const str = (o: number, n: number) => String.fromCharCode.apply(null, Array.from(b.subarray(o, o + n)))
  if (str(0, 4) !== 'RIFF' || str(8, 4) !== 'WEBP') return null
  const chunk = str(12, 4)
  if (chunk === 'VP8 ') {
    // Lossy: 3-byte frame tag, 3-byte start code (9d 01 2a), then 14-bit w/h.
    const w = (b[26] | (b[27] << 8)) & 0x3fff
    const h = (b[28] | (b[29] << 8)) & 0x3fff
    return w && h ? { width: w, height: h } : null
  }
  if (chunk === 'VP8L') {
    const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24)
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
  }
  if (chunk === 'VP8X') {
    const w = 1 + (b[24] | (b[25] << 8) | (b[26] << 16))
    const h = 1 + (b[27] | (b[28] << 8) | (b[29] << 16))
    return { width: w, height: h }
  }
  return null
}

function png(b: Uint8Array): ImageSize | null {
  if (b.length < 24 || b[0] !== 0x89 || b[1] !== 0x50) return null
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength)
  return { width: dv.getUint32(16), height: dv.getUint32(20) }
}

function jpeg(b: Uint8Array): ImageSize | null {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null
  let i = 2
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue }
    const marker = b[i + 1]
    const len = (b[i + 2] << 8) | b[i + 3]
    // SOF0–SOF15 except DHT (C4), JPG (C8) and DAC (CC) carry the dimensions.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: (b[i + 5] << 8) | b[i + 6], width: (b[i + 7] << 8) | b[i + 8] }
    }
    i += 2 + len
  }
  return null
}

export function parseImageSize(bytes: Uint8Array): ImageSize | null {
  return webp(bytes) ?? png(bytes) ?? jpeg(bytes)
}

/** Dimensions of a remote image, or null if it can't be read quickly. */
export async function getImageSize(url: string): Promise<ImageSize | null> {
  try {
    const res = await fetch(url, {
      headers: { Range: `bytes=0-${HEAD_BYTES - 1}` },
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(2500),
    })
    if (!res.ok) return null
    return parseImageSize(new Uint8Array(await res.arrayBuffer()))
  } catch {
    return null
  }
}

export async function getImageSizes(urls: string[]): Promise<(ImageSize | null)[]> {
  return Promise.all(urls.map(getImageSize))
}
