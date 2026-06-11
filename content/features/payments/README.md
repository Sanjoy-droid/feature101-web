# payments

Drop-in pricing page, checkout sessions, and subscription lifecycle — all wired up. Configure your plans and ship.

Powered by [Dodo Payments](https://dodopayments.com).

---

## Setup

**1. Environment variables**

```env
DODO_PAYMENTS_API_KEY=
DODO_PAYMENTS_WEBHOOK_KEY=
DODO_PAYMENTS_RETURN_URL=https://yourdomain.com/checkout/success
DODO_PAYMENTS_ENVIRONMENT=test_mode   # or live_mode
```

**2. Prisma schema** — add to your `schema.prisma`:

```prisma
model Subscription {
  id                String             @id @default(cuid())
  userId            String
  dodoSubscriptionId String            @unique
  productId         String
  status            SubscriptionStatus @default(ACTIVE)
  currentPeriodEnd  DateTime
  createdAt         DateTime           @default(now())
  updatedAt         DateTime           @updatedAt

  @@unique([userId, productId])
}

enum SubscriptionStatus {
  ACTIVE
  ON_HOLD
  CANCELLED
  EXPIRED
  FAILED
}
```

Then run:

```bash
npx prisma migrate dev --name add-subscription
```

**3. Auth seam** — replace the stub in `lib/get-current-user.ts`:

```ts
export async function getCurrentUserId(): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
  return session.user.id;
}
```

**4. Configure your plans** — in `payment.config.ts`, replace the placeholder product IDs with your Dodo product IDs:

```ts
productId: {
  monthly: "pdt_YOUR_PRO_MONTHLY",
  yearly:  "pdt_YOUR_PRO_YEARLY",
},
```

**5. Register your webhook** in the Dodo dashboard:

```
POST https://yourdomain.com/api/webhook/dodo-payments
```

---

## Usage

**Drop-in pricing page**

```tsx
import { PricingContent } from "@/features/payments/components/PricingContent";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background py-20 px-4">
      <PricingContent />
    </main>
  );
}
```

**Standalone checkout button**

```tsx
import { CheckoutButton } from "@/features/payments";

<CheckoutButton productId="pdt_YOUR_PRODUCT_ID">Upgrade to Pro</CheckoutButton>;
```

**Check subscription status**

```tsx
import { useSubscriptionStatus } from "@/features/payments";
import { PLANS } from "@/features/payments/payment.config";

const { isSubscribed, isFetching } = useSubscriptionStatus([
  PLANS.pro.productId.monthly,
  PLANS.pro.productId.yearly,
]);
```

---

## How it works

```
User clicks checkout
  → server action calls getCurrentUserId()
  → creates Dodo checkout session with metadata.userId
  → user pays on Dodo's hosted page
  → Dodo sends signed webhook to /api/webhook/dodo-payments
  → webhook writes subscription to DB
  → user lands on /checkout/success (display only — no DB writes)
```

`metadata.userId` is the only link between a Dodo subscription and your user. It is set server-side inside the server action — never accepted from the client.
