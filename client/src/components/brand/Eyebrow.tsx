import { cn } from "@/lib/utils";

type EyebrowProps = {
  index: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function Eyebrow({ index, children, tone = "dark", className }: EyebrowProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em]",
        isLight ? "text-white/60" : "text-slate-soft",
        className
      )}
    >
      <span
        className={cn(
          "font-display text-[0.7rem] tabular-nums",
          isLight ? "text-cyan" : "text-violet"
        )}
      >
        {index}
      </span>
      <span className={cn("h-px w-8", isLight ? "bg-white/25" : "bg-ink/20")} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
