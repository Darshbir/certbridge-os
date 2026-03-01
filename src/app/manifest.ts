import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CertBridge OS",
    short_name: "CertBridge",
    description:
      "AI-powered multi-agent certification study planner for Microsoft Azure exams.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0f1a",
    theme_color: "#1B998B",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
