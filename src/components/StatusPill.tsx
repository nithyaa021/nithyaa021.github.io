import { cx } from "../lib/cx";

type StatusPillProps = {
  label: string;
  className?: string;
};

export function StatusPill({ label, className }: StatusPillProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-inksoft",
        className,
      )}
    >
      <span className="status-dot text-accent">
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      {label}
    </span>
  );
}
