import { Suspense } from "react";
import EditEstimateClientPage from "@/components/admin/EditEstimateClientPage";
import { Loader2 } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function EditEstimateContent({ params }: PageProps) {
  const { id } = await params;
  return <EditEstimateClientPage id={id} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center py-20 text-stone-400 gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="font-semibold text-sm">Loading estimate draft...</span>
        </div>
      }
    >
      <EditEstimateContent params={params} />
    </Suspense>
  );
}
