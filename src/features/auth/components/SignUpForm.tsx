"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/src/features/auth/lib/authClient";
import {
  MIN_PASSWORD_LENGTH,
  hasErrors,
  validateSignUp,
} from "@/src/features/auth/lib/validate";
import { AuthAlert } from "@/src/features/auth/components/AuthAlert";
import { AuthDivider } from "@/src/features/auth/components/AuthDivider";
import { GithubSignIn } from "@/src/features/auth/components/GithubSignIn";
import type { SignUpDraft, SignUpErrors } from "@/src/features/auth/types/auth";
import { Button } from "@/src/ui/Button";
import { TextField } from "@/src/ui/TextField";

const EMPTY: SignUpDraft = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

interface SignUpFormProps {
  /** Route to land on after the account is created. */
  redirectTo: string;
}

export function SignUpForm({ redirectTo }: SignUpFormProps) {
  const router = useRouter();
  const [draft, setDraft] = useState(EMPTY);
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  function update(patch: Partial<SignUpDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setFailure(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateSignUp(draft);
    setErrors(found);
    setFailure(null);

    if (hasErrors(found)) {
      return;
    }

    setIsPending(true);
    const { error } = await signUp.email({
      name: draft.name.trim(),
      email: draft.email.trim(),
      password: draft.password,
    });

    if (error) {
      setFailure(error.message ?? "Could not create the account.");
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
        label="Display name"
        autoComplete="name"
        placeholder="Parashar Deb"
        value={draft.name}
        error={errors.name}
        onChange={(event) => update({ name: event.target.value })}
      />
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
        autoComplete="new-password"
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        value={draft.password}
        error={errors.password}
        onChange={(event) => update({ password: event.target.value })}
      />
      <TextField
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        value={draft.confirmPassword}
        error={errors.confirmPassword}
        onChange={(event) => update({ confirmPassword: event.target.value })}
      />

      <Button
        type="submit"
        variant="primary"
        disabled={isPending}
        className="mt-1 w-full justify-center py-1.5"
      >
        {isPending ? "creating account…" : "[ CREATE ACCOUNT ]"}
      </Button>

      <AuthDivider />
      <GithubSignIn callbackURL={redirectTo} onError={setFailure} />
    </form>
  );
}
