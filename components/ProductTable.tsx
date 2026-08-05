"use client";

import type { DailyRatingRow } from "@/lib/types";

// Raw Ratings table: every row from the Google Sheet, exactly as it
// appears - no aggregation, no grouping by product, no computed totals.
// Sorted newest Date/Time first.
export default function ProductTable({ rows }: { rows: DailyRatingRow[] }) {
  const sorted = [...rows].sort((a, b) => {
    const aTime = new Date(`${a.date} ${a.time}`).getTime();
    const bTime = new Date(`${b.date} ${b.time}`).getTime();
    if (!Number.isNaN(aTime) && !Number.isNaN(bTime) && aTime !== bTime) {
      return bTime - aTime;
    }
    // Fallback if Date/Time text isn't directly parseable: compare as text.
    const dateCmp = b.date.localeCompare(a.date);
    if (dateCmp !== 0) return dateCmp;
    return b.time.localeCompare(a.time);
  });

  return (
    <div className="bg-surface rounded-card shadow-card border border-line overflow-hidden">
      <div className="px-5 pt-5 pb-3">
        <h2 className="font-display text-xl text-ink">Raw Ratings</h2>
        <p className="text-sm text-text-faint">
          Every row from the Daily Ratings sheet, exactly as entered — newest first
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-t border-line text-left text-text-muted uppercase text-xs tracking-wider">
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium text-right">Rating</th>
              <th className="px-4 py-3 font-medium text-right">5★</th>
              <th className="px-4 py-3 font-medium text-right">4★</th>
              <th className="px-4 py-3 font-medium text-right">3★</th>
              <th className="px-4 py-3 font-medium text-right">2★</th>
              <th className="px-4 py-3 font-medium text-right">1★</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r, i) => (
              <tr
                key={`${r.date}-${r.time}-${r.product}-${i}`}
                className="border-t border-line hover:bg-canvas/60 transition-colors"
              >
                <td className="px-5 py-3 text-text font-medium whitespace-nowrap">
                  {r.date}
                </td>
                <td className="px-4 py-3 text-text-muted whitespace-nowrap">
                  {r.time || "—"}
                </td>
                <td className="px-4 py-3 text-text font-medium">{r.product}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                  {r.rating.toFixed(1)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-text-muted">
                  {r.stars[5]}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-text-muted">
                  {r.stars[4]}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-text-muted">
                  {r.stars[3]}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-text-muted">
                  {r.stars[2]}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums text-text-muted">
                  {r.stars[1]}
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={9} className="px-5 py-8 text-center text-text-faint">
                  No rows match the current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
