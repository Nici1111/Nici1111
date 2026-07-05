"use client";

import { useState } from "react";
import { Download, Loader2, Upload, X } from "lucide-react";
import { CSV_TEMPLATE } from "@/lib/sources/csv";

interface CsvImportModalProps {
  projectId: string;
  onClose: () => void;
  onImported: () => void;
}

export function CsvImportModal({ projectId, onClose, onImported }: CsvImportModalProps) {
  const [csv, setCsv] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleImport = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await fetch(`/api/projects/${projectId}/import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csv }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Import failed");

      setSuccess(`${data.itemsNew} new items imported from ${data.rowsParsed} rows`);
      onImported();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Import failed");
    } finally {
      setLoading(false);
    }
  };

  const handleFile = async (file: File) => {
    const text = await file.text();
    setCsv(text);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-card-border rounded-2xl max-w-2xl w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Upload className="w-5 h-5 text-accent" />
            Import CSV Feedback
          </h2>
          <button onClick={onClose} className="text-muted hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-muted mb-4">
          Import feedback from support exports, surveys, or any CSV with a{" "}
          <code className="text-accent">content</code> column.
        </p>

        <div className="flex gap-2 mb-4">
          <label className="flex-1 bg-background border border-card-border hover:border-accent/50 rounded-lg px-4 py-2 text-sm cursor-pointer text-center transition-colors">
            Choose file
            <input
              type="file"
              accept=".csv,.txt"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </label>
          <button
            type="button"
            onClick={() => setCsv(CSV_TEMPLATE)}
            className="bg-background border border-card-border hover:border-accent/50 rounded-lg px-4 py-2 text-sm flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            Template
          </button>
        </div>

        <textarea
          value={csv}
          onChange={(e) => setCsv(e.target.value)}
          placeholder="content,author,rating,date&#10;&quot;Love the app&quot;,user1,5,2026-06-01"
          rows={8}
          className="w-full bg-background border border-card-border rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none mb-4"
        />

        {error && (
          <div className="bg-danger/10 border border-danger/20 text-danger rounded-lg px-4 py-3 text-sm mb-4">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-success/10 border border-success/20 text-success rounded-lg px-4 py-3 text-sm mb-4">
            {success}
          </div>
        )}

        <button
          onClick={handleImport}
          disabled={loading || !csv.trim()}
          className="w-full bg-accent hover:bg-accent-hover disabled:opacity-50 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Importing & analyzing...
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              Import & Analyze
            </>
          )}
        </button>
      </div>
    </div>
  );
}
