// Shipped by feature101 as a visual guide to using auth primitives.
// Replace this with your real dashboard once you're comfortable with the patterns.

import {
  requireSession,
  getOptionalSession,
  LogoutButton,
} from "@/features/auth";
import { redirect } from "next/navigation";
import { DashboardClient } from "@/features/auth/components/dashboard-client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TriangleAlert } from "lucide-react";

export default async function DashboardPage() {
  // requireSession — hard guard.
  // If the user is not logged in, they get redirected immediately.
  // Use this on any page that must be protected.
  let session;
  try {
    session = await requireSession();
  } catch {
    redirect("/login");
  }

  // getOptionalSession — soft guard.
  // Returns the session if logged in, null if not. Never redirects.
  // Use this when the page works for both guests and logged-in users.
  const optionalSession = await getOptionalSession();

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 flex flex-col gap-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Auth Primitives — Visual Guide</h1>
        <p className="text-base text-muted-foreground">
          This page is shipped by feature101 to show you how to use auth in
          server and client components. Delete it once you&apos;re done.
        </p>
      </div>

      {/* ── SERVER PATTERNS ────────────────────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">
            Server Components & Server Actions
          </h2>
          <Badge variant="secondary">Server</Badge>
        </div>
        <p className="text-base text-muted-foreground">
          Use these in any file <strong>without</strong> a{" "}
          <code className="text-sm bg-muted px-1 py-0.5 rounded">
            &quot;use client&quot;
          </code>{" "}
          directive — pages, layouts, and server actions.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* requireSession */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-mono">
                requireSession()
              </CardTitle>
              <CardDescription className="text-sm">
                Hard guard. Throws if the user is not logged in — you catch it
                and redirect. Use on any page or action that must be protected.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="text-sm bg-muted rounded-md p-3 font-mono leading-relaxed">
                {"const session = await requireSession();"}
                <br />
                {"// → throws if not authed"}
                <br />
                {"session.user.id"}
                <br />
                {"session.user.name"}
                <br />
                {"session.user.email"}
              </div>
              <div className="text-base space-y-0.5">
                <p className="text-muted-foreground text-sm">Live output ↓</p>
                <p>
                  <span className="text-muted-foreground">Name: </span>
                  {session.user.name}
                </p>
                <p>
                  <span className="text-muted-foreground">Email: </span>
                  {session.user.email}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* getOptionalSession */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-mono">
                getOptionalSession()
              </CardTitle>
              <CardDescription className="text-sm">
                Soft guard. Returns the session if logged in, null if not. Never
                redirects. Use when a page works for both guests and logged-in
                users.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="text-sm bg-muted rounded-md p-3 font-mono leading-relaxed">
                {"const session = await getOptionalSession();"}
                <br />
                {"// → null if not authed, no throw"}
                <br />
                {"if (!session) return <GuestView />;"}
                <br />
                {"// else show authed content"}
              </div>
              <div className="text-base space-y-0.5">
                <p className="text-muted-foreground text-sm">Live output ↓</p>
                {optionalSession ? (
                  <div>
                    <p>
                      <span className="text-muted-foreground">
                        Logged in as:{" "}
                      </span>
                      {optionalSession.user.name}
                    </p>

                    <p>
                      <span className="text-muted-foreground">
                        Guest User:{" "}
                      </span>
                      Never redirects
                    </p>
                  </div>
                ) : (
                  <p className="text-muted-foreground">No session — guest.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <LogoutButton />

        <p className="text-sm font-semibold text-muted-foreground/60">
          * The client card below will unmounts briefly on sign out because
          it&apos;s a reactive client component Expected behaviour, not a bug.
          On a full client-side protected page it&apos;s less noticeable since
          the whole page transitions at once.
        </p>
      </section>

      {/* ── CLIENT PATTERN ─────────────────────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Client Components</h2>
          <Badge variant="secondary">Client</Badge>
        </div>
        <p className="text-base text-muted-foreground">
          Use{" "}
          <code className="text-sm bg-muted px-1 py-0.5 rounded">
            useAuth()
          </code>{" "}
          in any{" "}
          <code className="text-sm bg-muted px-1 py-0.5 rounded">
            &quot;use client&quot;
          </code>{" "}
          component. It gives you reactive session state — re-renders
          automatically when the user signs in or out.
        </p>

        <p className="flex items-start gap-1.5 bg-amber-500/10 border-l-2 border-amber-500 rounded-r pl-2 pr-2.5 py-1.5">
          <TriangleAlert className="size-3.5 text-amber-500 mt-0.5 shrink-0" />
          <span className="text-amber-900 dark:text-amber-200 text-sm font-medium">
            Never call{" "}
            <code className="text-xs bg-black/10 dark:bg-white/10 px-1 py-0.5 rounded">
              requireSession
            </code>{" "}
            or{" "}
            <code className="text-xs bg-black/10 dark:bg-white/10 px-1 py-0.5 rounded">
              getOptionalSession
            </code>{" "}
            from a client component.
          </span>
        </p>

        {/* DashboardClient renders a card showing useAuth() live */}
        <DashboardClient />
      </section>

      {/* ── QUICK REFERENCE ────────────────────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Quick Reference</h2>
        <Card>
          <CardContent className="pt-6">
            <table className="w-full text-base">
              <thead>
                <tr className="text-left text-muted-foreground text-sm border-b">
                  <th className="pb-2 font-medium">What you need</th>
                  <th className="pb-2 font-medium">Use</th>
                  <th className="pb-2 font-medium">Where</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="py-2">Block page if not logged in</td>
                  <td className="py-2 font-mono text-sm">requireSession()</td>
                  <td className="py-2 text-muted-foreground">Server</td>
                </tr>
                <tr>
                  <td className="py-2">Show different UI for guest vs user</td>
                  <td className="py-2 font-mono text-sm">
                    getOptionalSession()
                  </td>
                  <td className="py-2 text-muted-foreground">Server</td>
                </tr>
                <tr>
                  <td className="py-2">Protect a mutation / server action</td>
                  <td className="py-2 font-mono text-sm">requireSession()</td>
                  <td className="py-2 text-muted-foreground">Server Action</td>
                </tr>
                <tr>
                  <td className="py-2">Read session in a component</td>
                  <td className="py-2 font-mono text-sm">useAuth()</td>
                  <td className="py-2 text-muted-foreground">Client</td>
                </tr>
                <tr>
                  <td className="py-2">Sign in / sign up / sign out</td>
                  <td className="py-2 font-mono text-sm">useAuth()</td>
                  <td className="py-2 text-muted-foreground">Client</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
