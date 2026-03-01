import { PageTransition } from "@/components/app/PageTransition";
import { StudyPlan } from "@/components/app/plan/StudyPlan";

export const metadata = {
  title: "Study Plan — CertBridge OS",
};

export default function PlanPage() {
  return (
    <PageTransition className="mx-auto max-w-4xl">
      <StudyPlan />
    </PageTransition>
  );
}
