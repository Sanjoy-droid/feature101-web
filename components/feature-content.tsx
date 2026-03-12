"use client";

import { useState, useRef, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTheme } from "next-themes";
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

const tabs = [
  { id: "code", label: "Code" },
  { id: "readme", label: "README" },
] as const;

export function FeatureContent({ feature }: FeatureContentProps) {
  const { theme, resolvedTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<"code" | "readme">("code");
  const [selectedFile, setSelectedFile] = useState(
    feature.files[0]?.path || "",
  );
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 4, width: 104 });
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const selectedFileContent = feature.files.find(
    (f) => f.path === selectedFile,
  );

  const currentTheme = theme === "system" ? resolvedTheme : theme;
  const codeTheme = currentTheme === "dark" ? oneDark : oneLight;

  useEffect(() => {
    const activeButton = tabRefs.current.get(activeTab);
    if (activeButton) {
      const parent = activeButton.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        setIndicatorStyle({
          left: buttonRect.left - parentRect.left + 4,
          width: buttonRect.width - 8,
        });
      }
    }
  }, [activeTab]);

  return (
    <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "code" | "readme")} className="w-full">
      <TabsList className="relative mb-6 inline-grid h-auto grid-cols-2 gap-1 rounded-xl border border-border/60 bg-muted/30 p-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1 h-[calc(100%-0.5rem)] rounded-lg border border-border/60 bg-background shadow-sm transition-all duration-300 ease-out"
          style={{
            left: indicatorStyle.left,
            width: indicatorStyle.width,
          }}
        />
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            ref={(el) => {
              if (el) tabRefs.current.set(tab.id, el);
            }}
            className="relative z-10 h-10 rounded-lg border-0 px-4 py-2 after:hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-transparent"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="code" className="mt-0">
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
                    <code className="rounded-md bg-brand/10 px-1.5 py-0.5 font-mono text-sm text-brand">
                      {children}
                    </code>
                  );
                }
                return (
                  <SyntaxHighlighter
                    style={codeTheme as SyntaxHighlighterProps["style"]}
                    language={language}
                    PreTag="div"
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                );
              },
              table: ({ children }) => (
                <div className="my-6 overflow-x-auto rounded-xl border">
                  <table className="w-full border-collapse">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-muted/30">{children}</thead>
              ),
              tbody: ({ children }) => <tbody>{children}</tbody>,
              tr: ({ children }) => (
                <tr className="border-b border-border/50">{children}</tr>
              ),
              th: ({ children }) => (
                <th className="border-r border-border/50 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider last:border-r-0">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border-r border-border/50 px-4 py-2.5 last:border-r-0">
                  {children}
                </td>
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
