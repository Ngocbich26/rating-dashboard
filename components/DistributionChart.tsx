"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const RATING_COLORS = ["#B5533C", "#C97B3E", "#DDA23F", "#E8B94A", "#EFCB55"];

export default function DistributionChart({
  data,
}: {
  data: { star: string; count: number }[];
}) {
  return (
    <div className="bg-surface rounded-card shadow-card border border-line p-5 h-full">
      <h2 className="font-display text-xl text-ink">Rating distribution</h2>
      <p className="text-sm text-text-faint mb-4">Review count by star rating</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 4, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="#DCE1E6" vertical={false} />
          <XAxis
            dataKey="star"
            tick={{ fontSize: 12, fill: "#5B6572" }}
            axisLine={{ stroke: "#DCE1E6" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#5B6572" }}
            axisLine={{ stroke: "#DCE1E6" }}
            tickLine={false}
            width={30}
            allowDecimals={false}
          />
          <Tooltip
            formatter={(value: number) => [value, "Reviews"]}
            contentStyle={{
              borderRadius: 10,
              border: "1px solid #DCE1E6",
              fontSize: 13,
            }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={RATING_COLORS[i % RATING_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
