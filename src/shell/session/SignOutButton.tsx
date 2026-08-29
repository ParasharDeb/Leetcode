"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/src/features/auth/lib/authClient";
import { Button } from "@/src/ui/Button";

/** Ends the Better Auth session and returns the browser to the login route. */
export function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function handleClick() {
    setIsPending(true);
    await signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <Button
      onClick={handleClick}
      disabled={isPending}
      className="mt-2 w-full justify-center"
    >
      {isPending ? "closing session…" : "sign out"}
    </Button>
  );
}
