"use client";

import { Insight, InsightType, InsightPriority } from "@/app/types";
import {
  TrendingUp,
  AlertTriangle,
  BarChart2,
  Lightbulb,
  PieChart,
  GitMerge,
  Loader2,
} from "lucide-react";

interface InsightCardsProps {
  insights: Insight[];
  isLoading: boolean;
  error?: string;
}

const typeConfig: Record<
  InsightType,
  { icon: React.ReactNode; color: string; bg: string; border: string }
> = {
  trend: {
    icon: <TrendingUp className="w-4 h-4" />,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  anomaly: {
    icon: <AlertTriangle className="w-4 h-4" />,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
  },
  summary: {
    icon: <BarChart2 className="w-4 h-4" />,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  recommendation: {
    icon: <Lightbulb className="w-4 h-4" />,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  distribution: {
    icon: <PieChart className="w-4 h-4" />,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  correlation: {
    icon: <GitMerge className="w-4 h-4" />,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
};

const priorityBadge: Record<InsightPriority, string> = {
  high: "bg-red-500/20 text-red-400 border border-red-500/30",
  medium: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  low: "bg-zinc-700/50 text-zinc-400 border border-zinc-600/30",
};

function InsightCard({ insight }: { insight: Insight }) {
  const config = typeConfig[insight.type] ?? typeConfig.summary;
  return (
    <div
      className={`bg-zinc-900 border ${config.border} rounded-xl p-5 flex flex-col gap-3 hover:border-opacity-60 transition-colors`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className={`flex items-center gap-2 ${config.color}`}>
          <div className={`${config.bg} rounded-md p-1.5`}>{config.icon}</div>
          <span className="text-xs font-semibold uppercase tracking-wider">
            {insight.type}
          </span>
        </div>
        <span
          className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${priorityBadge[insight.priority]}`}
        >
          {insight.priority}
        </span>
      </div>
      <h4 className="text-sm font-semibold text-zinc-100 leading-snug">
        {insight.title}
      </h4>
      <p className="text-xs text-zinc-400 leading-relaxed">{insight.insight}</p>
    </div>
  );
}

export default function InsightCards({
  insights,
  isLoading,
  error,
}: InsightCardsProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
        AI-Powered Insights
      </h3>

      {isLoading && (
        <div className="flex items-center gap-3 text-zinc-400 bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-8 justify-center">
          <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          <span className="text-sm">Claude is analyzing your data…</span>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-4">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {!isLoading && !error && insights.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((ins, i) => (
            <InsightCard key={i} insight={ins} />
          ))}
        </div>
      )}
    </div>
  );
}
