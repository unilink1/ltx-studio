import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "gold" | "success" | "error" | "muted";
  className?: string;
}

const variantClasses = {
  accent:  "badge-accent",
  gold:    "badge-gold",
  success: "badge-success",
  error:   "badge-error",
  muted:   "badge-muted",
};

export function Badge({ children, variant = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md backdrop-blur-sm tracking-wide",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
