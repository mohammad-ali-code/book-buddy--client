"use client";

import { useRef, useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";

import { signIn } from "@/lib/better-auth/auth-client";
import { toast } from "sonner";
import {
  validateSignIn,
  type SignInField,
  type SignInFieldErrors,
} from "@/lib/validation/sign-in";
import { cn } from "@/lib/utils";

const fieldClassName =
  "h-12.5 w-full rounded-[7px] border border-hairline bg-field px-4 text-base text-brand transition-colors placeholder:text-field-placeholder focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 focus-visible:outline-none";

const invalidFieldClassName =
  "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/15";

const labelClassName = "text-sm font-semibold text-brand";

const errorClassName = "text-xs font-medium text-destructive";

const SignInForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<SignInFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const clearError = (field: SignInField) => {
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
    setFormError(null);
  };

  const focusFirstInvalid = (fieldErrors: SignInFieldErrors) => {
    if (fieldErrors.email) {
      emailRef.current?.focus();
      return;
    }

    if (fieldErrors.password) {
      passwordRef.current?.focus();
    }
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const values = Object.fromEntries(
      new FormData(event.currentTarget),
    ) as Partial<Record<SignInField, string>>;

    const email = (values.email ?? "").trim();
    const password = values.password ?? "";

    const fieldErrors = validateSignIn({ email, password });
    setErrors(fieldErrors);
    setFormError(null);

    if (Object.keys(fieldErrors).length > 0) {
      focusFirstInvalid(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    const { data, error } = await signIn.email({ email, password });

    if (error) {
      setIsSubmitting(false);
      setFormError(
        error.code === "INVALID_EMAIL_OR_PASSWORD"
          ? "Invalid email or password. Check your details and try again."
          : error.message || "Could not sign in. Please try again.",
      );
      return;
    }

    const name = data?.user?.name;
    toast.success(name ? `Welcome back, ${name}!` : "Welcome back!");
    router.replace("/");
  };

  return (
    <div>
      <h1 className="text-[32px] leading-11 font-bold text-brand">
        Welcome back
      </h1>
      <p className="mt-2 text-base leading-8 text-brand/70">
        Sign in to borrow books, track your shelf and keep up with your reading.
      </p>

      <form
        className="mt-8 flex flex-col gap-5"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClassName}>
            Email
          </label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearError("email")}
            className={cn(
              fieldClassName,
              errors.email && invalidFieldClassName,
            )}
          />
          {errors.email ? (
            <p id="email-error" role="alert" className={errorClassName}>
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="password" className={labelClassName}>
              Password
            </label>
            <span
              title="Password recovery is not available in this demo."
              className="text-xs text-brand/50"
            >
              Forgot password?
            </span>
          </div>
          <div className="relative">
            <input
              ref={passwordRef}
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "password-error" : undefined
              }
              onChange={() => clearError("password")}
              className={cn(
                fieldClassName,
                "pr-12",
                errors.password && invalidFieldClassName,
              )}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              onMouseDown={(event) => event.preventDefault()}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-controls="password"
              className="absolute top-1/2 right-0.5 flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-brand/60 transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"
            >
              {showPassword ? (
                <EyeOff className="size-4.5" aria-hidden />
              ) : (
                <Eye className="size-4.5" aria-hidden />
              )}
            </button>
          </div>
          {errors.password ? (
            <p id="password-error" role="alert" className={errorClassName}>
              {errors.password}
            </p>
          ) : null}
        </div>

        {formError ? (
          <p role="alert" className={errorClassName}>
            {formError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12.5 w-full items-center justify-center gap-2 rounded-[7px] bg-brand-accent px-6 text-sm font-semibold tracking-widest text-brand-foreground uppercase transition-colors hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center gap-4">
        <span aria-hidden className="h-px flex-1 bg-hairline" />
        <span className="text-xs font-semibold tracking-widest text-brand/50 uppercase">
          or
        </span>
        <span aria-hidden className="h-px flex-1 bg-hairline" />
      </div>

      <button
        type="button"
        className="mt-6 inline-flex h-12.5 w-full items-center justify-center gap-3 rounded-[7px] border border-hairline bg-background px-6 text-sm font-semibold text-brand transition-colors hover:bg-field focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          aria-hidden
          focusable="false"
        >
          <path
            fill="#4285F4"
            d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
          />
          <path
            fill="#34A853"
            d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z"
          />
          <path
            fill="#FBBC05"
            d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33Z"
          />
          <path
            fill="#EA4335"
            d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z"
          />
        </svg>
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-brand/70">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-brand-accent underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
};

export { SignInForm };
