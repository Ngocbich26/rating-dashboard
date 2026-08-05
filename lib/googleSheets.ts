import { google } from "googleapis";
import type { DailyRatingRow, StarCounts } from "./types";

const DEFAULT_TAB = "Daily Ratings";

function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!email || !rawKey) {
    throw new Error(
      "Missing GOOGLE_SERVICE_ACCOUNT_EMAIL or GOOGLE_PRIVATE_KEY environment variables."
    );
  }

  // Env vars store the key with literal \n escape sequences; convert them
  // back into real newlines for the JWT signer.
  const privateKey = rawKey.replace(/\\n/g, "\n");

  return new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
}

function normalizeHeader(header: string[]): string[] {
  return header.map((h) => h.trim().toLowerCase());
}

function findColumnIndex(normalizedHeader: string[], candidates: string[]): number {
  for (const candidate of candidates) {
    const idx = normalizedHeader.indexOf(candidate);
    if (idx !== -1) return idx;
  }
  return -1;
}

// Matches "5★", "5 ★", "5*", "5 star", "5 stars", "5star" etc. for a given
// star level, so small formatting differences in the sheet header don't
// break the parser.
function findStarColumnIndex(normalizedHeader: string[], star: number): number {
  const candidates = [
    `${star}★`,
    `${star} ★`,
    `${star}star`,
    `${star} star`,
    `${star}stars`,
    `${star} stars`,
    `${star}*`,
    `${star} *`,
  ];
  return findColumnIndex(normalizedHeader, candidates);
}

/**
 * Fetches every row from the "Daily Ratings" tab and normalizes it into
 * DailyRatingRow objects, preserving every column: Date, Time, Product,
 * Rating, and the 5★-1★ star-count columns. Rows missing a date, product,
 * or a valid rating are skipped rather than crashing the whole request;
 * missing star-count cells default to 0, and a missing Time column/value
 * defaults to an empty string.
 */
export async function fetchDailyRatings(): Promise<{
  rows: DailyRatingRow[];
  sheetTab: string;
}> {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) {
    throw new Error("Missing GOOGLE_SHEET_ID environment variable.");
  }
  const sheetTab = process.env.GOOGLE_SHEET_TAB || DEFAULT_TAB;

  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  const range = `${sheetTab}`;
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range,
  });

  const values = res.data.values || [];
  if (values.length === 0) {
    return { rows: [], sheetTab };
  }

  const header = values[0] as string[];
  const normalizedHeader = normalizeHeader(header);

  const dateIdx = findColumnIndex(normalizedHeader, ["date"]);
  const timeIdx = findColumnIndex(normalizedHeader, ["time"]);
  const productIdx = findColumnIndex(normalizedHeader, ["product", "product name"]);
  const ratingIdx = findColumnIndex(normalizedHeader, ["rating", "avg rating", "average rating"]);
  const starIdx: Record<1 | 2 | 3 | 4 | 5, number> = {
    5: findStarColumnIndex(normalizedHeader, 5),
    4: findStarColumnIndex(normalizedHeader, 4),
    3: findStarColumnIndex(normalizedHeader, 3),
    2: findStarColumnIndex(normalizedHeader, 2),
    1: findStarColumnIndex(normalizedHeader, 1),
  };

  const missingRequired: string[] = [];
  if (dateIdx === -1) missingRequired.push("Date");
  if (productIdx === -1) missingRequired.push("Product");
  if (ratingIdx === -1) missingRequired.push("Rating");
  for (const star of [5, 4, 3, 2, 1] as const) {
    if (starIdx[star] === -1) missingRequired.push(`${star}★`);
  }

  if (missingRequired.length > 0) {
    throw new Error(
      `Could not find required column(s) in "${sheetTab}": ${missingRequired.join(
        ", "
      )}. Found headers: ${header.join(", ")}`
    );
  }
  // Time is supported but optional - the sheet is still valid without it.

  const rows: DailyRatingRow[] = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (!row || row.length === 0) continue;

    const rawDate = (row[dateIdx] ?? "").toString().trim();
    const rawProduct = (row[productIdx] ?? "").toString().trim();
    const rawRating = (row[ratingIdx] ?? "").toString().trim();
    const rawTime = timeIdx !== -1 ? (row[timeIdx] ?? "").toString().trim() : "";

    if (!rawDate || !rawProduct || !rawRating) continue;

    const rating = Number(rawRating);
    if (!Number.isFinite(rating)) continue;

    // Keep Date and Time exactly as they appear in the sheet - no reformatting.
    const stars: StarCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const star of [5, 4, 3, 2, 1] as const) {
      const rawCount = (row[starIdx[star]] ?? "").toString().trim();
      const count = Number(rawCount);
      stars[star] = Number.isFinite(count) && count > 0 ? Math.round(count) : 0;
    }

    rows.push({
      date: rawDate,
      time: rawTime,
      product: rawProduct,
      rating,
      stars,
    });
  }

  return { rows, sheetTab };
}
