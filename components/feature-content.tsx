"use client";

import { useState } from "react";
import { Files } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { FileSelector } from "@/components/file-selector";
import { Feature } from "@/lib/types";
import { ProGate } from "./pro-gate";

interface FeatureContentProps {
  feature: Feature;
  premium?: boolean;
}

export function FeatureContent({ feature, premium }: FeatureContentProps) {
  const [selectedFile, setSelectedFile] = useState(
    feature.files[0]?.path || "",
  );

  const selectedFileContent = feature.files.find(
    (f) => f.path === selectedFile,
  );

  return (
    <div className="w-full">
      {/* Section header — replaces the old Code/README tab bar */}
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Files className="h-4 w-4" />
          Files
          <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-normal text-muted-foreground/70">
            {feature.files.length}
          </span>
        </span>
        {/* Optional: copy-all / download action can slot in here later */}
      </div>

      {premium ? (
        <ProGate />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div className="hidden lg:block">
            <FileSelector
              files={feature.files}
              selectedFile={selectedFile}
              onSelectFile={setSelectedFile}
            />
          </div>
          <div className="lg:hidden">
            <select
              value={selectedFile}
              onChange={(e) => setSelectedFile(e.target.value)}
              aria-label="Select a file"
              className="mb-4 w-full rounded-xl border bg-card px-4 py-2.5 text-sm transition-colors focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/30"
            >
              {feature.files.map((file) => (
                <option key={file.path} value={file.path}>
                  {getDisplayName(file.path)}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            {selectedFileContent && (
              <CodeBlock
                code={selectedFileContent.content}
                filename={getDisplayName(selectedFileContent.path)}
                language={getLanguageFromPath(selectedFileContent.path)}
                collapsible
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function getDisplayName(path: string): string {
  return path.replace(/\.txt$/, "");
}

function getLanguageFromPath(path: string): string {
  const withoutTxt = path.replace(/\.txt$/, "");
  const ext = withoutTxt.split(".").pop()?.toLowerCase();
  const languageMap: Record<string, string> = {
    ts: "typescript",
    tsx: "tsx",
    js: "javascript",
    jsx: "jsx",
    json: "json",
    md: "markdown",
    css: "css",
  };
  return languageMap[ext || ""] || "typescript";
}
