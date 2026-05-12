"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  SiTypescript,
  SiJavascript,
  SiPrisma,
  // SiCss3,
  SiMarkdown,
  SiDotenv,
  SiJson,
  SiReact,
} from "react-icons/si";
import { VscFile } from "react-icons/vsc";
import { cn } from "@/lib/utils";
import { FeatureFile } from "@/lib/types";

interface FileSelectorProps {
  files: FeatureFile[];
  selectedFile: string;
  onSelectFile: (path: string) => void;
}

interface FileNode {
  name: string;
  path?: string;
  children?: FileNode[];
  isDirectory: boolean;
}

function getDisplayName(name: string): string {
  return name.replace(/\.txt$/, "");
}

function getFileIcon(filename: string) {
  const clean = getDisplayName(filename).toLowerCase();
  const ext = clean.split(".").pop();

  if (ext === "tsx")
    return <SiReact className="h-3.5 w-3.5 shrink-0 text-cyan-400" />;
  if (ext === "ts")
    return <SiTypescript className="h-3.5 w-3.5 shrink-0 text-blue-400" />;
  if (ext === "js")
    return <SiJavascript className="h-3.5 w-3.5 shrink-0 text-yellow-400" />;
  if (ext === "prisma")
    return <SiPrisma className="h-3.5 w-3.5 shrink-0 text-emerald-400" />;
  // if (ext === "css")
  //   return <SiCss3 className="h-3.5 w-3.5 shrink-0 text-blue-300" />;
  if (ext === "md")
    return <SiMarkdown className="h-3.5 w-3.5 shrink-0 text-gray-400" />;
  if (ext === "json")
    return <SiJson className="h-3.5 w-3.5 shrink-0 text-yellow-300" />;
  if (clean.startsWith(".env") || clean === "env")
    return <SiDotenv className="h-3.5 w-3.5 shrink-0 text-orange-400" />;

  return <VscFile className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />;
}

function buildFileTree(files: FeatureFile[]): FileNode[] {
  const root: FileNode[] = [];
  for (const file of files) {
    const parts = file.path.split("/");
    let current = root;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLast = i === parts.length - 1;
      let node = current.find((n) => n.name === part);
      if (!node) {
        node = {
          name: part,
          isDirectory: !isLast,
          ...(isLast ? { path: file.path } : { children: [] }),
        };
        current.push(node);
      }
      if (!isLast && node.children) {
        current = node.children;
      }
    }
  }
  return root;
}

function FileTreeNode({
  node,
  depth,
  selectedFile,
  onSelectFile,
}: {
  node: FileNode;
  depth: number;
  selectedFile: string;
  onSelectFile: (path: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const isSelected = selectedFile === node.path;

  if (node.isDirectory) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted"
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {isOpen ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          )}
          <span className="text-sm text-muted-foreground font-medium tracking-wide">
            {node.name}
          </span>
        </button>
        {isOpen && node.children && (
          <div>
            {node.children.map((child) => (
              <FileTreeNode
                key={child.name}
                node={child}
                depth={depth + 1}
                selectedFile={selectedFile}
                onSelectFile={onSelectFile}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={() => node.path && onSelectFile(node.path)}
      className={cn(
        "group relative flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-all  hover:text-foreground",
        isSelected
          ? "bg-primary/40 text-foreground"
          : "hover:bg-muted text-muted-foreground",
      )}
      style={{ paddingLeft: `${depth * 12 + 24}px` }}
    >
      {/* Active left border */}
      {isSelected && (
        <span className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-brand" />
      )}

      {getFileIcon(node.name)}

      <span
        className={cn(
          "truncate text-sm font-mono",
          isSelected ? "font-medium" : "font-normal",
        )}
      >
        {getDisplayName(node.name)}
      </span>
    </button>
  );
}

export function FileSelector({
  files,
  selectedFile,
  onSelectFile,
}: FileSelectorProps) {
  const tree = buildFileTree(
    files.filter((f) => !f.path.startsWith("public/")),
  );
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="border-b border-border/50 bg-muted/30 px-4 py-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Files
        </h4>
      </div>
      <div className="p-2">
        {tree.map((node) => (
          <FileTreeNode
            key={node.name}
            node={node}
            depth={0}
            selectedFile={selectedFile}
            onSelectFile={onSelectFile}
          />
        ))}
      </div>
    </div>
  );
}
