"use client";

import { useState, useCallback } from "react";
import { Database, ExternalLink, Sparkles } from "lucide-react";
import FileUpload from "@/app/components/FileUpload";
import CleaningReport from "@/app/components/CleaningReport";
import DataTable from "@/app/components/DataTable";
import Charts from "@/app/components/Charts";
import InsightCards from "@/app/components/InsightCards";
import { uploadFile, fetchInsights } from "@/app/lib/api";
import { UploadResult, Insight } from "@/app/types";

export default function Home() {
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isInsighting, setIsInsighting] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [insightError, setInsightError] = useState<string | null>(null);

  const handleUpload = useCallback(async (file: File) => {
    setIsUploading(true);
    setUploadError(null);
    setUploadResult(null);
    setInsights([]);
    setInsightError(null);

    try {
      const result = await uploadFile(file);
      setUploadResult(result);

      setIsInsighting(true);
      try {
        const ins = await fetchInsights(result);
        setInsights(ins);
      } catch (e) {
        setInsightError(e instanceof Error ? e.message : "Failed to fetch insights.");
      } finally {
        setIsInsighting(false);
      }
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setIsUploading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Database className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-zinc-100 leading-none">DataLens AI</h1>
              <p className="text-xs text-zinc-500 mt-0.5">Enterprise Data Intelligence Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3 h-3 text-blue-400" />
              Powered by Claude
            </span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {!uploadResult && (
          <div className="text-center py-8 space-y-3">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium px-3 py-1.5 rounded-full mb-2">
              <Sparkles className="w-3 h-3" />
              AI-Powered Data Analysis
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
              Upload. Clean. Understand.
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Drop any messy CSV or Excel file. DataLens automatically cleans it,
              visualizes key metrics, and delivers AI-powered business insights in seconds.
            </p>
          </div>
        )}

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
              {uploadResult ? "Upload New Dataset" : "Upload Dataset"}
            </h3>
            {uploadResult && (
              <button
                onClick={() => {
                  setUploadResult(null);
                  setInsights([]);
                  setUploadError(null);
                  setInsightError(null);
                }}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Reset dashboard
              </button>
            )}
          </div>
          <FileUpload onUpload={handleUpload} isLoading={isUploading} />
          {uploadError && (
            <p className="mt-3 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
              {uploadError}
            </p>
          )}
        </div>

        {uploadResult && (
          <>
            <CleaningReport report={uploadResult.cleaning_report} />
            <InsightCards insights={insights} isLoading={isInsighting} error={insightError ?? undefined} />
            <Charts
              data={uploadResult.data}
              columns={uploadResult.columns}
              columnTypes={uploadResult.column_types}
              numericColumns={uploadResult.numeric_columns}
              stats={uploadResult.stats}
            />
            <DataTable
              data={uploadResult.data}
              columns={uploadResult.columns}
              columnTypes={uploadResult.column_types}
            />
          </>
        )}
      </main>

      <footer className="border-t border-zinc-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-zinc-600">DataLens AI — Enterprise Data Intelligence Platform</p>
          <p className="text-xs text-zinc-700">Built with Next.js · FastAPI · Claude · Recharts</p>
        </div>
      </footer>
    </div>
  );
}
