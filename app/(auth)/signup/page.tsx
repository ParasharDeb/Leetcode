import type { Metadata } from "next";
import Link from "next/link";
import { AuthPanel } from "@/src/features/auth/components/AuthPanel";
import { SignUpForm } from "@/src/features/auth/components/SignUpForm";
import { resolveRedirect } from "@/src/features/auth/lib/redirect";

export const metadata: Metadata = {
  title: "Create account",
};

interface SignupPageProps {
  searchParams: Promise<{ next?: string | string[] }>;
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const { next } = await searchParams;

  return (
    <AuthPanel
      title="Register"
      command="auth --register"
      description="Create a CodeTerm account to solve problems, enter contests and appear on the leaderboard."
      footer={
        <span>
          Already registered?{" "}
          <Link href="/login" className="text-term hover:underline">
            sign in
          </Link>
        </span>
      }
    >
      <SignUpForm redirectTo={resolveRedirect(next)} />
    </AuthPanel>
  );
}
