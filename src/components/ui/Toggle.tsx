interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}

export function Toggle({ label, value, onChange }: ToggleProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-surface-1 rounded-xl border border-border">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <button
        onClick={() => onChange(!value)}
        aria-checked={value}
        role="switch"
        className={`relative w-11 h-6 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
          value
            ? "bg-gradient-to-r from-accent to-accent-dim shadow-[0_0_12px_rgba(167,139,250,.4)]"
            : "bg-surface-3"
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${
            value ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
