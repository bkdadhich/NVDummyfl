import { Suspense } from "react";
import ClientDashboard from "@/Component/dashboard/ClientDashboard";

export default function ClientDashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-bgWhite dark:bg-darkBackground" />
      }
    >
      <ClientDashboard />
    </Suspense>
  );
}