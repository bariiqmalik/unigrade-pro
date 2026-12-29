"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { exportToPDF, type PDFExportOptions } from "@/lib/pdf-export";

interface ExportPDFButtonProps {
  targetId: string;
  filename: string;
  options: PDFExportOptions;
  className?: string;
}

export function ExportPDFButton({
  targetId,
  filename,
  options,
  className = "",
}: ExportPDFButtonProps) {
  const [exporting, setExporting] = useState(false);

  async function handleExport() {
    setExporting(true);
    try {
      await exportToPDF(targetId, filename, options);
    } catch (err) {
      console.error("Failed to export PDF:", err);
    } finally {
      setExporting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={exporting}
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-foreground px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-secondary transition-all disabled:opacity-50 ${className}`}
    >
      <Download className="h-3.5 w-3.5" />
      {exporting ? "Exporting..." : "Export PDF"}
    </button>
  );
}
