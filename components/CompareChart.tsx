"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { ProductSummary } from "@/lib/types";

export default function CompareChart({ data }: { data: ProductSummary[] }) {
  const chartData = data.map((d) => ({
    product: d.product,
    avgRating: Number(d.avgRating.toFixed(2)),
    totalReviews: d.totalReviews,
  }));

  return (
    <div className="bg-surface rounded-card shadow-card border border-line p-5 h-full">
      <h2 className="font-display text-xl text-ink">Compare products</h2>
      <p className="text-sm text-text-faint mb-4">Average rating side by side</p>
      <ResponsiveContainer width="100%" height={Math.max(220, chartData.length * 42)}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 4, right: 24, left: 8, bottom: 0 }}
        >
          <CartesianGrid stroke="#DCE1E6" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 5]}
            tick={{ fontSize: 12, fill: "#5B6572" }}
            axisLine={{ stroke: "#DCE1E6" }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="product"
            tick={{ fontSize: 12, fill: "#1A2029" }}
            axisLine={{ stroke: "#DCE1E6" }}
            tickLine={false}
            width={120}
          />
          <Tooltip
            formatter={(value: number, name: string) =>
              name === "avgRating" ? [value.toFixed(2), "Avg rating"] : [value, "Reviews"]
            }
            contentStyle={{
              borderRadius: 10,
              border: "1px solid #DCE1E6",
              fontSize: 13,
            }}
          />
          <Bar dataKey="avgRating" fill="#1E3A5F" radius={[0, 6, 6, 0]} barSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
