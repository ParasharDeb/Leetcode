"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/src/features/auth/lib/authClient";
import { hasErrors, validateSignIn } from "@/src/features/auth/lib/validate";
import { AuthAlert } from "@/src/features/auth/components/AuthAlert";
import { AuthDivider } from "@/src/features/auth/components/AuthDivider";
import { GithubSignIn } from "@/src/features/auth/components/GithubSignIn";
import type { SignInDraft, SignInErrors } from "@/src/features/auth/types/auth";
import { Button } from "@/src/ui/Button";
import { TextField } from "@/src/ui/TextField";

const EMPTY: SignInDraft = { email: "", password: "" };

interface SignInFormProps {
  /** Route to land on after a successful sign-in. */
  redirectTo: string;
}

export function SignInForm({ redirectTo }: SignInFormProps) {
  const router = useRouter();
  const [draft, setDraft] = useState(EMPTY);
  const [errors, setErrors] = useState<SignInErrors>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  function update(patch: Partial<SignInDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setFailure(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateSignIn(draft);
    setErrors(found);
    setFailure(null);

    if (hasErrors(found)) {
      return;
    }

    setIsPending(true);
    const { error } = await signIn.email({
      email: draft.email.trim(),
      password: draft.password,
    });

    if (error) {
      setFailure(error.message ?? "Could not sign in. Check your credentials.");
      setIsPending(false);
      return;
    }

    router.replace(redirectTo);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      {failure ? <AuthAlert message={failure} /> : null}

      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@college.edu"
        value={draft.email}
        error={errors.email}
        onChange={(event) => update({ email: event.target.value })}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        value={draft.password}
        error={errors.password}
        onChange={(event) => update({ password: event.target.value })}
      />

      <Button
        type="submit"
        variant="primary"
        disabled={isPending}
        className="mt-1 w-full justify-center py-1.5"
      >
        {isPending ? "authenticating…" : "[ SIGN IN ]"}
      </Button>

      <AuthDivider />
      <GithubSignIn callbackURL={redirectTo} onError={setFailure} />
    </form>
  );
}
