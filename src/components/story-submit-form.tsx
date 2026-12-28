"use client";

import { useRef, useState } from "react";
import { useFieldError } from "@/lib/use-field-error";
import { upload } from "@vercel/blob/client";
import { ImagePlus, Loader2, CheckCircle2, X, Video, FilmIcon } from "lucide-react";

const MAX_DIMENSION = 1600; // px, longest side
const JPEG_QUALITY = 0.82;

const MAX_VIDEO_BYTES = 120 * 1024 * 1024; // 120 MB — keep in sync with the upload API route
const MAX_VIDEO_SECONDS = 3 * 60; // 3 minutes — plenty for a testimony clip
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"];

/** Reads a video file's duration in the browser without uploading anything. */
function getVideoDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const videoEl = document.createElement("video");
    videoEl.preload = "metadata";
    videoEl.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve(videoEl.duration);
    };
    videoEl.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read video."));
    };
    videoEl.src = url;
  });
}

/**
 * Downscale + re-encode an image in the browser so a heavy multi-MB phone photo
 * becomes a lightweight, web-sized JPEG before it ever leaves the device.
 * Falls back to the original file if anything goes wrong.
 */
async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  try {
    const bitmap = await createImageBitmap(file);
    let { width, height } = bitmap;
    if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
      const scale = MAX_DIMENSION / Math.max(width, height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();

    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY)
    );
    if (!blob || blob.size >= file.size) return file; // keep original if no gain
    const newName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], newName, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

function formatBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
  return `${(b / (1024 * 1024)).toFixed(1)} MB`;
}

type Status = "idle" | "compressing" | "submitting" | "success" | "error";
type VideoStatus = "idle" | "checking" | "uploading" | "done" | "error";

