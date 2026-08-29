import Link from "next/link";
import { cn } from "@/src/shared/lib/cn";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-baseline text-[15px] tracking-[0.22em]", className)}
    >
      <span className="text-ink">CODETERM</span>
      <span className="caret ml-0.5 text-term">_</span>
    </Link>
  );
}
