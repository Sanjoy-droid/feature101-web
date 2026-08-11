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
      expiresIn: 300, // 5 minutes — matches the copy in the email below
      sendMagicLink: async ({ email, url }) => {
        await resend.emails.send({
          from: "feature101 <login@feature101.dev>",
          to: email,
          subject: "Sign in to feature101",
          html: `<p>Click below to sign in to feature101:</p><p><a href="${url}">${url}</a></p><p>This link expires in 5 minutes. Didn't request this? Ignore this email.</p>`,
        });
      },
    }),
    nextCookies(), // must stay last
  ],
});
