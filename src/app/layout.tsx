import type { Metadata } from "next";
import { Montserrat, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { GlassCursor } from "@/components/ui/GlassCursor";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CertBridge OS — AI Certification Preparation Platform",
  description:
    "Multi-agent orchestration platform for AI-powered certification preparation. Custom study paths, adaptive feedback, and Microsoft Learn MCP integration.",
  openGraph: {
    title: "CertBridge OS",
    description:
      "AI-driven certification prep with 6 specialized agents, adaptive study plans, and MCP integration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${dmSans.variable} ${ibmPlexMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <GlassCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
