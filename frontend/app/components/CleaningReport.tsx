"use client";

import { CleaningReport as Report } from "@/app/types";
import { CheckCircle, Trash2, Replace, AlertCircle } from "lucide-react";

interface Props {
  report: Report;
}

export default function CleaningReport({ report }: Props) {
  const missingCount = Object.values(report.missing_values_filled).reduce(
    (a, b) => a + b,
    0
  );
  const renameCount = Object.keys(report.column_renames).length;

  const items = [
    {
      icon: <CheckCircle className="w-4 h-4 text-emerald-400" />,
      label: "Rows cleaned",
      value: `${report.original_rows.toLocaleString()} → ${report.cleaned_rows.toLocaleString()}`,
    },
    {
      icon: <Trash2 className="w-4 h-4 text-red-400" />,
      label: "Duplicates removed",
      value: report.duplicates_removed.toLocaleString(),
    },
    {
      icon: <AlertCircle className="w-4 h-4 text-amber-400" />,
      label: "Missing values filled",
      value: missingCount.toLocaleString(),
    },
    {
      icon: <Replace className="w-4 h-4 text-blue-400" />,
      label: "Columns renamed",
      value: renameCount.toLocaleString(),
    },
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-zinc-300 mb-4 uppercase tracking-wider">
        Cleaning Report
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="bg-zinc-800/60 rounded-lg p-3 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              {item.icon}
              <span className="text-xs text-zinc-400">{item.label}</span>
            </div>
            <span className="text-lg font-bold text-zinc-100">{item.value}</span>
          </div>
        ))}
      </div>

      {renameCount > 0 && (
        <div className="mt-4">
          <p className="text-xs text-zinc-500 mb-2">Column renames:</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(report.column_renames).map(([from, to]) => (
              <span
                key={from}
                className="text-xs bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-zinc-300"
              >
                <span className="text-zinc-500">{from}</span>
                <span className="mx-1 text-zinc-600">→</span>
                <span className="text-blue-400">{to}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
