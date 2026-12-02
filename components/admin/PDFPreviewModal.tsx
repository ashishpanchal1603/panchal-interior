"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Printer,
  Globe,
  MessageSquare,
  Sofa,
  Edit,
  Ruler,
  Download,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Estimate, CompanyDetails } from "@/lib/admin";
import { getBilingualItemName } from "@/lib/bilingual";
import { generateEstimatePDF } from "@/lib/pdfGenerator";

interface PDFPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  estimate: Estimate;
  companyDetails: CompanyDetails;
}

const translations = {
  en: {
    estimate: "ESTIMATE PROPOSAL",
    estimateNumber: "Estimate Number",
    date: "Date",
    customerDetails: "Customer Information",
    customerName: "Customer Name",
    mobileNumber: "Mobile Number",
    siteAddress: "Site Address",
    estimateType: "Estimate Type",
    withMaterial: "With Material",
    labourWork: "Labour Work",
    itemName: "Item Description",
    unit: "Unit",
    quantity: "Qty",
    rate: "Rate",
    amount: "Amount",
    subtotal: "Subtotal",
    discount: "Discount",
    gst: "GST",
    grandTotal: "Grand Total",
    terms: "Terms & Conditions",
    signature: "Authorized Signature",
    footerMsg: "Thank you for choosing Panchal Interior. We design your dreams into reality.",
    notes: "Special Notes / Comments",
    whatsappMsg: "Share via WhatsApp",
    downloadPDF: "Download PDF",
    printPDF: "Print",
    dimensions: "Dimensions",
    generating: "Preparing PDF...",
  },
  gu: {
    estimate: "અંદાજ પત્ર (ESTIMATE)",
    estimateNumber: "અંદાજ નંબર",
    date: "તારીખ",
    customerDetails: "ગ્રાહકની વિગતો",
    customerName: "ગ્રાહકનું નામ",
    mobileNumber: "મોબાઈલ નંબર",
    siteAddress: "સાઈટ સરનામું",
    estimateType: "કામનો પ્રકાર",
    withMaterial: "મટીરીયલ સાથે",
    labourWork: "મજૂરી કામ (લેબર વર્ક)",
    itemName: "વસ્તુ/કામનું નામ",
    unit: "યુનિટ",
    quantity: "નંગ / માપ",
    rate: "ભાવ (દરો)",
    amount: "રકમ",
    subtotal: "પેટા સરવાળો",
    discount: "વળતર (ડિસ્કાઉન્ટ)",
    grandTotal: "કુલ રકમ",
    terms: "નિયમો અને શરતો",
    signature: "અધિકૃત સહી",
    footerMsg: "પંચાલ ઈન્ટીરીયર સ્ટુડિયો પસંદ કરવા બદલ આભાર. અમે તમારા સપનાના ઘરને સાકાર કરીએ છીએ.",
    notes: "ખાસ નોંધ / વિગતો",
    whatsappMsg: "વોટ્સએપ શેર",
    downloadPDF: "પીડીએફ ડાઉનલોડ",
    printPDF: "પ્રિન્ટ",
    dimensions: "માપ (Dimensions)",
    generating: "પીડીએફ તૈયાર થાય છે...",
  },
};

