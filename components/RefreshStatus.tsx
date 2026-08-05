"use client";

interface RefreshStatusProps {
  fetchedAt: string | null;
  loading: boolean;
  secondsUntilRefresh: number;
  onRefreshNow: () => void;
}

export default function RefreshStatus({
  fetchedAt,
  loading,
  secondsUntilRefresh,
  onRefreshNow,
}: RefreshStatusProps) {
  const lastUpdatedLabel = fetchedAt
    ? new Date(fetchedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "—";

  const minutes = Math.floor(secondsUntilRefresh / 60);
  const seconds = secondsUntilRefresh % 60;

  return (
    <div className="flex items-center gap-3 text-sm text-text-muted">
      <span className="inline-flex items-center gap-1.5">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            loading ? "bg-gold-300 animate-pulse" : "bg-primary"
          }`}
        />
        {loading ? "Refreshing…" : `Updated ${lastUpdatedLabel}`}
      </span>
      <span className="text-text-faint">
        next refresh in {minutes}:{seconds.toString().padStart(2, "0")}
      </span>
      <button
        onClick={onRefreshNow}
        className="text-primary hover:text-primary-dark font-medium underline underline-offset-2 decoration-line"
      >
        Refresh now
      </button>
    </div>
  );
}
