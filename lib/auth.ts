import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";

const resend = new Resend(process.env.RESEND_API_KEY!);

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: false,
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await resend.emails.send({
          // TODO: swap to auth@feature101.dev once domain is verified in Resend
          from: "feature101 <onboarding@resend.dev>",
          to: email,
          subject: "Your sign-in link",
          html: `<p>Click below to sign in:</p><p><a href="${url}">${url}</a></p>`,
        });
      },
    }),
    nextCookies(), // must stay last
  ],
});

export type Auth = typeof auth;
