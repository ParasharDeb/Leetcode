import { StatusTag } from "@/src/ui/StatusTag";

interface AuthAlertProps {
  message: string;
}

/** Server-side auth failures, reported in the platform's status language. */
export function AuthAlert({ message }: AuthAlertProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 border border-term-red/40 bg-term-red/5 px-2 py-1.5"
    >
      <StatusTag label="FAIL" tone="red" />
      <span className="font-sans text-[12px] text-term-red">{message}</span>
    </div>
  );
}
