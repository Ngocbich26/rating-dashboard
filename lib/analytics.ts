import type { DailyRatingRow, DayTrendPoint, ProductSummary, StarCounts } from "./types";

function emptyStarCounts(): StarCounts {
  return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
}

function sumStars(stars: StarCounts): number {
  return stars[1] + stars[2] + stars[3] + stars[4] + stars[5];
}

function addStars(a: StarCounts, b: StarCounts): StarCounts {
  return {
    1: a[1] + b[1],
    2: a[2] + b[2],
    3: a[3] + b[3],
    4: a[4] + b[4],
    5: a[5] + b[5],
  };
}

export function getProductList(rows: DailyRatingRow[]): string[] {
  return Array.from(new Set(rows.map((r) => r.product))).sort((a, b) =>
    a.localeCompare(b)
  );
}

// Reviews per row come from the star-count columns; a row's `rating` field
// is weighted by that row's review count when rolling up an average.
export function getOverallStats(rows: DailyRatingRow[]) {
  let weightedSum = 0;
  let totalReviews = 0;
  for (const row of rows) {
    const rowReviews = sumStars(row.stars);
    weightedSum += row.rating * rowReviews;
    totalReviews += rowReviews;
  }
  const avgRating = totalReviews ? weightedSum / totalReviews : 0;
  const numberOfProducts = getProductList(rows).length;
  return { avgRating, totalReviews, numberOfProducts };
}

export function getProductSummaries(rows: DailyRatingRow[]): ProductSummary[] {
  const byProduct = new Map<
    string,
    { weightedSum: number; totalReviews: number; counts: StarCounts }
  >();

  for (const row of rows) {
    const rowReviews = sumStars(row.stars);
    if (!byProduct.has(row.product)) {
      byProduct.set(row.product, {
        weightedSum: 0,
        totalReviews: 0,
        counts: emptyStarCounts(),
      });
    }
    const entry = byProduct.get(row.product)!;
    entry.weightedSum += row.rating * rowReviews;
    entry.totalReviews += rowReviews;
    entry.counts = addStars(entry.counts, row.stars);
  }

  const summaries: ProductSummary[] = Array.from(byProduct.entries()).map(
    ([product, entry]) => ({
      product,
      avgRating: entry.totalReviews ? entry.weightedSum / entry.totalReviews : 0,
      totalReviews: entry.totalReviews,
      counts: entry.counts,
    })
  );

  return summaries.sort((a, b) => b.avgRating - a.avgRating);
}

export function getTrendByDay(rows: DailyRatingRow[]): DayTrendPoint[] {
  const byDay = new Map<string, { weightedSum: number; totalReviews: number }>();

  for (const row of rows) {
    const rowReviews = sumStars(row.stars);
    if (!byDay.has(row.date)) {
      byDay.set(row.date, { weightedSum: 0, totalReviews: 0 });
    }
    const entry = byDay.get(row.date)!;
    entry.weightedSum += row.rating * rowReviews;
    entry.totalReviews += rowReviews;
  }

  const points: DayTrendPoint[] = Array.from(byDay.entries()).map(
    ([date, entry]) => ({
      date,
      avgRating: entry.totalReviews ? entry.weightedSum / entry.totalReviews : 0,
      totalReviews: entry.totalReviews,
    })
  );

  return points.sort((a, b) => a.date.localeCompare(b.date));
}

export function getDistribution(rows: DailyRatingRow[]) {
  const counts = rows.reduce((acc, row) => addStars(acc, row.stars), emptyStarCounts());
  return [1, 2, 3, 4, 5].map((star) => ({
    star: `${star}★`,
    count: counts[star as 1 | 2 | 3 | 4 | 5],
  }));
}
