/**
 * A directly-uploaded video file (from the story submit form, stored in Vercel
 * Blob) rather than a YouTube/Vimeo link. Shared between the story detail page
 * (native <video> playback) and the testimony-cleanup webhook (safe to delete).
 */
export function isUploadedVideoUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      u.hostname.endsWith(".public.blob.vercel-storage.com") &&
      u.pathname.startsWith("/testimony-videos/") &&
      /\.(mp4|mov|webm|m4v)(?:$|-)/i.test(u.pathname)
    );
  } catch {
    return false;
  }
}