export default function PDFPreviewModal({
  isOpen,
  onClose,
  estimate,
  companyDetails,
}: PDFPreviewModalProps) {
  const router = useRouter();
  const [lang, setLang] = useState<"en" | "gu">(estimate?.language || "en");
  const [showDimensions, setShowDimensions] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const t = translations[lang];
  const typeLabel =
    estimate?.estimateType === "material" ? t.withMaterial : t.labourWork;

  const displayedGrandTotal = Math.round(
    (estimate?.subtotal || 0) * (1 - (estimate?.discount || 0) / 100)
  );

  const showNotificationMsg = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!printAreaRef.current || isDownloading) return;
    try {
      setIsDownloading(true);
      const filename = `Estimate_${estimate.estimateNumber}.pdf`;
      const { blob } = await generateEstimatePDF(printAreaRef.current, filename);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showNotificationMsg("✅ PDF downloaded successfully!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  const handleWhatsAppShare = async () => {
    if (isSharing) return;

    try {
      setIsSharing(true);

      const formattedTotal = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(displayedGrandTotal);

      // Construct live proposal link
      const origin =
        typeof window !== "undefined" && window.location.origin
          ? window.location.origin
          : process.env.NEXT_PUBLIC_SITE_URL || "https://panchal-interior.vercel.app";
      const proposalUrl = `${origin}/estimate/${encodeURIComponent(estimate.estimateNumber)}`;

      const shareText =
        `Dear *${estimate.customerName}*,\n\n` +
        `Greetings from *Panchal Interior*! \n\n` +
        `Please find the Estimate details for your project:\n\n` +
        `*Estimate No*: ${estimate.estimateNumber}\n` +
        `*Date*: ${estimate.date}\n` +
        `*Type*: ${estimate.estimateType === "material" ? "With Material" : "Labour Work"}\n` +
        `*Grand Total*: ${formattedTotal}\n\n` +
        `📄 *View / Download Official PDF Proposal:*\n${proposalUrl}\n\n` +
        `We look forward to creating something beautiful for your space.\n\n` +
        `Thank you for choosing Panchal Interior.`;

      const cleanPhone = estimate.customerPhone.trim().replace(/\D/g, "");
      const finalPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

      // Generate PDF File
      let pdfFile: File | null = null;
      if (printAreaRef.current) {
        try {
          const { file } = await generateEstimatePDF(
            printAreaRef.current,
            `Estimate_${estimate.estimateNumber}.pdf`
          );
          pdfFile = file;
        } catch (pdfErr) {
          console.warn("Could not generate PDF file for WebShare:", pdfErr);
        }
      }

      // Check for native OS / Mobile Web Share API support with files
      if (
        pdfFile &&
        typeof navigator !== "undefined" &&
        navigator.canShare &&
        navigator.canShare({ files: [pdfFile] })
      ) {
        try {
          await navigator.share({
            files: [pdfFile],
            title: `Estimate ${estimate.estimateNumber} - Panchal Interior`,
            text: shareText,
          });
          showNotificationMsg("✅ Shared PDF proposal to WhatsApp successfully!");
          return;
        } catch (shareErr) {
          if ((shareErr as Error).name === "AbortError") {
            return; // User cancelled share sheet
          }
          console.warn("Web Share API failed, switching to WhatsApp Web URL:", shareErr);
        }
      }

      // Fallback for Desktop WhatsApp Web / Browsers without WebShare file support:
      // 1. Trigger PDF download so the user has the file ready to attach
      if (pdfFile) {
        const downloadUrl = URL.createObjectURL(pdfFile);
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `Estimate_${estimate.estimateNumber}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(downloadUrl);
      }

      // 2. Open WhatsApp chat with the customer containing the summary & direct proposal link
      const encodedText = encodeURIComponent(shareText);
      window.open(`https://wa.me/${finalPhone}?text=${encodedText}`, "_blank");

      showNotificationMsg(
        "✅ PDF proposal downloaded and WhatsApp opened with live proposal link!"
      );
    } catch (err) {
      console.error("WhatsApp share error:", err);
    } finally {
      setIsSharing(false);
    }
  };

  if (!isOpen || !estimate) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-2 sm:p-4 print-modal-container">
      {/* 1. Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-stone-900/60 dark:bg-black/80 backdrop-blur-sm transition-opacity print:hidden"
      />

      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-5 z-[60] bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-bold border border-stone-700 animate-fade-in-up">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* 2. Modal Body */}
      <div className="relative bg-stone-50 dark:bg-stone-900 w-full h-full max-h-dvh sm:h-[92dvh] sm:max-w-5xl sm:rounded-2xl shadow-2xl border-t sm:border border-stone-200/80 dark:border-stone-800/80 overflow-hidden flex flex-col z-50 print:h-auto print:w-full print:border-none print:shadow-none print:bg-white print:rounded-none print:static print:overflow-visible">
        {/* Modal Top Actions Toolbar (Hidden on print) */}
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-stone-200/60 dark:border-stone-800/80 gap-2 sm:gap-3 print:hidden bg-white dark:bg-stone-900">
          <div className="flex items-center gap-2">
            <span className="font-outfit text-sm font-bold text-stone-900 dark:text-white">
              Estimate Preview: {estimate.estimateNumber}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {/* Toggle dimensions button */}
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              className={`flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 border rounded-xl text-xs font-bold transition cursor-pointer select-none active:scale-[0.98] ${
                showDimensions
                  ? "bg-primary text-white border-primary hover:bg-primary-hover shadow-sm"
                  : "bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-primary"
              }`}
              title={showDimensions ? "Hide Dimensions" : "Show Dimensions"}
            >
              <Ruler
                className={`h-4 w-4 shrink-0 ${
                  showDimensions ? "text-white" : "text-primary"
                }`}
              />
              <span className="hidden sm:inline">
                {showDimensions ? "Hide Dimensions" : t.dimensions}
              </span>
            </button>

            {/* Edit button */}
            <button
              onClick={() => {
                router.push(`/admin/estimates/edit/${estimate.id}`);
              }}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition cursor-pointer select-none active:scale-[0.98] shadow-sm"
              title="Edit Estimate"
            >
              <Edit className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Edit</span>
            </button>

            {/* Language toggle selector */}
            <button
              onClick={() => setLang(lang === "en" ? "gu" : "en")}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-xs font-bold text-stone-700 dark:text-stone-300 hover:border-primary transition cursor-pointer select-none active:scale-[0.98]"
              title={lang === "en" ? "Change to Gujarati" : "Change to English"}
            >
              <Globe className="h-4 w-4 text-primary shrink-0" />
              <span className="hidden sm:inline">
                {lang === "en" ? "ગુજરાતી" : "English"}
              </span>
            </button>

            {/* Download PDF Button */}
            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 bg-stone-800 hover:bg-black text-white rounded-xl text-xs font-bold transition cursor-pointer select-none active:scale-[0.98] shadow-sm disabled:opacity-70"
              title="Download PDF"
            >
              {isDownloading ? (
                <Loader2 className="h-4 w-4 animate-spin shrink-0 text-amber-400" />
              ) : (
                <Download className="h-4 w-4 shrink-0 text-amber-400" />
              )}
              <span className="hidden sm:inline">{t.downloadPDF}</span>
            </button>

            {/* WhatsApp button */}
            <button
              onClick={handleWhatsAppShare}
              disabled={isSharing}
              className="flex items-center gap-1.5 p-2 sm:px-3.5 sm:py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition cursor-pointer select-none active:scale-[0.98] shadow-sm disabled:opacity-70"
              title="Share via WhatsApp"
            >
              {isSharing ? (
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
              ) : (
                <MessageSquare className="h-4 w-4 shrink-0" />
              )}
              <span className="hidden sm:inline">
                {isSharing ? t.generating : t.whatsappMsg}
              </span>
            </button>

            {/* Print button */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold transition cursor-pointer select-none active:scale-[0.98] shadow-sm"
              title="Print Proposal"
            >
              <Printer className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t.printPDF}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition cursor-pointer ml-0.5 sm:ml-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3. SCROLLABLE ESTIMATE PREVIEW CONTAINER */}
        <div className="min-h-0 flex-grow overflow-y-auto p-2 sm:p-6 bg-stone-100/60 dark:bg-stone-950 text-stone-900 print:overflow-visible print:p-0 print:bg-white">
          {/* Printable Page Structure */}
          <div
            ref={printAreaRef}
            id="estimate-proposal-card"
            className="max-w-4xl mx-auto space-y-6 bg-white p-3 sm:p-6 lg:p-8 wrap-anywhere rounded-2xl shadow-lg border border-stone-200/80 print:w-full print:max-w-none print:shadow-none print:border-none print:p-0"
          >
            {/* Header Block: Logo & Invoice details */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b-2 border-stone-200/80 pb-6">
              {/* Company Logo/Name info */}
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shrink-0">
                  <Sofa className="h-6.5 w-6.5" />
                </div>
                <div>
                  <h1 className="font-outfit text-2xl font-black uppercase tracking-normal text-stone-900 leading-none">
                    {companyDetails.name}
                  </h1>
                  <span className="block text-[9px] uppercase tracking-widest text-primary font-bold mt-1">
                    Furniture & Turnkey Solutions
                  </span>
                </div>
              </div>

              {/* Estimate Title & Number metadata */}
              <div className="text-left sm:text-right font-sans">
                <h2 className="font-outfit text-xl font-bold tracking-wider text-primary">
                  {t.estimate}
                </h2>
                <div className="mt-1.5 text-xs font-semibold text-stone-500 space-y-0.5">
                  <p>
                    <span className="font-bold text-stone-800">
                      {t.estimateNumber}:
                    </span>{" "}
                    {estimate.estimateNumber}
                  </p>
                  <p>
                    <span className="font-bold text-stone-800">{t.date}:</span>{" "}
                    {estimate.date}
                  </p>
                  <p>
                    <span className="font-bold text-stone-800">
                      {t.estimateType}:
                    </span>{" "}
                    {typeLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Address Details Area (Grid Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed">
              {/* Studio Info */}
              <div className="space-y-1 bg-stone-50/70 p-4 rounded-xl border border-stone-100">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">
                  From Studio
                </span>
                <h3 className="font-outfit font-extrabold text-stone-900 text-sm">
                  {companyDetails.name}
                </h3>
                <p className="text-stone-600">{companyDetails.address}</p>
                <p className="text-stone-600">📞 {companyDetails.phone}</p>
                <p className="text-stone-600">✉️ {companyDetails.email}</p>
              </div>

              {/* Client Info */}
              <div className="space-y-1 bg-stone-50/70 p-4 rounded-xl border border-stone-100">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">
                  Prepared For
                </span>
                <h3 className="font-outfit font-extrabold text-stone-900 text-sm">
                  {estimate.customerName}
                </h3>
                <p className="text-stone-600">
                  <span className="font-bold text-stone-800">
                    {t.mobileNumber}:
                  </span>{" "}
                  {estimate.customerPhone}
                </p>
                {estimate.siteAddress && (
                  <p className="text-stone-600">
                    <span className="font-bold text-stone-800">
                      {t.siteAddress}:
                    </span>{" "}
                    {estimate.siteAddress}
                  </p>
                )}
              </div>
            </div>

            {/* Items Table details */}
            <div className="responsive-table-frame rounded-xl border border-stone-200">
              <table role="table" className="responsive-table w-full text-left border-collapse text-xs">
                <thead role="rowgroup">
                  <tr role="row" className="bg-stone-50 text-[10px] font-extrabold uppercase tracking-wider text-stone-600 border-b border-stone-200">
                    <th role="columnheader" scope="col" className="py-2.5 px-3">#</th>
                    <th role="columnheader" scope="col" className="py-2.5 px-3">{t.itemName}</th>
                    <th role="columnheader" scope="col" className="py-2.5 px-3">{t.unit}</th>
                    <th role="columnheader" scope="col" className="py-2.5 px-3 text-right">{t.quantity}</th>
                    <th role="columnheader" scope="col" className="py-2.5 px-3 text-right">{t.rate}</th>
                    <th role="columnheader" scope="col" className="py-2.5 px-3 text-right">{t.amount}</th>
                  </tr>
                </thead>
                <tbody role="rowgroup" className="divide-y divide-stone-150">
                  {estimate.items.map((item, index) => (
                    <tr role="row" key={index} className="hover:bg-stone-50/30">
                      <td role="cell" data-label="#" className="py-3 px-3 text-stone-400">{index + 1}</td>
                      <td role="cell" data-label={t.itemName} className="py-3 px-3 font-semibold text-stone-900">
                        <div>{getBilingualItemName(item.itemName, lang)}</div>
                        {showDimensions &&
                          ((item.length !== undefined && item.length > 0) ||
                            (item.width !== undefined && item.width > 0)) && (
                            <div className="text-[10px] text-stone-400 font-normal mt-0.5">
                              {t.dimensions}: {item.length ?? 0} ×{" "}
                              {item.width ?? 0}
                              {item.multiplier && item.multiplier !== 1
                                ? ` (Mult: ${item.multiplier})`
                                : ""}
                            </div>
                          )}
                      </td>
                      <td role="cell" data-label={t.unit} className="py-3 px-3 text-stone-500 font-medium">
                        {item.unit}
                      </td>
                      <td role="cell" data-label={t.quantity} className="py-3 px-3 text-right font-medium">
                        {item.quantity}
                      </td>
                      <td role="cell" data-label={t.rate} className="py-3 px-3 text-right font-medium">
                        ₹{item.rate.toLocaleString()}
                      </td>
                      <td role="cell" data-label={t.amount} className="py-3 px-3 text-right font-bold text-stone-900">
                        ₹{item.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Calculations summaries & Notes */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-stone-200">
              {/* Notes or message */}
              <div className="md:col-span-7 space-y-2 text-xs">
                {estimate.notes && (
                  <div className="bg-stone-50/60 p-4 rounded-xl border border-stone-100">
                    <h4 className="font-outfit font-bold text-stone-800 mb-1">
                      {t.notes}
                    </h4>
                    <p className="text-stone-500 leading-relaxed italic">
                      {estimate.notes}
                    </p>
                  </div>
                )}
              </div>

              {/* Subtotal block calculation */}
              <div className="md:col-span-5 text-xs font-semibold text-stone-500 space-y-2 md:border-l md:border-stone-100 md:pl-6">
                <div className="flex flex-wrap justify-between gap-x-3">
                  <span>{t.subtotal}:</span>
                  <span className="font-bold text-stone-900">
                    ₹{estimate.subtotal.toLocaleString()}
                  </span>
                </div>
                {estimate.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>
                      {t.discount} ({estimate.discount}%):
                    </span>
                    <span className="font-bold">
                      -₹
                      {(
                        (estimate.subtotal * estimate.discount) /
                        100
                      ).toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-stone-900 font-extrabold border-t border-stone-200/80 pt-2 bg-stone-50/60 p-2 rounded-lg">
                  <span className="text-primary">{t.grandTotal}:</span>
                  <span className="text-primary">
                    ₹{displayedGrandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Terms and Conditions and Signature layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-stone-200">
              {/* Terms */}
              <div className="space-y-2 text-[10px] text-stone-400 leading-relaxed">
                <h4 className="font-outfit font-bold text-stone-700 text-xs">
                  {t.terms}
                </h4>
                <ol className="list-decimal pl-4 space-y-1">
                  {estimate.termsAndConditions.map((clause, index) => (
                    <li key={index}>{clause}</li>
                  ))}
                </ol>
              </div>

              {/* Sign Area */}
              <div className="flex flex-col justify-end items-end h-full min-h-[100px] text-right text-[10px] text-stone-400 font-semibold pr-4">
                <div className="border-t border-stone-300 w-44 max-w-full pt-2 text-center mt-auto">
                  <p className="font-bold text-stone-800 text-xs uppercase tracking-wider">
                    {companyDetails.name}
                  </p>
                  <p className="mt-0.5">{t.signature}</p>
                </div>
              </div>
            </div>

            {/* Invoice footer message */}
            <div className="border-t border-stone-100 pt-6 text-center text-[10px] text-stone-400 select-none">
              <p className="font-semibold italic">{t.footerMsg}</p>
              <p className="mt-1 uppercase tracking-widest text-[8px] text-stone-300">
                Panchal Interior Business Suite Document
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Global CSS Inject to support print layouts natively */}
      <style jsx global>{`
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body {
            background: white !important;
          }
          body * {
            visibility: hidden;
          }
          .print\\:hidden {
            display: none !important;
          }
          #print-iframe-loader,
          .fixed:not(.print-modal-container),
          header,
          aside,
          button,
          nav {
            display: none !important;
          }
          .print-modal-container,
          #estimate-proposal-card {
            display: block !important;
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            z-index: auto !important;
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            visibility: visible !important;
          }
          #estimate-proposal-card * {
            visibility: visible !important;
          }
          .overflow-y-auto {
            overflow: visible !important;
          }
          @page {
            size: A4;
            margin: 1.2cm;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
