import { PageTransition } from "@/components/app/PageTransition";
import { AssessmentWizard } from "@/components/app/assessment/AssessmentWizard";

export const metadata = {
  title: "Assessment — CertBridge OS",
};

export default function AssessmentPage() {
  return (
    <PageTransition>
      <AssessmentWizard />
    </PageTransition>
  );
}
