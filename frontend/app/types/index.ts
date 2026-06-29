export interface CleaningReport {
  original_rows: number;
  original_cols: number;
  cleaned_rows: number;
  cleaned_cols: number;
  duplicates_removed: number;
  missing_values_filled: Record<string, number>;
  column_renames: Record<string, string>;
}

export interface ColumnStats {
  min: number;
  max: number;
  mean: number;
  std: number;
  median: number;
}

export interface UploadResult {
  data: Record<string, unknown>[];
  columns: string[];
  column_types: Record<string, string>;
  numeric_columns: string[];
  stats: Record<string, ColumnStats>;
  cleaning_report: CleaningReport;
}

export type InsightType =
  | "trend"
  | "anomaly"
  | "summary"
  | "recommendation"
  | "distribution"
  | "correlation";

export type InsightPriority = "high" | "medium" | "low";

export interface Insight {
  title: string;
  insight: string;
  type: InsightType;
  priority: InsightPriority;
}
