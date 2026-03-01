import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PipelinePreview } from "@/components/landing/PipelinePreview";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PipelinePreview />
      </main>
      <Footer />
    </>
  );
}
