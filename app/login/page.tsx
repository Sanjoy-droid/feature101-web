import { Binary } from "lucide-react";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center md:justify-start">
          <Link href="/" className="flex items-center">
            <span className="text-lg font-semibold tracking-tight">
              feature
              <span className="font-mono text-brand opacity-100 brightness-125">
                101
              </span>
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>

      <div className="relative hidden items-center justify-center border-l border-border bg-muted lg:flex">
        <Binary className="size-32 text-muted-foreground/70" strokeWidth={1} />
      </div>
    </div>
  );
}
