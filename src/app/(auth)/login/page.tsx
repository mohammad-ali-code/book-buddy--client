import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: { absolute: "BookNook | Log in" },
  description:
    "Log in to BookNook to borrow books, track your shelf and keep up with your reading.",
};

const LoginPage = () => (
  <main className="flex-1">
    <AuthShell>
      <SignInForm />
    </AuthShell>
  </main>
);

export default LoginPage;
