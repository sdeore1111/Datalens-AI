"use client";

import { useState, useMemo } from "react";
import { ChevronUp, ChevronDown, Search } from "lucide-react";

interface DataTableProps {
  data: Record<string, unknown>[];
  columns: string[];
  columnTypes: Record<string, string>;
}

type SortDir = "asc" | "desc";

const PAGE_SIZE = 20;

export default function DataTable({ data, columns, columnTypes }: DataTableProps) {
  const [search, setSearch] = useState("");
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((row) =>
      columns.some((col) => String(row[col] ?? "").toLowerCase().includes(q))
    );
  }, [data, columns, search]);

  const sorted = useMemo(() => {
    if (!sortCol) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortCol];
      const bv = b[sortCol];
      if (av == null) return 1;
      if (bv == null) return -1;
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (col: string) => {
    if (sortCol === col) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortCol(col);
      setSortDir("asc");
    }
    setPage(1);
  };

  const typeColor: Record<string, string> = {
    integer: "text-blue-400",
    float: "text-violet-400",
    string: "text-zinc-400",
    datetime: "text-emerald-400",
    boolean: "text-amber-400",
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
            Data Preview
          </h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            {sorted.length.toLocaleString()} rows · {columns.length} columns
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="bg-zinc-800 border border-zinc-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500 w-48"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950">
              {columns.map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-4 py-3 text-left font-medium text-zinc-400 cursor-pointer hover:text-zinc-200 whitespace-nowrap select-none group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col}</span>
                    <span className={`text-[10px] ${typeColor[columnTypes[col]] ?? "text-zinc-600"}`}>
                      {columnTypes[col]}
                    </span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {sortCol === col ? (
                        sortDir === "asc" ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )
                      ) : (
                        <ChevronUp className="w-3 h-3 text-zinc-600" />
                      )}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((row, i) => (
              <tr
                key={i}
                className="border-b border-zinc-800/50 hover:bg-zinc-800/40 transition-colors"
              >
                {columns.map((col) => {
                  const val = row[col];
                  const isNum = columnTypes[col] === "integer" || columnTypes[col] === "float";
                  return (
                    <td
                      key={col}
                      className={`px-4 py-2.5 max-w-[200px] truncate ${
                        isNum ? "text-right font-mono text-zinc-300" : "text-zinc-400"
                      }`}
                    >
                      {val == null || val === "" ? (
                        <span className="text-zinc-700 italic">—</span>
                      ) : (
                        String(val)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-4 py-3 border-t border-zinc-800 flex items-center justify-between">
          <span className="text-xs text-zinc-500">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 text-xs rounded bg-zinc-800 border border-zinc-700 text-zinc-300 disabled:opacity-40 hover:bg-zinc-700 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 text-xs rounded bg-zinc-800 border border-zinc-700 text-zinc-300 disabled:opacity-40 hover:bg-zinc-700 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
