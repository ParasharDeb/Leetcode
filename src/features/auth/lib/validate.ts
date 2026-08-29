import type {
  SignInDraft,
  SignInErrors,
  SignUpDraft,
  SignUpErrors,
} from "@/src/features/auth/types/auth";

/** Kept in step with `minPasswordLength` on the Better Auth server config. */
export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignIn(draft: SignInDraft): SignInErrors {
  const errors: SignInErrors = {};

  if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (draft.password.length === 0) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateSignUp(draft: SignUpDraft): SignUpErrors {
  const errors: SignUpErrors = {};

  if (draft.name.trim().length < 2) {
    errors.name = "Display name needs at least 2 characters.";
  }
  if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (draft.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (draft.confirmPassword !== draft.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function hasErrors(errors: SignInErrors | SignUpErrors): boolean {
  return Object.keys(errors).length > 0;
}
