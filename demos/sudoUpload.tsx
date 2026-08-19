"use client";
// ─── Hardcoded demo (mirrors FileUploader.tsx + AssetGrid.tsx's real UI
// exactly, zero real backend) ──────────────────────────────────────────────
// No UploadThing, no Prisma, no auth — real drag/drop capture via
// react-dropzone, but "uploading" is a local setInterval fake progress timer
// and files only ever live in component state for this session. Image
// previews use real local object URLs so the demo still feels tactile.

import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileIcon, Loader2, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type DemoStatus = "PENDING" | "COMPLETE";

interface DemoFile {
  id: string;
  name: string;
  mimeType: string;
  previewUrl?: string;
  status: DemoStatus;
  progress: number;
}

const FAKE_LOADING_MS = 500;
const FAKE_UPLOAD_TICK_MS = 120;
const FAKE_UPLOAD_STEP = 14;

function getExtensionLabel(file: DemoFile): string {
  const dotIndex = file.name.lastIndexOf(".");
  if (dotIndex > 0 && dotIndex < file.name.length - 1) {
    return file.name.slice(dotIndex + 1).toUpperCase();
  }
  return file.mimeType.split("/")[1]?.toUpperCase() ?? "FILE";
}

// Seed the grid with a couple of already-"uploaded" demo assets so the
// preview never opens empty — matches how sudoTasks/sudoSubscribe seed
// starting state rather than showing a cold empty state first.
function makeSeedFiles(): DemoFile[] {
  return [
    {
      id: "seed-1",
      name: "product-shot.jpg",
      mimeType: "image/jpeg",
      previewUrl:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=60",
      status: "COMPLETE",
      progress: 100,
    },
    {
      id: "seed-2",
      name: "brand-guide.pdf",
      mimeType: "application/pdf",
      status: "COMPLETE",
      progress: 100,
    },
  ];
}

function SudoFileUploader({
  onFilesAdded,
}: {
  onFilesAdded: (files: File[]) => void;
}) {
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;
      onFilesAdded(acceptedFiles);
    },
    [onFilesAdded],
  );

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => setIsDragActive(false),
    noClick: true,
    noKeyboard: true,
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-card/50 px-8 py-10 text-center transition-colors",
        isDragActive ? "border-primary bg-primary/5" : "border-border",
      )}
    >
      <input {...getInputProps()} />
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
        <UploadCloud className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium">
          {isDragActive ? "Drop files here" : "Drag & drop files here"}
        </p>
        <p className="text-xs text-muted-foreground">
          images up to 8MB, PDFs up to 16MB, other files up to 16MB
        </p>
      </div>
      <Button type="button" variant="secondary" size="sm" onClick={open}>
        Browse files
      </Button>
      <p className="text-[11px] text-muted-foreground/70">
        Demo only — files are never uploaded anywhere.
      </p>
    </div>
  );
}

function SudoAssetGrid({
  files,
  onRemove,
}: {
  files: DemoFile[];
  onRemove: (id: string) => void;
}) {
  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed py-12 text-center">
        <FileIcon className="h-6 w-6 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">No files uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4">
      {files.map((file) => (
        <div
          key={file.id}
          className={cn(
            "group relative h-36 w-36 shrink-0 overflow-hidden rounded-xl border bg-muted transition-shadow",
            file.status === "COMPLETE" &&
              "hover:shadow-md hover:shadow-black/20",
          )}
        >
          {file.status === "PENDING" ? (
            <div className="relative flex h-full w-full items-center justify-center">
              {file.previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={file.previewUrl}
                  alt={file.name}
                  className="h-full w-full object-cover opacity-40"
                />
              ) : (
                <FileIcon className="h-6 w-6 text-muted-foreground" />
              )}
              <Loader2 className="absolute h-5 w-5 animate-spin text-foreground drop-shadow" />
              <div className="absolute inset-x-0 bottom-0 h-1 bg-black/30">
                <div
                  className="h-full bg-primary transition-all duration-150"
                  style={{ width: `${file.progress}%` }}
                />
              </div>
            </div>
          ) : file.mimeType.startsWith("image/") && file.previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={file.previewUrl}
              alt={file.name}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                <FileIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <span className="line-clamp-2 break-all text-xs text-foreground/80">
                {file.name}
              </span>
              <span className="rounded bg-background px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground">
                {getExtensionLabel(file)}
              </span>
            </div>
          )}

          {file.status === "COMPLETE" && (
            <>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <Button
                size="icon"
                variant="destructive"
                className="absolute right-1.5 top-1.5 h-7 w-7 opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                onClick={() => onRemove(file.id)}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default function SudoUpload() {
  const [isFetching, setIsFetching] = useState(true);
  const [files, setFiles] = useState<DemoFile[]>([]);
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

        <SudoFileUploader onFilesAdded={handleFilesAdded} />

        {isFetching ? (
          <div className="flex flex-wrap gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-36 w-36 shrink-0 rounded-xl" />
            ))}
          </div>
        ) : (
          <SudoAssetGrid files={files} onRemove={handleRemove} />
        )}
      </div>
    </main>
  );
}
