# Ratings Dashboard

A Next.js 14 + Tailwind CSS + Recharts dashboard that reads rows directly
from a Google Sheet tab named **"Daily Ratings"** and displays KPIs, a
per-product table, and trend/distribution/comparison charts. It auto-refreshes
every 5 minutes.

## 1. Expected sheet format

The "Daily Ratings" tab should have a header row with these columns (order
doesn't matter, headers are matched case-insensitively):

| Date       | Time  | Product        | Rating | 5★ | 4★ | 3★ | 2★ | 1★ |
|------------|-------|-----------------|--------|----|----|----|----|----|
| 2026-08-01 | 09:15 | Wireless Mouse  | 4.30   | 12 | 5  | 2  | 1  | 0  |
| 2026-08-01 | 14:40 | USB-C Hub       | 3.80   | 6  | 4  | 3  | 1  | 1  |

- Each row represents a rollup (e.g. per day per product): `Rating` is the
  average rating for that row, and the `5★`–`1★` columns are the review
  counts at each star level for that row.
- Recognized headers: `Date`; `Time` (optional); `Product` / `Product Name`;
  `Rating` / `Avg Rating` / `Average Rating`; and the star columns, matched
  flexibly (`5★`, `5 ★`, `5*`, `5 star`, `5 stars` all work).
- `Date`, `Product`, `Rating`, and all five star-count columns are required;
  `Time` is optional — rows without it just show a blank Time cell.
- Total reviews, average ratings, and chart data are all derived from the
  star-count columns (weighted by each row's `Rating`), not recomputed from
  scratch — so they'll match whatever counts are in the sheet.
- The dashboard's detail table shows every column from the sheet, one row
  per sheet row, unaggregated.

If your column names differ, either rename them in the sheet or adjust the
`findColumnIndex` / `findStarColumnIndex` candidates in `lib/googleSheets.ts`.

## 2. Google Cloud setup (service account)

1. Create/select a project in Google Cloud Console.
2. Enable the Google Sheets API for that project.
3. Create a Service Account (IAM & Admin -> Service Accounts).
4. Create a JSON key for that service account and download it.
5. Share your Google Sheet with the service account's `client_email`
   (Viewer access is enough).
6. Copy the sheet ID from its URL:
   `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`

## 3. Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

```
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_SHEET_TAB=Daily Ratings
```

Never commit `.env.local` — it's already in `.gitignore`.

## 4. Install and run

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

For production:

```bash
npm run build
npm run start
```

## 5. How it works

- `lib/googleSheets.ts` authenticates with a service account and reads the
  whole "Daily Ratings" tab via `spreadsheets.values.get`.
- `app/api/sheet-data/route.ts` is a server-side API route that calls that
  function and returns normalized JSON — credentials never reach the browser.
- `app/page.tsx` fetches `/api/sheet-data` on load and every 5 minutes
  thereafter, computes KPIs/table/chart data with `lib/analytics.ts`, and
  re-renders.
- The product filter narrows every KPI, chart, and table row to a single
  product, or shows all products combined.

## 6. Deploying

Any Next.js host (Vercel, etc.) works — set the same four environment
variables in your hosting provider's dashboard.
