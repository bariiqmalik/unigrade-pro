import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export interface PDFExportOptions {
  title?: string;
  formula?: string;
  gradingRules?: string;
  inputs?: { label: string; value: string }[];
}

export async function exportToPDF(
  elementId: string,
  filename: string = "unigrade-result",
  options: PDFExportOptions = {}
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
  });

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const contentWidth = pageWidth - margin * 2;

  let yPosition = margin;

  // Header
  pdf.setFontSize(18);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(79, 70, 229);
  pdf.text(options.title ? `UniGrade Pro — ${options.title}` : "UniGrade Pro", margin, yPosition + 6);

  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(100, 116, 139);
  pdf.text(
    `Generated: ${new Date().toLocaleDateString("en-IN", { dateStyle: "long" })}  |  Self-calculated, not an official transcript`,
    margin,
    yPosition + 12
  );
  yPosition += 18;

  // Optional metadata (formula, grading rules, inputs)
  if (options.formula || options.gradingRules || (options.inputs && options.inputs.length > 0)) {
    pdf.setFontSize(9);
    pdf.setTextColor(51, 65, 85);
    if (options.formula) {
      pdf.text(`Formula: ${options.formula}`, margin, yPosition);
      yPosition += 5;
    }
    if (options.gradingRules) {
      pdf.text(`Grading rules: ${options.gradingRules}`, margin, yPosition);
      yPosition += 5;
    }
    if (options.inputs && options.inputs.length > 0) {
      const summary = options.inputs.map((i) => `${i.label}: ${i.value}`).join("  |  ");
      const lines = pdf.splitTextToSize(`Inputs: ${summary}`, contentWidth);
      pdf.text(lines, margin, yPosition);
      yPosition += lines.length * 4.5 + 3;
    }
  }

  // Properly slice the canvas into page-sized strips for multi-page PDFs
  const pxPerMm = canvas.width / contentWidth;
  let sourceY = 0;
  let pageIndex = 0;

  while (sourceY < canvas.height) {
    if (pageIndex > 0) {
      pdf.addPage();
      yPosition = margin;
    }

    const availableHeightMm = pageHeight - yPosition - 12;
    const sliceHeightPx = Math.min(
      canvas.height - sourceY,
      Math.max(1, Math.floor(availableHeightMm * pxPerMm))
    );
    const sliceHeightMm = sliceHeightPx / pxPerMm;

    const sliceCanvas = document.createElement("canvas");
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = sliceHeightPx;
    const ctx = sliceCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      ctx.drawImage(
        canvas,
        0,
        sourceY,
        canvas.width,
        sliceHeightPx,
        0,
        0,
        canvas.width,
        sliceHeightPx
      );
      const sliceData = sliceCanvas.toDataURL("image/png");
      pdf.addImage(sliceData, "PNG", margin, yPosition, contentWidth, sliceHeightMm, undefined, "FAST");
    }

    sourceY += sliceHeightPx;
    pageIndex++;
  }

  // Footer on every page
  const totalPages = pdf.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setTextColor(148, 163, 184);
    pdf.text(
      `Self-calculated, not an official transcript • UniGrade Pro • Page ${i} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 5,
      { align: "center" }
    );
  }

  pdf.save(`${filename}-${Date.now()}.pdf`);
}
