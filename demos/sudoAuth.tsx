"use client";

import { useState } from "react";
import Image from "next/image";
import { GalleryVerticalEnd } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import z from "zod";
import toast from "react-hot-toast";

// ── Schemas — mirrors auth.schemas.ts from the generated feature ──

const SignInSchema = z.object({
  email: z
    .email({
      error: (issue) =>
        issue.input === "" ? "Email is required" : "Invalid email address",
    })
    .max(255, { error: "Email is too long" }),
  password: z.string().min(1, { error: "Password is required" }),
});

const SignUpSchema = z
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

type View = "login" | "signup";

type SignInErrors = {
  email?: string;
  password?: string;
};

type SignUpErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};
// ── Fake login form — structure mirrors LoginForm exactly, logic stripped ──

function SudoLoginForm({
  className,
  onSwitch,
}: {
  className?: string;
  onSwitch: () => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<SignInErrors>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    const result = SignInSchema.safeParse(values);
    if (!result.success) {
      const flat = result.error.flatten();
      setFieldErrors({
        email: flat.fieldErrors.email?.[0],
        password: flat.fieldErrors.password?.[0],
      });
      return;
    }

    setFieldErrors({});
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    toast.success(
      "Auth would succeed here. No session created — this is a preview.",
    );
  }

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit}
      noValidate
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="login-email">Email</FieldLabel>
          <Input
            id="login-email"
            name="email"
            type="email"
            placeholder="m@example.com"
            onChange={() => setFieldErrors((e) => ({ ...e, email: undefined }))}
          />
          {fieldErrors.email && (
            <p className="text-xs text-destructive">{fieldErrors.email}</p>
          )}
        </Field>

        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="login-password">Password</FieldLabel>
          </div>
          <Input
            id="login-password"
            name="password"
            type="password"
            onChange={() =>
              setFieldErrors((e) => ({ ...e, password: undefined }))
            }
          />
          {fieldErrors.password && (
            <p className="text-xs text-destructive">{fieldErrors.password}</p>
          )}
        </Field>

        <Field>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Verifying..." : "Login"}
          </Button>
        </Field>

        <Field>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={onSwitch}
              className="underline underline-offset-4 cursor-pointer dark:hover:text-white hover:text-black"
            >
              Sign up
            </button>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}

// ── Fake signup form — structure mirrors SignupForm exactly, logic stripped ──

function SudoSignupForm({
  className,
  onSwitch,
}: {
  className?: string;
  onSwitch: () => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<SignUpErrors>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      confirmPassword: formData.get("confirmPassword") as string,
    };

    const result = SignUpSchema.safeParse(values);
    if (!result.success) {
      const flat = result.error.flatten();
      setFieldErrors({
        name: flat.fieldErrors.name?.[0],
        email: flat.fieldErrors.email?.[0],
        password: flat.fieldErrors.password?.[0],
        confirmPassword: flat.fieldErrors.confirmPassword?.[0],
      });
      return;
    }

    setFieldErrors({});
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    toast.success(
      "✓ Validation passed. No account created — this is a preview.",
    );
  }
  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit}
      noValidate
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your details below to create your account
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="signup-name">Full Name</FieldLabel>
          <Input
            id="signup-name"
            name="name"
            type="text"
            placeholder="John Doe"
            onChange={() => setFieldErrors((e) => ({ ...e, name: undefined }))}
          />
          {fieldErrors.name && (
            <p className="text-xs text-destructive">{fieldErrors.name}</p>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="signup-email">Email</FieldLabel>
          <Input
            id="signup-email"
            name="email"
            type="email"
            placeholder="m@example.com"
            onChange={() => setFieldErrors((e) => ({ ...e, email: undefined }))}
          />
          {fieldErrors.email && (
            <p className="text-xs text-destructive">{fieldErrors.email}</p>
          )}
        </Field>

        <Field>
          <Field className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="signup-password">Password</FieldLabel>
              <Input
                id="signup-password"
                name="password"
                type="password"
                onChange={() =>
                  setFieldErrors((e) => ({ ...e, password: undefined }))
                }
              />
              {fieldErrors.password && (
                <p className="text-xs text-destructive">
                  {fieldErrors.password}
                </p>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="signup-confirm">Confirm Password</FieldLabel>
              <Input
                id="signup-confirm"
                name="confirmPassword"
                type="password"
                onChange={() =>
                  setFieldErrors((e) => ({
                    ...e,
                    confirmPassword: undefined,
                  }))
                }
              />
              {fieldErrors.confirmPassword && (
                <p className="text-xs text-destructive">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </Field>
          </Field>
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>

        <Field>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Getting you set up..." : "Create Account"}
          </Button>
        </Field>

        <Field>
          <FieldDescription className="text-center">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onSwitch}
              className="underline underline-offset-4 cursor-pointer dark:hover:text-white hover:text-black"
            >
              Sign in
            </button>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}

// ── SudoAuth — preview shell, no real auth logic ──

export default function SudoAuth() {
  const [view, setView] = useState<View>("login");

  return (
    <div className="grid h-full overflow-hidden lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <span className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Acme Inc.
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            {view === "login" ? (
              <SudoLoginForm onSwitch={() => setView("signup")} />
            ) : (
              <SudoSignupForm onSwitch={() => setView("login")} />
            )}
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <Image
          src="/jonatan-pie-unsplash-image.jpg"
          alt="Off-road car silhouette"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
