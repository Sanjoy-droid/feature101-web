import { Sidebar } from "@/components/sidebar";
import { DocsPager } from "@/components/docs-pager";
import { TocSidebar } from "@/components/toc-sidebar";

interface DocsLayoutProps {
  children: React.ReactNode;
}

export function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="container flex-1">
        <div className="flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[240px_minmax(0,1fr)_220px] lg:gap-12">
          <Sidebar />
          <main id="main-content" className="relative py-8 lg:py-10">
            <div className="mx-auto w-full min-w-0 max-w-3xl">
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
