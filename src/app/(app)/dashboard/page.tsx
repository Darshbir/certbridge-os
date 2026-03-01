import { PageTransition } from "@/components/app/PageTransition";
import { Dashboard } from "@/components/app/dashboard/Dashboard";

export const metadata = {
  title: "Dashboard — CertBridge OS",
};

export default function DashboardPage() {
  return (
    <PageTransition className="mx-auto max-w-5xl">
      <Dashboard />
    </PageTransition>
  );
}
