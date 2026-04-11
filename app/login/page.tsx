"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await authClient.signIn.magicLink({
      email,
      callbackURL: "/dashboard",
      errorCallbackURL: "/login?error=invalid",
    });
    if (error) {
      setError("No yearly subscription found for this email.");
    } else {
      setSent(true);
    }
  }

  if (sent) return <p>Check your email — link expires in 5 minutes.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Send sign-in link</button>
      {error && <p>{error}</p>}
    </form>
  );
}
