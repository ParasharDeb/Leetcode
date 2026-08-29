import { createAuthClient } from "better-auth/react";

/** The Express API owns authentication, so this client is cross-origin. */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
  fetchOptions: {
    // Required for the session cookie to be sent to and stored from the API.
    credentials: "include",
  },
});

export const { signIn, signUp, signOut, useSession } = authClient;
