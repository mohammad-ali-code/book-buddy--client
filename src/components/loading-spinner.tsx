import { Loader2 } from "lucide-react";

type LoadingSpinnerProps = {
  label?: string;
  className?: string;
};

const LoadingSpinner = ({
  label = "Loading…",
  className,
}: LoadingSpinnerProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-60 flex-col items-center justify-center gap-3 ${className ?? ""}`}
    >
      <Loader2 className="size-8 animate-spin text-brand-accent" aria-hidden />
      <span className="text-sm font-semibold tracking-wide text-brand/70">
        {label}
      </span>
    </div>
  );
};

export { LoadingSpinner };
