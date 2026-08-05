"use client";

import RatingGauge from "./RatingGauge";

interface KpiCardsProps {
  avgRating: number;
  totalReviews: number;
  numberOfProducts: number;
}

export default function KpiCards({
  avgRating,
  totalReviews,
  numberOfProducts,
}: KpiCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-surface rounded-card shadow-card border border-line p-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-text-muted font-medium">
            Average rating
          </p>
          <p className="font-display text-4xl mt-2 tabular-nums text-ink">
            {avgRating.toFixed(2)}
            <span className="text-lg text-text-faint font-body"> / 5</span>
          </p>
        </div>
        <RatingGauge value={avgRating} />
      </div>

      <div className="bg-surface rounded-card shadow-card border border-line p-5">
        <p className="text-xs uppercase tracking-wider text-text-muted font-medium">
          Total reviews
        </p>
        <p className="font-display text-4xl mt-2 tabular-nums text-ink">
          {totalReviews.toLocaleString()}
        </p>
        <p className="text-sm text-text-faint mt-1">rows read from Daily Ratings</p>
      </div>

      <div className="bg-surface rounded-card shadow-card border border-line p-5">
        <p className="text-xs uppercase tracking-wider text-text-muted font-medium">
          Products
        </p>
        <p className="font-display text-4xl mt-2 tabular-nums text-ink">
          {numberOfProducts.toLocaleString()}
        </p>
        <p className="text-sm text-text-faint mt-1">distinct products rated</p>
      </div>
    </div>
  );
}
