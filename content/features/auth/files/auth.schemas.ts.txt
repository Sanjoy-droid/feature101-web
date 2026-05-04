import * as z from "zod";

export const SignInSchema = z.object({
  email: z
    .email({
      error: (issue) =>
        issue.input === "" ? "Email is required" : "Invalid email address",
    })
    .max(255, { error: "Email is too long" }),
  password: z.string().min(1, { error: "Password is required" }),
});

export const SignUpSchema = z
  .object({
    name: z
      .string()
      .min(1, { error: "Name is required" })
      .max(50, { error: "Name must be at most 50 characters" }),

    email: z
      .email({
        error: (issue) =>
          issue.input === "" ? "Email is required" : "Invalid email address",
      })
      .max(255, { error: "Email is too long" }),
    password: z
      .string()
      .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/, {
        error: "Min 8 chars, must include A–Z, a–z, 0–9 & symbol",
      }),
    confirmPassword: z
      .string()
      .min(1, { error: "Please confirm your password" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignInInput = z.infer<typeof SignInSchema>;
export type SignUpInput = z.infer<typeof SignUpSchema>;
