"use client";
import { ChevronDown, File, Folder } from "lucide-react";
import { useState } from "react";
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
  const [isOpen, setIsOpen] = useState(true);

  if (node.isDirectory) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted"
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-muted-foreground transition-transform",
              !isOpen && "-rotate-90",
            )}
          />
          <Folder className="h-3.5 w-3.5 text-emerald/70" />
          <span className="text-muted-foreground">{node.name}</span>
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
        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
        selectedFile === node.path && "bg-emerald/10 font-medium text-emerald",
      )}
      style={{ paddingLeft: `${depth * 12 + 28}px` }}
    >
      <File className={cn(
        "h-3.5 w-3.5",
        selectedFile === node.path ? "text-emerald" : "text-muted-foreground"
      )} />
      <span className="truncate">{getDisplayName(node.name)}</span>
    </button>
  );
}

export function FileSelector({
  files,
  selectedFile,
  onSelectFile,
}: FileSelectorProps) {
  const tree = buildFileTree(files);
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="border-b border-border/50 bg-muted/30 px-4 py-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Files</h4>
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
