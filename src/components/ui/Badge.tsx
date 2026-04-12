import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "gold" | "success" | "error" | "muted";
  className?: string;
}

const variantClasses = {
  accent: "bg-accent/20 text-accent",
  gold: "bg-[#D4AF37]/20 text-[#D4AF37]",
  success: "bg-success/20 text-success",
  error: "bg-error/20 text-error",
  muted: "bg-border/40 text-muted",
};

export function Badge({ children, variant = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "text-[10px] font-mono px-2 py-1 rounded-md backdrop-blur-sm",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
