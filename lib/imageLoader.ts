/**
 * Global next/image loader.
 *
 * Sanity photos are resized by Sanity's own image CDN (it does width, quality and
 * WebP/AVIF), so the Next.js server never has to download the large originals.
 * Routing them through /_next/image made the server fetch 1536px PNGs from
 * cdn.sanity.io and time out ("TimeoutError … 500"), leaving blank dish photos.
 *
 * Local /public images are already compressed and are served as-is.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }): string {
  if (src.includes("cdn.sanity.io")) {
    const params = new URLSearchParams({ w: String(width), q: String(quality ?? 75), auto: "format", fit: "max" });
    return `${src.split("?")[0]}?${params}`;
  }
  // Static file: the width param is ignored by the server but keeps srcset entries distinct
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
