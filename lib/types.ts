// A single row from the "Daily Ratings" sheet.
// Expected columns (header row, any order, case-insensitive):
//   Date    - e.g. 2026-08-01
//   Time    - e.g. 14:30 (optional; kept as raw text)
//   Product - product name
//   Rating  - average rating for this row, e.g. 4.3
//   5★, 4★, 3★, 2★, 1★ - review counts at each star level for this row
export interface StarCounts {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
}

export interface DailyRatingRow {
  date: string; // ISO yyyy-mm-dd when parseable, otherwise raw text
  time: string; // raw text, "" if the sheet has no Time column/value
  product: string;
  rating: number; // average rating as given in the sheet (not recomputed)
  stars: StarCounts;
}

export interface SheetDataResponse {
  rows: DailyRatingRow[];
  fetchedAt: string; // ISO timestamp
  sheetTab: string;
}

export interface ProductSummary {
  product: string;
  avgRating: number;
  totalReviews: number;
  counts: StarCounts;
}

export interface DayTrendPoint {
  date: string;
  avgRating: number;
  totalReviews: number;
}
