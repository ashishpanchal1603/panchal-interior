import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export interface PDFGenerationResult {
  blob: Blob;
  file: File;
  dataUrl: string;
}

/**
 * Generates a clean A4 PDF file from a DOM container element
 */
export async function generateEstimatePDF(
  element: HTMLElement,
  filename: string = "Estimate.pdf"
): Promise<PDFGenerationResult> {
  // Capture canvas with 2x scale for crisp, print-quality rendering
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
    windowWidth: element.scrollWidth,
  });

  const imgData = canvas.toDataURL("image/jpeg", 0.98);
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210; // A4 width in mm
  const pageHeight = 297; // A4 height in mm
  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // First page
  pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
  heightLeft -= pageHeight;

  // Add more pages if document height exceeds single A4 page
  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
    heightLeft -= pageHeight;
  }

  const blob = pdf.output("blob");
  const file = new File([blob], filename, { type: "application/pdf" });
  const dataUrl = pdf.output("datauristring");

  return { blob, file, dataUrl };
}

/**
 * Triggers direct browser download of the PDF file
 */
export async function downloadEstimatePDF(
  element: HTMLElement,
  filename: string = "Estimate.pdf"
): Promise<File> {
  const { blob, file } = await generateEstimatePDF(element, filename);
  const downloadUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = downloadUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(downloadUrl);
  return file;
}
