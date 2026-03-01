import { PageTransition } from "@/components/app/PageTransition";
import { QuizRunner } from "@/components/app/quiz/QuizRunner";

export const metadata = {
  title: "Practice Quiz — CertBridge OS",
};

export default function QuizPage() {
  return (
    <PageTransition>
      <QuizRunner />
    </PageTransition>
  );
}
