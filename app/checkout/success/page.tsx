import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payment Successful",
  description: "Your payment was processed successfully.",
};

interface CheckoutSuccessPageProps {
  searchParams: Promise<{
    payment_id?: string;
    subscription_id?: string;
    status?: string;
  }>;
}

const SUCCESS_STATUSES = new Set(["succeeded", "active"]);

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const params = await searchParams;
  const succeeded = !params.status || SUCCESS_STATUSES.has(params.status);
  const referenceId = params.payment_id ?? params.subscription_id;

  if (!succeeded) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-6">
        <div className="text-5xl">😕</div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Payment didn&apos;t go through</h1>
          <p className="text-muted-foreground max-w-sm">
            {params.status && (
              <>
                Status:{" "}
                <span className="font-mono text-sm">{params.status}</span>.{" "}
              </>
            )}
            Nothing was charged. You can try again below.
          </p>
        </div>
        <Link
          href="/pricing"
          className="bg-foreground text-background font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition text-sm"
        >
          Try again →
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="text-5xl">🎉</div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">You&apos;re Pro.</h1>
        <p className="text-muted-foreground max-w-sm">
          Every premium primitive is unlocked — including ones we ship later.
        </p>
      </div>

      {referenceId && (
        <div className="bg-muted rounded-lg px-6 py-4 text-left w-full max-w-sm">
          <p className="font-mono text-xs text-muted-foreground truncate">
            {referenceId}
          </p>
        </div>
      )}

      <Link
        href="/"
        className="bg-foreground text-background font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition text-sm"
      >
        Back to registry →
      </Link>
    </main>
  );
}