export function StorySubmitForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const { fieldProps, showFieldError, clearFieldError } = useFieldError("story-error");
  const [anonymous, setAnonymous] = useState(false);
  const [allowComments, setAllowComments] = useState(true);
  const [photo, setPhoto] = useState<{ file: File; previewUrl: string; originalSize: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [videoStatus, setVideoStatus] = useState<VideoStatus>("idle");
  const [videoError, setVideoError] = useState<string | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);
  const [videoBlobUrl, setVideoBlobUrl] = useState<string | null>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  async function handleVideoFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoError(null);
    setVideoBlobUrl(null);

    if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
      setVideoError("Please choose an MP4, MOV, or WebM video.");
      setVideoStatus("error");
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      setVideoError(`That video is too large (${formatBytes(file.size)}). Please keep it under ${formatBytes(MAX_VIDEO_BYTES)}.`);
      setVideoStatus("error");
      return;
    }

    setVideoStatus("checking");
    try {
      const duration = await getVideoDuration(file);
      if (duration > MAX_VIDEO_SECONDS) {
        setVideoError(`That video is too long (${Math.round(duration / 60)} min). Please keep it under ${MAX_VIDEO_SECONDS / 60} minutes.`);
        setVideoStatus("error");
        return;
      }
    } catch {
      // If duration can't be read, still allow the upload — the size cap already protects us.
    }

    setVideoStatus("uploading");
    setVideoProgress(0);
    setVideoFileName(file.name);
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, "-");
      const pathname = `testimony-videos/${crypto.randomUUID()}-${safeName}`;
      const blob = await upload(pathname, file, {
        access: "public",
        handleUploadUrl: "/api/videos/upload",
        onUploadProgress: ({ percentage }) => setVideoProgress(percentage),
      });
      setVideoBlobUrl(blob.url);
      setVideoStatus("done");
    } catch {
      setVideoError("Video upload failed. Please check your connection and try again.");
      setVideoStatus("error");
    }
  }

  function clearVideo() {
    setVideoBlobUrl(null);
    setVideoFileName(null);
    setVideoStatus("idle");
    setVideoError(null);
    setVideoProgress(0);
    if (videoInputRef.current) videoInputRef.current.value = "";
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setStatus("compressing");
    const originalSize = file.size;
    const compressed = await compressImage(file);
    setPhoto({ file: compressed, previewUrl: URL.createObjectURL(compressed), originalSize });
    setStatus("idle");
  }

  function clearPhoto() {
    if (photo) URL.revokeObjectURL(photo.previewUrl);
    setPhoto(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    clearFieldError();
    setStatus("submitting");

    if (videoStatus === "uploading" || videoStatus === "checking") {
      setError("Please wait for your video to finish uploading before submitting.");
      setStatus("error");
      return;
    }

    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    data.set("anonymous", anonymous ? "true" : "false");
    data.set("allowComments", allowComments ? "true" : "false");
    if (photo) data.set("photo", photo.file);
    else data.delete("photo");
    // An uploaded video file takes priority over a pasted link.
    if (videoBlobUrl) data.set("videoUrl", videoBlobUrl);

    try {
      const res = await fetch("/api/stories/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        showFieldError(formEl, json.field);
        setStatus("error");
        return;
      }
      setStatus("success");
      formEl.reset();
      clearPhoto();
      clearVideo();
      setAnonymous(false);
      setAllowComments(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl border border-blush bg-blush-tint p-10 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-rose" size={48} />
        <h2 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
          Thank you for sharing!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-foreground/75 leading-relaxed">
          Your story has been received and will be reviewed before publishing. You will hear back within a few days.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-rose px-6 py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white"
        >
          Submit another story
        </button>
      </div>
    );
  }

  const busy =
    status === "submitting" ||
    status === "compressing" ||
    videoStatus === "uploading" ||
    videoStatus === "checking";

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Honeypot (hidden from people, catches bots) */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-plum">
              Your Name <span className="text-foreground/75">(optional)</span>
            </label>
            <input
              id="name"
              name="name" {...fieldProps("name")}
              autoComplete="name"
              type="text"
              disabled={anonymous}
              placeholder={anonymous ? "Posting anonymously" : "Jane"}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20 disabled:opacity-50"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-plum">
              Email <span className="text-foreground/75">(private, never published)</span>
            </label>
            <input
              id="email"
              name="email" {...fieldProps("email")}
              autoComplete="email"
              type="email"
              placeholder="jane@example.com"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-foreground/70">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="h-4 w-4 rounded border-border accent-rose"
          />
          Post my story anonymously
        </label>

        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-plum">
            Story Title
          </label>
          <input
            id="title"
            name="title" {...fieldProps("title")}
            type="text"
            placeholder="e.g. How God restored my marriage"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>

        <div>
          <label htmlFor="story" className="mb-1.5 block text-sm font-medium text-plum">
            Your Story <span aria-hidden="true" className="text-rose-deep">*</span>
          </label>
          <textarea
            id="story"
            name="story" {...fieldProps("story", "story-help")}
            rows={10}
            required
            placeholder="Share what God has done in your life. Be as honest and detailed as you feel comfortable with..."
            className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
          <p id="story-help" className="mt-1.5 text-xs text-foreground/75">
            Write from the heart — no perfect grammar required.
          </p>
        </div>

        {/* Video upload — a real file, straight from a phone (no YouTube account needed) */}
        <div>
          <span className="mb-1.5 block text-sm font-medium text-plum">
            Video Testimony <span className="text-foreground/75">(optional)</span>
          </span>

          {videoStatus === "idle" || videoStatus === "error" ? (
            <label
              htmlFor="videoFile"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-6 text-sm text-foreground/75 transition-colors hover:border-rose/40 hover:text-rose-deep has-[+input:focus-visible]:outline-2 has-[+input:focus-visible]:outline-offset-2 has-[+input:focus-visible]:outline-rose-deep"
            >
              <Video size={18} /> Upload a video from your phone or computer
            </label>
          ) : (
            <div className="flex items-center gap-4 rounded-xl border border-border bg-background p-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blush-soft text-rose">
                <FilmIcon size={20} />
              </span>
              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-medium text-plum">{videoFileName}</p>
                {videoStatus === "checking" && <p className="text-xs text-foreground/75">Checking video…</p>}
                {videoStatus === "uploading" && (
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-rose transition-all"
                      style={{ width: `${Math.max(4, videoProgress)}%` }}
                    />
                  </div>
                )}
                {videoStatus === "done" && (
                  <p className="flex items-center gap-1 text-xs text-foreground/75">
                    <CheckCircle2 size={13} className="text-rose" /> Ready to upload with your story
                  </p>
                )}
              </div>
              {videoStatus !== "uploading" && videoStatus !== "checking" && (
                <button
                  type="button"
                  onClick={clearVideo}
                  className="rounded-full p-1.5 text-foreground/75 hover:bg-blush-soft hover:text-rose"
                  aria-label="Remove video"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          )}
          <input
            ref={videoInputRef}
            id="videoFile"
            type="file"
            accept="video/mp4,video/quicktime,video/webm,video/x-m4v"
            onChange={handleVideoFile}
            aria-invalid={videoError ? true : undefined}
            aria-describedby={videoError ? "video-error" : undefined}
            className="sr-only"
          />
          {videoError && <p id="video-error" role="alert" className="mt-1.5 text-xs text-rose-deep">{videoError}</p>}
          <p className="mt-1.5 text-xs text-foreground/75">
            Up to {Math.round(MAX_VIDEO_BYTES / (1024 * 1024))} MB and {MAX_VIDEO_SECONDS / 60} minutes. All videos are
            reviewed before publishing.
          </p>

          {!videoBlobUrl && (
            <div className="mt-3">
              <label htmlFor="videoUrl" className="mb-1.5 block text-xs font-medium text-foreground/75">
                Or paste a YouTube / Vimeo link instead
              </label>
              <input
                id="videoUrl"
                name="videoUrl" {...fieldProps("videoUrl")}
                type="url"
                placeholder="https://youtube.com/..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
              />
            </div>
          )}
        </div>

        {/* Photo upload with auto-optimization */}
        <div>
          <span className="mb-1.5 block text-sm font-medium text-plum">
            Photo <span className="text-foreground/75">(optional)</span>
          </span>
          {photo ? (
            <div className="flex items-center gap-4 rounded-xl border border-border bg-background p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.previewUrl} alt="Preview" className="h-16 w-16 rounded-lg object-cover" />
              <div className="flex-1 text-sm">
                <p className="font-medium text-plum">Ready to upload</p>
                <p className="text-xs text-foreground/75">
                  Optimized {formatBytes(photo.originalSize)} → {formatBytes(photo.file.size)}
                </p>
              </div>
              <button
                type="button"
                onClick={clearPhoto}
                className="rounded-full p-1.5 text-foreground/75 hover:bg-blush-soft hover:text-rose"
                aria-label="Remove photo"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <label
              htmlFor="photo"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-6 text-sm text-foreground/75 transition-colors hover:border-rose/40 hover:text-rose-deep has-[+input:focus-visible]:outline-2 has-[+input:focus-visible]:outline-offset-2 has-[+input:focus-visible]:outline-rose-deep"
            >
              {status === "compressing" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Optimizing image...
                </>
              ) : (
                <>
                  <ImagePlus size={18} /> Add a photo
                </>
              )}
            </label>
          )}
          <input
            ref={fileInputRef}
            id="photo"
            name="photo" {...fieldProps("photo")}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="sr-only"
          />
        </div>

        <label className="flex items-center gap-2.5 text-sm text-foreground/70">
          <input
            type="checkbox"
            checked={allowComments}
            onChange={(e) => setAllowComments(e.target.checked)}
            className="h-4 w-4 rounded border-border accent-rose"
          />
          Allow readers to leave encouraging comments on my story
        </label>

        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent" {...fieldProps("consent")}
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-border accent-rose"
          />
          <label htmlFor="consent" className="text-sm leading-relaxed text-foreground/70">
            I give Ladies 4 Jesus permission to publish my story on the website. I understand it will be
            reviewed before publishing and I can request removal at any time.
          </label>
        </div>

        {error && (
          <p id="story-error" role="alert" className="rounded-xl border border-rose/30 bg-rose/5 px-4 py-3 text-sm text-rose-deep">{error}</p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-deep py-4 text-base font-semibold text-white shadow-sm transition-all hover:bg-rose-darker hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Submitting...
            </>
          ) : (
            "Submit My Story"
          )}
        </button>
      </form>
    </div>
  );
}
