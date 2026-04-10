interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-3",
};

export function LoadingSpinner({
  size = "md",
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`rounded-full border-border border-t-primary animate-spin ${sizeMap[size]} ${className}`}
    />
  );
}

export function LoadingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-muted-foreground text-sm font-body">Loading…</p>
    </div>
  );
}

export function LoadingCard() {
  return (
    <div className="rounded-lg bg-card border border-border p-6 animate-pulse space-y-3">
      <div className="h-4 bg-muted rounded w-3/4" />
      <div className="h-3 bg-muted rounded w-full" />
      <div className="h-3 bg-muted rounded w-2/3" />
      <div className="h-8 bg-muted rounded-full w-1/3 mt-4" />
    </div>
  );
}
