import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/discover"
      aria-label="PanelPath home"
      className={cn(
        "inline-flex shrink-0 text-[25px] leading-[30px] font-bold tracking-[-0.7px]",
        className,
      )}
    >
      panel<span className="text-brand">path.</span>
    </Link>
  );
}
