"use client";
// ─── Hardcoded demo (mirrors FileUploader.tsx + FileRow.tsx's real UI
// exactly, zero real backend) ──────────────────────────────────────────────
// No UploadThing, no Prisma, no auth — real drag/drop capture via
// react-dropzone, but "uploading" is a local setInterval fake progress timer
// and files only ever live in component state for this session. Image
// previews use real local object URLs so the demo still feels tactile.

import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { ExternalLink, FileIcon, Loader2, UploadCloud, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type DemoStatus = "PENDING" | "COMPLETE";

interface DemoFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  previewUrl?: string;
  status: DemoStatus;
  progress: number;
}

const FAKE_LOADING_MS = 500;
const FAKE_UPLOAD_TICK_MS = 120;
const FAKE_UPLOAD_STEP = 14;

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / 1024 ** exponent;
  return `${exponent === 0 ? value : value.toFixed(1)} ${units[exponent]}`;
}

function getExtensionLabel(file: Pick<DemoFile, "name" | "mimeType">): string {
  const dotIndex = file.name.lastIndexOf(".");
  if (dotIndex > 0 && dotIndex < file.name.length - 1) {
    return file.name.slice(dotIndex + 1).toUpperCase();
  }
  return file.mimeType.split("/")[1]?.toUpperCase() ?? "FILE";
}

// Seed the list with a couple of already-"uploaded" demo assets so the
// preview never opens empty — matches how sudoTasks/sudoSubscribe seed
// starting state rather than showing a cold empty state first.
function makeSeedFiles(): DemoFile[] {
  return [
    {
      id: "seed-1",
      name: "product-shot.jpg",
      mimeType: "image/jpeg",
      size: 842_000,
      previewUrl:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=60",
      status: "COMPLETE",
      progress: 100,
    },
    {
      id: "seed-2",
      name: "brand-guide.pdf",
      mimeType: "application/pdf",
      size: 2_150_000,
      status: "COMPLETE",
      progress: 100,
    },
  ];
}

function SudoFileUploader({
  onFilesAdded,
  disabled,
}: {
  onFilesAdded: (files: File[]) => void;
  disabled: boolean;
}) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;
      onFilesAdded(acceptedFiles);
    },
    [onFilesAdded],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    disabled,
    noClick: true,
    noKeyboard: true,
  });

  return (
    <div
      {...getRootProps()}
      onClick={open}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-8 py-10 text-center transition-colors",
        isDragActive
          ? "border-primary bg-primary/5"
          : "border-border hover:border-muted-foreground/40 hover:bg-muted/30",
        disabled && "pointer-events-none opacity-60",
      )}
    >
      <input {...getInputProps()} />
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full bg-muted transition-colors",
          isDragActive && "bg-primary/10",
        )}
      >
        <UploadCloud
          className={cn(
            "h-5 w-5 text-muted-foreground",
            isDragActive && "text-primary",
          )}
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm text-foreground">
          {isDragActive ? (
            "Drop to upload"
          ) : (
            <>
              Drop files here or{" "}
              <span className="font-medium text-primary">browse files</span>
            </>
          )}
        </span>
        <span className="text-xs text-muted-foreground">
          images up to 8MB, PDFs up to 16MB, other files up to 16MB
        </span>
      </div>
      <p className="text-[11px] text-muted-foreground/70">
        Demo only — files are never uploaded anywhere.
      </p>
    </div>
  );
}

