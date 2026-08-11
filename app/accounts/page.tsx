import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
// import { getLicenseAction } from "@/lib/pro.actions";
import { LicenseKeyCard } from "@/components/account/LicenseKeyCard";

export const metadata: Metadata = {
  title: "Account — feature101",
};

export default async function AccountPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  // const { key, status } = await getLicenseAction();

  return (
    <main className="min-h-screen bg-background py-20 px-4">
      <div className="mx-auto max-w-lg space-y-8">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight">Account</h1>
          <p className="text-muted-foreground text-[15px]">
            {session.user.email}
          </p>
        </div>

        {/* {status === "ACTIVE" && key ? ( */}
        {/*   <LicenseKeyCard licenseKey={key} /> */}
        {/* ) : status === "REFUNDED" ? ( */}
        {/*   <div className="rounded-2xl border border-border bg-card p-8 space-y-2"> */}
        {/*     <h2 className="text-lg font-semibold">No active Pro license</h2> */}
        {/*     <p className="text-[15px] text-muted-foreground"> */}
        {/*       Your previous purchase was refunded. Visit{" "} */}
        {/*       <a href="/pricing" className="underline"> */}
        {/*         pricing */}
        {/*       </a>{" "} */}
        {/*       to purchase again. */}
        {/*     </p> */}
        {/*   </div> */}
        {/* ) : ( */}
        {/*   <div className="rounded-2xl border border-border bg-card p-8 space-y-2"> */}
        {/*     <h2 className="text-lg font-semibold">No Pro license yet</h2> */}
        {/*     <p className="text-[15px] text-muted-foreground"> */}
        {/*       Visit{" "} */}
        {/*       <a href="/pricing" className="underline"> */}
        {/*         pricing */}
        {/*       </a>{" "} */}
        {/*       to unlock premium primitives. */}
        {/*     </p> */}
        {/*   </div> */}
        {/* )} */}
      </div>
    </main>
  );
}
