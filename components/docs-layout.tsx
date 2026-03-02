import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { Footer } from "@/components/footer";
import { DocsPager } from "@/components/docs-pager";

interface DocsLayoutProps {
  children: React.ReactNode;
}

export function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="container flex-1">
        <div className="flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
          <Sidebar />
          <main id="main-content" className="relative py-8 lg:py-10">
            <div className="mx-auto w-full min-w-0 max-w-3xl">
              {children}
              <DocsPager />
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
