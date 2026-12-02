"use client";

import { businessPhone } from "@/lib/business";
import React, { useState, useRef } from "react";
import {
  Printer,
  Download,
  Globe,
  Ruler,
  Sofa,
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Estimate, CompanyDetails } from "@/lib/admin";
import { getBilingualItemName } from "@/lib/bilingual";
import { generateEstimatePDF } from "@/lib/pdfGenerator";
import Link from "next/link";

interface EstimatePublicViewProps {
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
    grandTotal: "Grand Total",
    terms: "Terms & Conditions",
    signature: "Authorized Signature",
    footerMsg: "Thank you for choosing Panchal Interior. We design your dreams into reality.",
    notes: "Special Notes / Specifications",
    downloadPDF: "Download PDF",
    printPDF: "Print",
    dimensions: "Dimensions",
    callStudio: "Call Studio",
    chatWhatsApp: "WhatsApp Us",
    verifiedProposal: "Official Panchal Interior Proposal",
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
    downloadPDF: "પીડીએફ ડાઉનલોડ",
    printPDF: "પ્રિન્ટ",
    dimensions: "માપ (Dimensions)",
    callStudio: "કોલ કરો",
    chatWhatsApp: "વોટ્સએપ",
    verifiedProposal: "અધિકૃત પંચાલ ઈન્ટીરીયર પ્રપોઝલ",
  },
};

