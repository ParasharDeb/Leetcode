"use client";

import { useState } from "react";
import { signIn } from "@/src/features/auth/lib/authClient";
import { Button } from "@/src/ui/Button";

interface GithubSignInProps {
  /** App-relative route to land on once GitHub has authorised the user. */
  callbackURL: string;
  onError: (message: string) => void;
}

/** OAuth hand-off. The API server performs the redirect dance, not this app. */
export function GithubSignIn({ callbackURL, onError }: GithubSignInProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  async function handleClick() {
    setIsRedirecting(true);

    // The API redirects the browser itself, so it needs this app's origin
    // rather than a path relative to the API.
    const { error } = await signIn.social({
      provider: "github",
      callbackURL: new URL(callbackURL, window.location.origin).toString(),
    });

    if (error) {
      onError(error.message ?? "GitHub sign-in is unavailable.");
      setIsRedirecting(false);
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={isRedirecting}
      className="w-full justify-center py-1.5"
    >
      {isRedirecting ? "redirecting to github…" : "continue with github"}
    </Button>
  );
}
