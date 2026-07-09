/**
 * A directly-uploaded video file (from the story submit form, stored in Vercel
 * Blob) rather than a YouTube/Vimeo link. Shared between the story detail page
 * (native <video> playback) and the testimony-cleanup webhook (safe to delete).
 */
export function isUploadedVideoUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return /\.(mp4|mov|webm|m4v)$/i.test(u.pathname) || u.hostname.includes("blob.vercel-storage.com");
  } catch {
    return false;
  }
}