function SudoFileRow({
  file,
  onSelect,
  onRemove,
}: {
  file: DemoFile;
  onSelect: (file: DemoFile) => void;
  onRemove: (id: string) => void;
}) {
  const imageSrc =
    file.status === "PENDING" ? file.previewUrl : file.previewUrl;
  const isImage = file.mimeType.startsWith("image/") && imageSrc;

  return (
    <div className="group/row flex items-center gap-3 py-3">
      <div
        onClick={() => file.status === "COMPLETE" && onSelect(file)}
        className={cn(
          "flex min-w-0 flex-1 items-center gap-3",
          file.status === "COMPLETE" && "cursor-pointer",
        )}
      >
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md border bg-muted">
          {isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc}
              alt={file.name}
              className={cn(
                "h-full w-full object-cover",
                file.status === "PENDING" && "opacity-50",
              )}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              {file.status === "PENDING" ? (
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              ) : (
                <FileIcon className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-sm">{file.name}</span>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
              {file.status === "PENDING"
                ? `${Math.round(file.progress)}%`
                : formatBytes(file.size)}
            </span>
          </div>
          {file.status === "PENDING" ? (
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all duration-150"
                style={{ width: `${file.progress}%` }}
              />
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {getExtensionLabel(file)}
            </p>
          )}
        </div>
      </div>

      {file.status === "COMPLETE" && (
        <button
          type="button"
          aria-label={`Remove ${file.name}`}
          onClick={() => onRemove(file.id)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover/row:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export default function SudoUpload() {
  const [isFetching, setIsFetching] = useState(true);
  const [files, setFiles] = useState<DemoFile[]>([]);
  const [previewFile, setPreviewFile] = useState<DemoFile | null>(null);
  const intervalsRef = useRef<Map<string, ReturnType<typeof setInterval>>>(
    new Map(),
  );

  useEffect(() => {
    const t = setTimeout(() => {
      setFiles(makeSeedFiles());
      setIsFetching(false);
    }, FAKE_LOADING_MS);
    return () => clearTimeout(t);
  }, []);

  // Clean up any in-flight fake-upload intervals on unmount.
  useEffect(() => {
    const intervals = intervalsRef.current;
    return () => {
      intervals.forEach((interval) => clearInterval(interval));
      intervals.clear();
    };
  }, []);

  const handleFilesAdded = useCallback((incoming: File[]) => {
    for (const file of incoming) {
      const id = crypto.randomUUID();
      const previewUrl = file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : undefined;

      setFiles((prev) => [
        ...prev,
        {
          id,
          name: file.name,
          mimeType: file.type || "application/octet-stream",
          size: file.size,
          previewUrl,
          status: "PENDING",
          progress: 0,
        },
      ]);

      const interval = setInterval(() => {
        setFiles((prev) =>
          prev.map((f) => {
            if (f.id !== id || f.status !== "PENDING") return f;
            const nextProgress = Math.min(f.progress + FAKE_UPLOAD_STEP, 100);
            return { ...f, progress: nextProgress };
          }),
        );
      }, FAKE_UPLOAD_TICK_MS);
      intervalsRef.current.set(id, interval);

      // Flip to COMPLETE once the fake progress reaches 100 — checked on a
      // slightly longer delay than the interval's own math so the last tick
      // is visible before the swap.
      const totalTicks = Math.ceil(100 / FAKE_UPLOAD_STEP);
      setTimeout(
        () => {
          clearInterval(interval);
          intervalsRef.current.delete(id);
          setFiles((prev) =>
            prev.map((f) =>
              f.id === id ? { ...f, status: "COMPLETE", progress: 100 } : f,
            ),
          );
        },
        totalTicks * FAKE_UPLOAD_TICK_MS + FAKE_UPLOAD_TICK_MS,
      );
    }
  }, []);

  const handleRemove = useCallback((id: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const isUploading = files.some((f) => f.status === "PENDING");

  return (
    <main className="min-h-full bg-background px-4 py-20">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="space-y-3 text-center">
          <span className="text-sm font-medium tracking-widest text-muted-foreground">
            feature101 — upload primitive
          </span>
          <h1 className="text-3xl font-bold tracking-tight">Upload</h1>
          <p className="text-muted-foreground">
            This preview is simulated — dropped files never leave your browser.
            Once installed, real uploads stream through UploadThing with
            per-user storage quotas enforced server-side.
          </p>
        </div>

        <div className="mx-auto w-full max-w-lg">
          <SudoFileUploader
            onFilesAdded={handleFilesAdded}
            disabled={isUploading}
          />

          {isFetching ? (
            <div className="mt-4 divide-y">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 py-3">
                  <Skeleton className="h-10 w-10 shrink-0 rounded-md" />
                  <Skeleton className="h-3.5 flex-1 rounded" />
                </div>
              ))}
            </div>
          ) : (
            files.length > 0 && (
              <div className="mt-4 divide-y">
                {files.map((file) => (
                  <SudoFileRow
                    key={file.id}
                    file={file}
                    onSelect={setPreviewFile}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
            )
          )}
        </div>
      </div>

      <Dialog
        open={previewFile !== null}
        onOpenChange={(open) => !open && setPreviewFile(null)}
      >
        <DialogContent className="max-w-2xl">
          {previewFile && (
            <>
              <DialogHeader>
                <DialogTitle className="truncate pr-6">
                  {previewFile.name}
                </DialogTitle>
              </DialogHeader>

              {previewFile.mimeType.startsWith("image/") &&
              previewFile.previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewFile.previewUrl}
                  alt={previewFile.name}
                  className="max-h-[70vh] w-full rounded-md object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 rounded-md border border-dashed p-10 text-center">
                  <FileIcon className="h-8 w-8 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    Preview isn&apos;t available for this file type.
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground/70">
                    <ExternalLink className="h-4 w-4" />
                    Demo file — nothing to open
                  </span>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
