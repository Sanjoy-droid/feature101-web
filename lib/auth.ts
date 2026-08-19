import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { magicLink } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [
    magicLink({
      expiresIn: 300, // 5 minutes — matches the copy in MagicLinkEmail
      sendMagicLink: async ({ email, url }) => {
        const { MagicLinkEmail } = await import("@/emails/MagicLinkEmail");
        await resend.emails.send({
          from: "feature101 <login@feature101.dev>",
          to: email,
          subject: "Sign in to feature101",
          react: MagicLinkEmail({ url }),
        });
      },
    }),
    nextCookies(), // must stay last
  ],
});
