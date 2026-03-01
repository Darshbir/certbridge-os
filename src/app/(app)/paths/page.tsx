import { PageTransition } from "@/components/app/PageTransition";
import { PathList } from "@/components/app/paths/PathList";

export const metadata = {
  title: "Learning Paths — CertBridge OS",
};

export default function PathsPage() {
  return (
    <PageTransition className="mx-auto max-w-4xl">
      <PathList />
    </PageTransition>
  );
}
