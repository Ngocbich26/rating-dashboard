"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { DayTrendPoint } from "@/lib/types";

export default function TrendChart({ data }: { data: DayTrendPoint[] }) {
  return (
    <div className="bg-surface rounded-card shadow-card border border-line p-5 h-full">
      <h2 className="font-display text-xl text-ink">Rating trend</h2>
      <p className="text-sm text-text-faint mb-4">Average rating by day</p>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 4, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="#DCE1E6" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: "#5B6572" }}
            axisLine={{ stroke: "#DCE1E6" }}
            tickLine={false}
          />
          <YAxis
            domain={[1, 5]}
            tick={{ fontSize: 12, fill: "#5B6572" }}
            axisLine={{ stroke: "#DCE1E6" }}
            tickLine={false}
            width={30}
          />
          <Tooltip
            formatter={(value: number, name: string) =>
              name === "avgRating" ? [value.toFixed(2), "Avg rating"] : [value, "Reviews"]
            }
            labelFormatter={(label) => `Date: ${label}`}
            contentStyle={{
              borderRadius: 10,
              border: "1px solid #DCE1E6",
              fontSize: 13,
            }}
          />
          <Line
            type="monotone"
            dataKey="avgRating"
            stroke="#1E3A5F"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "#1E3A5F" }}
            activeDot={{ r: 5, fill: "#E8A33D" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
