import DodoPayments from "dodopayments";

if (!process.env.DODO_PAYMENTS_API_KEY) {
  throw new Error("Missing environment variable: DODO_PAYMENTS_API_KEY");
}

export const dodo = new DodoPayments({
  bearerToken: process.env.DODO_PAYMENTS_API_KEY,
  environment:
    (process.env.DODO_PAYMENTS_ENVIRONMENT as "live_mode" | "test_mode") ??
    "live_mode",
});