export default function EstimatePublicView({
  estimate,
  companyDetails,
}: EstimatePublicViewProps) {
  const [lang, setLang] = useState<"en" | "gu">(estimate.language || "en");
  const [showDimensions, setShowDimensions] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const t = translations[lang];
  const typeLabel =
    estimate.estimateType === "material" ? t.withMaterial : t.labourWork;

  const displayedGrandTotal = Math.round(
    estimate.subtotal * (1 - estimate.discount / 100)
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!printAreaRef.current || isDownloading) return;
    try {
      setIsDownloading(true);
      const { blob } = await generateEstimatePDF(
        printAreaRef.current,
        `Estimate_${estimate.estimateNumber}.pdf`
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Estimate_${estimate.estimateNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF download failed:", err);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  const cleanStudioPhone = (companyDetails.phone || businessPhone).replace(
    /\D/g,
    ""
  );

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans antialiased py-4 sm:py-8 px-2 sm:px-6 print:bg-white print:p-0">
      <div className="mx-auto max-w-6xl space-y-4 wrap-anywhere">
        {/* Top Floating Action Bar (Hidden on Print) */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-md border border-stone-200/80 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-stone-900 block leading-tight">
                {t.verifiedProposal}
              </span>
              <span className="text-[11px] text-stone-500 font-medium">
                #{estimate.estimateNumber} • {estimate.customerName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Dimensions Toggle */}
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              aria-label={showDimensions ? "Hide dimensions" : t.dimensions}
              className={`flex items-center gap-1.5 min-h-10 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                showDimensions
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-stone-50 border-stone-200 text-stone-700 hover:border-primary"
              }`}
            >
              <Ruler className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">
                {showDimensions ? "Hide Dimensions" : t.dimensions}
              </span>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "en" ? "gu" : "en")}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 border border-stone-200 hover:border-primary rounded-xl text-xs font-bold text-stone-700 transition cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>{lang === "en" ? "ગુજરાતી" : "English"}</span>
            </button>

            {/* Download PDF Button */}
            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="flex items-center gap-1.5 min-h-10 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl text-xs font-bold transition cursor-pointer shadow-sm disabled:opacity-70"
            >
              {isDownloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
              ) : (
                <Download className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{t.downloadPDF}</span>
            </button>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 min-h-10 px-3 py-1.5 bg-primary hover:bg-primary-hover active:scale-95 text-white rounded-xl text-xs font-bold transition cursor-pointer shadow-sm"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" />
              <span>{t.printPDF}</span>
            </button>
          </div>
        </div>

        {/* Printable Estimate Card */}
        <div
          ref={printAreaRef}
          id="estimate-proposal-card"
          className="bg-white rounded-2xl shadow-xl border border-stone-200/80 p-3 sm:p-6 lg:p-9 space-y-6 print:shadow-none print:border-none print:p-0 print:rounded-none"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b-2 border-stone-200/80 pb-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shrink-0">
                <Sofa className="h-6.5 w-6.5" />
              </div>
              <div>
                <h1 className="font-outfit text-2xl font-black uppercase tracking-tight text-stone-900 leading-none">
                  {companyDetails.name}
                </h1>
                <span className="block text-[9px] uppercase tracking-widest text-primary font-bold mt-1">
                  Furniture & Turnkey Solutions
                </span>
              </div>
            </div>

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

          {/* Client & Studio Address Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed">
            <div className="space-y-1 bg-stone-50/70 p-4 rounded-xl border border-stone-100">
              <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
                From Studio
              </span>
              <h3 className="font-outfit font-extrabold text-stone-900 text-sm">
                {companyDetails.name}
              </h3>
              <p className="text-stone-600">{companyDetails.address}</p>
              <p className="text-stone-600">📞 {companyDetails.phone}</p>
              <p className="text-stone-600">✉️ {companyDetails.email}</p>
            </div>

            <div className="space-y-1 bg-stone-50/70 p-4 rounded-xl border border-stone-100">
              <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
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

          {/* Items Table */}
          <div className="responsive-table-frame rounded-xl border border-stone-200">
            <table role="table" className="responsive-table w-full text-left border-collapse text-xs">
              <thead role="rowgroup">
                <tr role="row" className="bg-stone-50 text-[10px] font-extrabold uppercase tracking-wider text-stone-600 border-b border-stone-200">
                  <th role="columnheader" scope="col" className="py-3 px-3.5">#</th>
                  <th role="columnheader" scope="col" className="py-3 px-3.5">{t.itemName}</th>
                  <th role="columnheader" scope="col" className="py-3 px-3.5">{t.unit}</th>
                  <th role="columnheader" scope="col" className="py-3 px-3.5 text-right">{t.quantity}</th>
                  <th role="columnheader" scope="col" className="py-3 px-3.5 text-right">{t.rate}</th>
                  <th role="columnheader" scope="col" className="py-3 px-3.5 text-right">{t.amount}</th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="divide-y divide-stone-150">
                {estimate.items.map((item, index) => (
                  <tr role="row" key={index} className="hover:bg-stone-50/50">
                    <td role="cell" data-label="#" className="py-3 px-3.5 text-stone-400">{index + 1}</td>
                    <td role="cell" data-label={t.itemName} className="py-3 px-3.5 font-semibold text-stone-900">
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
                    <td role="cell" data-label={t.unit} className="py-3 px-3.5 text-stone-500 font-medium">
                      {item.unit}
                    </td>
                    <td role="cell" data-label={t.quantity} className="py-3 px-3.5 text-right font-medium">
                      {item.quantity}
                    </td>
                    <td role="cell" data-label={t.rate} className="py-3 px-3.5 text-right font-medium">
                      ₹{item.rate.toLocaleString()}
                    </td>
                    <td role="cell" data-label={t.amount} className="py-3 px-3.5 text-right font-bold text-stone-900">
                      ₹{item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Notes Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-stone-200">
            <div className="md:col-span-7 space-y-2 text-xs">
              {estimate.notes && (
                <div className="bg-stone-50/80 p-4 rounded-xl border border-stone-200">
                  <h4 className="font-outfit font-bold text-stone-800 mb-1">
                    {t.notes}
                  </h4>
                  <p className="text-stone-600 leading-relaxed italic">
                    {estimate.notes}
                  </p>
                </div>
              )}
            </div>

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
              <div className="flex justify-between text-base text-stone-900 font-extrabold border-t border-stone-200 pt-2.5 bg-stone-50/60 p-2.5 rounded-xl">
                <span className="text-primary">{t.grandTotal}:</span>
                <span className="text-primary">
                  ₹{displayedGrandTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          {estimate.termsAndConditions && estimate.termsAndConditions.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-stone-200">
              <div className="space-y-2 text-[10px] text-stone-500 leading-relaxed">
                <h4 className="font-outfit font-bold text-stone-800 text-xs">
                  {t.terms}
                </h4>
                <ol className="list-decimal pl-4 space-y-1">
                  {estimate.termsAndConditions.map((clause, index) => (
                    <li key={index}>{clause}</li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col justify-end items-end h-full min-h-[100px] text-right text-[10px] text-stone-400 font-semibold pr-4">
                <div className="border-t border-stone-300 w-44 max-w-full pt-2 text-center mt-auto">
                  <p className="font-bold text-stone-800 text-xs uppercase tracking-wider">
                    {companyDetails.name}
                  </p>
                  <p className="mt-0.5">{t.signature}</p>
                </div>
              </div>
            </div>
          )}

          {/* Footer Note */}
          <div className="border-t border-stone-100 pt-6 text-center text-[11px] text-stone-400 select-none">
            <p className="font-semibold italic">{t.footerMsg}</p>
            <p className="mt-1 uppercase tracking-widest text-[8px] text-stone-300">
              Panchal Interior Business Suite Document
            </p>
          </div>
        </div>

        {/* Contact CTA card for Customer (Hidden on Print) */}
        <div className="bg-gradient-to-r from-stone-900 to-stone-850 text-white rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-outfit text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Ready to begin or discuss this proposal?
            </h4>
            <p className="text-stone-300 text-xs">
              Reach out to our principal designer directly via WhatsApp or Phone call.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/${cleanStudioPhone}?text=${encodeURIComponent(
                `Hello Panchal Interior, I received Estimate ${estimate.estimateNumber} and would like to discuss it.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition active:scale-95 shadow-md"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{t.chatWhatsApp}</span>
            </a>

            <a
              href={`tel:${companyDetails.phone || businessPhone}`}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold transition active:scale-95 shadow-md"
            >
              <Phone className="h-4 w-4" />
              <span>{t.callStudio}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Print Specific CSS */}
      <style jsx global>{`
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body {
            background: white !important;
            padding: 0 !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          #estimate-proposal-card {
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          @page {
            size: A4;
            margin: 1.2cm;
          }
        }
      `}</style>
    </div>
  );
}
