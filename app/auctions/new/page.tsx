import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getToken } from "@/lib/services/sessionService";
import CreateAuctionForm from "@/components/auctions/CreateAuctionForm";

export default function NewAuctionPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthenticatedPage />
    </Suspense>
  );
}

async function AuthenticatedPage() {
  const token = await getToken();

  if (!token) {
    redirect("/login");
  }

  return <CreateAuctionForm />;
}
