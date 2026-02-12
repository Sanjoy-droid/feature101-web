import Link from "next/link";
import { GitPullRequestCreateArrow } from "lucide-react";
// import { Button } from "@/components/ui/button";
import { ModeToggle } from "./ModeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <GitPullRequestCreateArrow className="h-5 w-5" />
            <span className="font-bold">feature101</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/docs/getting-started"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Docs
            </Link>
            <Link
              href="/docs/features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center">
            {/* <Button variant="ghost" size="icon" asChild> */}
            {/*   <a */}
            {/*     href="https://github.com/your-username/feature101" */}
            {/*     target="_blank" */}
            {/*     rel="noopener noreferrer" */}
            {/*   > */}
            {/*     <Github className="h-4 w-4" /> */}
            {/*     <span className="sr-only">GitHub</span> */}
            {/*   </a> */}
            {/* </Button> */}
            <ModeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
