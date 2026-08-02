import * as z from "zod";

export const MagicLinkSchema = z.object({
  email: z
    .email({
      error: (issue) =>
        issue.input === "" ? "Email is required" : "Invalid email address",
    })
    .max(255, { error: "Email is too long" }),
});

export type MagicLinkInput = z.infer<typeof MagicLinkSchema>;
