import type { Metadata } from "next";
import Link from "next/link";
import { AuthPanel } from "@/src/features/auth/components/AuthPanel";
import { SignInForm } from "@/src/features/auth/components/SignInForm";
import { resolveRedirect } from "@/src/features/auth/lib/redirect";

export const metadata: Metadata = {
  title: "Sign in",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;

  return (
    <AuthPanel
      title="Authenticate"
      command="auth --login"
      description="Sign in to resume your session, submissions and contest entries."
      footer={
        <span>
          No account yet?{" "}
          <Link href="/signup" className="text-term hover:underline">
            create one
          </Link>
        </span>
      }
    >
      <SignInForm redirectTo={resolveRedirect(next)} />
    </AuthPanel>
  );
}
