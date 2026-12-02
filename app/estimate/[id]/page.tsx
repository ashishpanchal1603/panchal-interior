import { businessBase, businessPhoneLabel } from "@/lib/business";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Suspense } from "react";
import { getEstimateById, getSettings } from "@/lib/admin";
import EstimatePublicView from "@/components/EstimatePublicView";
import { Loader2 } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const estimate = await getEstimateById(decodedId);

  if (!estimate) {
    return {
      title: "Estimate Not Found | Panchal Interior",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Estimate ${estimate.estimateNumber} | Panchal Interior`,
    description: `Official cost estimate proposal by Panchal Interior.`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
    },
  };
}

async function EstimateContent({ params }: PageProps) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const [estimate, settings] = await Promise.all([
    getEstimateById(decodedId),
    getSettings(),
  ]);

  if (!estimate) {
    notFound();
  }

  return (
    <EstimatePublicView
      estimate={estimate}
      companyDetails={{ ...settings.companyDetails, address: businessBase, phone: businessPhoneLabel }}
    />
  );
}

export default function EstimatePage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-stone-100 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-stone-500">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="text-sm font-semibold">Loading estimate proposal...</span>
          </div>
        </div>
      }
    >
      <EstimateContent params={params} />
    </Suspense>
  );
}
