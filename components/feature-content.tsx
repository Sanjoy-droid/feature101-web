"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/code-block";
import { FileSelector } from "@/components/file-selector";
import { Feature } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ProGate } from "./pro-gate";

interface FeatureContentProps {
  feature: Feature;
  premium?: boolean;
}

export function FeatureContent({ feature, premium }: FeatureContentProps) {
  const [activeTab, setActiveTab] = useState<"code" | "readme">("code");
  const [selectedFile, setSelectedFile] = useState(
    feature.files[0]?.path || "",
  );

  const selectedFileContent = feature.files.find(
    (f) => f.path === selectedFile,
  );

  return (
    <div className="w-full">
      {/* Custom tab bar — no shadcn TabsList */}
      <div className="mb-6 inline-flex rounded-xl border border-border/60 bg-muted/90 p-1 gap-1">
        {(["code", "readme"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={[
              "h-10 min-w-[100px] rounded-lg px-6 py-2 text-sm font-medium capitalize transition-all duration-200",
              activeTab === tab
                ? "bg-background text-foreground shadow-sm border border-border/60 bg-card"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            {tab === "code" ? "Code" : "README"}
          </button>
        ))}
      </div>

      {/* Code panel */}
      {activeTab === "code" &&
        (premium ? (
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
        ))}

      {/* README panel */}
      {activeTab === "readme" && (
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              pre: ({ children }) => <>{children}</>,
              // code: ({ className, children }) => {
              //   const match = /language-(\w+)/.exec(className || "");
              //   const language = match ? match[1] : "";
              //   const isInline = !className;
              //   if (isInline || !language) {
              //     return (
              //       <code className="rounded-md bg-brand/10 px-1.5 py-0.5 font-mono text-sm text-brand">
              //         {children}
              //       </code>
              //     );
              //   }
              //   return (
              //     <SyntaxHighlighter
              //       style={codeTheme as SyntaxHighlighterProps["style"]}
              //       language={language}
              //       PreTag="div"
              //     >
              //       {String(children).replace(/\n$/, "")}
              //     </SyntaxHighlighter>
              //   );
              // },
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
                  <CodeBlock
                    code={String(children).replace(/\n$/, "")}
                    language={language}
                  />
                );
              },
              table: ({ children }) => (
                <div className="my-6 overflow-x-auto rounded-xl border">
                  <table className="w-full border-collapse">{children}</table>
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
