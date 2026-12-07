import type { Metadata } from "next";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: { absolute: "BookNook | Sign up" },
  description:
    "Create a BookNook account to add books to the shelves and borrow from other readers.",
};

const SignUpPage = () => (
  <main className="flex-1">
    <AuthShell>
      <SignUpForm />
    </AuthShell>
  </main>
);

export default SignUpPage;
