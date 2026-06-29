"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ColumnStats } from "@/app/types";

interface ChartsProps {
  data: Record<string, unknown>[];
  columns: string[];
  columnTypes: Record<string, string>;
  numericColumns: string[];
  stats: Record<string, ColumnStats>;
}

const PALETTE = [
  "#3b82f6", "#8b5cf6", "#10b981", "#f59e0b",
  "#ef4444", "#06b6d4", "#ec4899", "#84cc16",
];

type ChartType = "bar" | "line" | "pie";

function aggregateForChart(
  data: Record<string, unknown>[],
  labelCol: string,
  valueCol: string,
  maxSlices = 10
): { name: string; value: number }[] {
  const map = new Map<string, number>();
  for (const row of data) {
    const key = String(row[labelCol] ?? "Unknown");
    const val = Number(row[valueCol] ?? 0);
    map.set(key, (map.get(key) ?? 0) + val);
  }
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxSlices)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }));
}

function StatsCard({ col, stats }: { col: string; stats: ColumnStats }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
        {col}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {(["min", "max", "mean", "median", "std"] as const).map((key) => (
          <div key={key} className="text-center">
            <p className="text-xs text-zinc-600 capitalize">{key}</p>
            <p className="text-sm font-mono font-semibold text-zinc-200">
              {stats[key].toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Charts({
  data,
  columns,
  columnTypes,
  numericColumns,
  stats,
}: ChartsProps) {
  const stringColumns = columns.filter(
    (c) => columnTypes[c] === "string" || columnTypes[c] === "datetime"
  );

  const [labelCol, setLabelCol] = useState(stringColumns[0] ?? "");
  const [valueCol, setValueCol] = useState(numericColumns[0] ?? "");
  const [chartType, setChartType] = useState<ChartType>("bar");

  const chartData = useMemo(() => {
    if (!labelCol || !valueCol) return [];
    return aggregateForChart(data, labelCol, valueCol);
  }, [data, labelCol, valueCol]);

  if (numericColumns.length === 0) return null;

  const selectClass =
    "bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-blue-500";

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div>
        <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-3">
          Statistical Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {numericColumns.slice(0, 6).map((col) => (
            <StatsCard key={col} col={col} stats={stats[col]} />
          ))}
        </div>
      </div>

      {/* Interactive Chart */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
            Data Visualization
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {/* Chart type toggle */}
            <div className="flex rounded-lg border border-zinc-700 overflow-hidden">
              {(["bar", "line", "pie"] as ChartType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setChartType(t)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors capitalize ${
                    chartType === t
                      ? "bg-blue-600 text-white"
                      : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {stringColumns.length > 0 && (
              <select
                value={labelCol}
                onChange={(e) => setLabelCol(e.target.value)}
                className={selectClass}
              >
                {stringColumns.map((c) => (
                  <option key={c} value={c}>
                    Group by: {c}
                  </option>
                ))}
              </select>
            )}

            <select
              value={valueCol}
              onChange={(e) => setValueCol(e.target.value)}
              className={selectClass}
            >
              {numericColumns.map((c) => (
                <option key={c} value={c}>
                  Value: {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {chartData.length === 0 ? (
          <p className="text-zinc-500 text-sm text-center py-10">
            No data to display for the selected combination.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            {chartType === "bar" ? (
              <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 40, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis tick={{ fill: "#71717a", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "8px" }}
                  labelStyle={{ color: "#e4e4e7" }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : chartType === "line" ? (
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 40, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#71717a", fontSize: 11 }}
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis tick={{ fill: "#71717a", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "8px" }}
                  labelStyle={{ color: "#e4e4e7" }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            ) : (
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={({ name, percent }) =>
                    `${name} (${((percent ?? 0) * 100).toFixed(1)}%)`
                  }
                  labelLine={{ stroke: "#52525b" }}
                >
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", borderRadius: "8px" }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
                <Legend
                  formatter={(v) => <span style={{ color: "#a1a1aa", fontSize: 12 }}>{v}</span>}
                />
              </PieChart>
            )}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
