import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { magicLink } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "@/lib/prisma"; // your existing prisma client
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  trustedOrigins: ["https://feature101.dev", "https://www.feature101.dev"],
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await resend.emails.send({
          from: "feature101 <noreply@feature101.dev>",
          to: email,
          subject: "Your sign-in link for feature101",
          html: `
            <p>Click the link below to access your dashboard.</p>
            <a href="${url}">Sign in to feature101</a>
            <p>This link expires in 5 minutes.</p>
          `,
        });
      },
      //disableSignUp: true, // only existing yearly subscribers can sign in
      expiresIn: 300,
    }),
    nextCookies(), // must be last
  ],
});
