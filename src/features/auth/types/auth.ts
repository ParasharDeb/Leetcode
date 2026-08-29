export interface SignInDraft {
  email: string;
  password: string;
}

export interface SignUpDraft {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export type SignInErrors = Partial<Record<keyof SignInDraft, string>>;
export type SignUpErrors = Partial<Record<keyof SignUpDraft, string>>;
