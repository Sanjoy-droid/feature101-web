"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTheme } from "next-themes"; // Add this import
import { CodeBlock } from "@/components/code-block";
import { FileSelector } from "@/components/file-selector";
import { Feature } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import type { SyntaxHighlighterProps } from "react-syntax-highlighter";

interface FeatureContentProps {
  feature: Feature;
}

export function FeatureContent({ feature }: FeatureContentProps) {
  const { theme, resolvedTheme } = useTheme(); // Add this
  const [selectedFile, setSelectedFile] = useState(
    feature.files[0]?.path || "",
  );

  const selectedFileContent = feature.files.find(
    (f) => f.path === selectedFile,
  );

  // Determine which theme to use
  const currentTheme = theme === "system" ? resolvedTheme : theme;
  const codeTheme = currentTheme === "dark" ? oneDark : oneLight;

  return (
    <Tabs defaultValue="code" className="w-full">
      <TabsList className="mb-4">
        <TabsTrigger value="code">Code</TabsTrigger>
        <TabsTrigger value="readme">README</TabsTrigger>
      </TabsList>

      <TabsContent value="code" className="mt-0">
        <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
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
              className="mb-4 w-full rounded-lg border bg-card px-4 py-2 text-sm"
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
              />
            )}
          </div>
        </div>
      </TabsContent>

      <TabsContent value="readme" className="mt-0">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              pre: ({ children }) => <>{children}</>,
              code: ({ className, children }) => {
                const match = /language-(\w+)/.exec(className || "");
                const language = match ? match[1] : "";
                const isInline = !className;

                if (isInline || !language) {
                  return (
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
                      {children}
                    </code>
                  );
                }
                // Code blocks with syntax highlighting
                return (
                  <SyntaxHighlighter
                    style={codeTheme as SyntaxHighlighterProps["style"]} // Use dynamic theme
                    language={language}
                    PreTag="div"
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                );
              },
              table: ({ children }) => (
                <div className="my-6 overflow-x-auto">
                  <table className="w-full border-collapse border border-border">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-muted/50">{children}</thead>
              ),
              tbody: ({ children }) => <tbody>{children}</tbody>,
              tr: ({ children }) => (
                <tr className="border-b border-border">{children}</tr>
              ),
              th: ({ children }) => (
                <th className="border border-border px-4 py-2 text-left font-semibold">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-border px-4 py-2">{children}</td>
              ),
            }}
          >
            {feature.readme}
          </ReactMarkdown>
        </div>
      </TabsContent>
    </Tabs>
  );
}

// Convert "components/LikeButton.tsx.txt" -> "components/LikeButton.tsx"
function getDisplayName(path: string): string {
  return path.replace(/\.txt$/, "");
}

// Get language from path for syntax highlighting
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
