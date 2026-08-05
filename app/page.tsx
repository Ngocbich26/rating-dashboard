"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import KpiCards from "@/components/KpiCards";
import ProductFilter from "@/components/ProductFilter";
import ProductTable from "@/components/ProductTable";
import TrendChart from "@/components/TrendChart";
import DistributionChart from "@/components/DistributionChart";
import CompareChart from "@/components/CompareChart";
import RefreshStatus from "@/components/RefreshStatus";
import {
  getDistribution,
  getOverallStats,
  getProductList,
  getProductSummaries,
  getTrendByDay,
} from "@/lib/analytics";
import type { DailyRatingRow, SheetDataResponse } from "@/lib/types";

const REFRESH_INTERVAL_SECONDS = 5 * 60;

export default function DashboardPage() {
  const [rows, setRows] = useState<DailyRatingRow[]>([]);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState(
    REFRESH_INTERVAL_SECONDS
  );

  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/sheet-data", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to load sheet data");
      }
      const data = json as SheetDataResponse;
      setRows(data.rows);
      setFetchedAt(data.fetchedAt);
      setSecondsUntilRefresh(REFRESH_INTERVAL_SECONDS);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    countdownRef.current = setInterval(() => {
      setSecondsUntilRefresh((prev) => {
        if (prev <= 1) {
          loadData();
          return REFRESH_INTERVAL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [loadData]);

  const filteredRows = useMemo(() => {
    if (selectedProduct === "all") return rows;
    return rows.filter((r) => r.product === selectedProduct);
  }, [rows, selectedProduct]);

  const products = useMemo(() => getProductList(rows), [rows]);
  const overall = useMemo(() => getOverallStats(filteredRows), [filteredRows]);
  const productSummaries = useMemo(
    () => getProductSummaries(filteredRows),
    [filteredRows]
  );
  const trend = useMemo(() => getTrendByDay(filteredRows), [filteredRows]);
  const distribution = useMemo(
    () => getDistribution(filteredRows),
    [filteredRows]
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-1">
            Daily Ratings
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-ink">
            Ratings dashboard
          </h1>
          <p className="text-text-muted mt-1">
            Live view of customer ratings, sourced directly from Google Sheets.
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-2">
          <RefreshStatus
            fetchedAt={fetchedAt}
            loading={loading}
            secondsUntilRefresh={secondsUntilRefresh}
            onRefreshNow={loadData}
          />
          <ProductFilter
            products={products}
            selected={selectedProduct}
            onChange={setSelectedProduct}
          />
        </div>
      </header>

      {error && (
        <div className="mb-6 rounded-card border border-rating-1/30 bg-rating-1/5 px-5 py-4 text-sm text-rating-1">
          <p className="font-medium">Couldn&apos;t load the sheet.</p>
          <p className="mt-1 text-text-muted">{error}</p>
        </div>
      )}

      {!error && rows.length === 0 && !loading && (
        <div className="mb-6 rounded-card border border-line bg-surface px-5 py-8 text-center text-text-faint">
          No rows found yet in the &quot;Daily Ratings&quot; sheet.
        </div>
      )}

      <div className="flex flex-col gap-6">
        <KpiCards
          avgRating={overall.avgRating}
          totalReviews={overall.totalReviews}
          numberOfProducts={overall.numberOfProducts}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart data={trend} />
          <DistributionChart data={distribution} />
        </div>

        <CompareChart data={productSummaries} />

        <ProductTable rows={filteredRows} />
      </div>

      <footer className="mt-10 text-center text-xs text-text-faint">
        Auto-refreshes every 5 minutes · Data source: Google Sheets tab
        &quot;Daily Ratings&quot;
      </footer>
    </main>
  );
}
