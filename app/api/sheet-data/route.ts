import { NextResponse } from "next/server";
import { fetchDailyRatings } from "@/lib/googleSheets";
import type { SheetDataResponse } from "@/lib/types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const { rows, sheetTab } = await fetchDailyRatings();
    const body: SheetDataResponse = {
      rows,
      sheetTab,
      fetchedAt: new Date().toISOString(),
    };
    return NextResponse.json(body);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to load "Daily Ratings" from Google Sheets: ${message}` },
      { status: 500 }
    );
  }
}
