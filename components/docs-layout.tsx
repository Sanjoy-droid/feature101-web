import { Sidebar } from "@/components/sidebar";
import { DocsPager } from "@/components/docs-pager";
import { TocSidebar } from "@/components/toc-sidebar";

interface DocsLayoutProps {
  children: React.ReactNode;
}

export function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 px-4 md:px-8">
        <div className="flex-1 items-start md:grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)_240px] lg:gap-10">
          <Sidebar />
          <main id="main-content" className="relative py-8 lg:py-10">
            <div className="mx-auto w-full min-w-0 max-w-4xl">
              {children}
              <DocsPager />
            </div>
          </main>
          <aside className="hidden lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto lg:py-10">
            <TocSidebar />
          </aside>
        </div>
      </div>
    </div>
  );
}
