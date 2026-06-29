"use client";

import { useCallback, useState } from "react";
import { UploadCloud, FileSpreadsheet, X } from "lucide-react";

interface FileUploadProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
}

export default function FileUpload({ onUpload, isLoading }: FileUploadProps) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (!["csv", "xlsx", "xls"].includes(ext ?? "")) {
        alert("Only CSV and Excel files are supported.");
        return;
      }
      setSelectedFile(file);
      onUpload(file);
    },
    [onUpload]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`
          flex flex-col items-center justify-center w-full h-52 border-2 border-dashed rounded-xl
          cursor-pointer transition-all duration-200
          ${dragOver
            ? "border-blue-500 bg-blue-500/10"
            : "border-zinc-700 bg-zinc-900 hover:border-zinc-500 hover:bg-zinc-800/60"
          }
          ${isLoading ? "pointer-events-none opacity-50" : ""}
        `}
      >
        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={onInputChange}
          disabled={isLoading}
        />

        {selectedFile && !isLoading ? (
          <div className="flex flex-col items-center gap-2 text-center px-4">
            <FileSpreadsheet className="w-10 h-10 text-blue-400" />
            <p className="text-sm font-medium text-zinc-200">{selectedFile.name}</p>
            <p className="text-xs text-zinc-500">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </p>
            <button
              onClick={(e) => {
                e.preventDefault();
                setSelectedFile(null);
              }}
              className="mt-1 flex items-center gap-1 text-xs text-zinc-400 hover:text-red-400 transition-colors"
            >
              <X className="w-3 h-3" /> Remove
            </button>
          </div>
        ) : isLoading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-zinc-400">Processing your data…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center px-6">
            <UploadCloud className="w-10 h-10 text-zinc-500" />
            <div>
              <p className="text-sm font-medium text-zinc-300">
                Drag & drop your file here
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                or <span className="text-blue-400 underline">browse</span> to upload
              </p>
            </div>
            <p className="text-xs text-zinc-600">CSV, XLSX, XLS · Max 20 MB</p>
          </div>
        )}
      </label>
    </div>
  );
}
