import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getEstimateById, getSettings } from "@/lib/admin";
import EstimatePublicView from "@/components/EstimatePublicView";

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
    title: `Estimate ${estimate.estimateNumber} - ${estimate.customerName} | Panchal Interior`,
    description: `Official cost estimate proposal prepared for ${estimate.customerName} by Panchal Interior.`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
    },
  };
}

export default async function EstimatePage({ params }: PageProps) {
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
      companyDetails={settings.companyDetails}
    />
  );
}
