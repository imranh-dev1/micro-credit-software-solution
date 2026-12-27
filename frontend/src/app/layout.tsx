import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito_Sans, Oxanium } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import Providers from "@/providers";

const nunitoSansHeading = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const oxanium = Oxanium({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MicroCredit — Micro Credit Software Solution | Imran Hossain",
  description:
    "A centralized micro-credit management software concept for NGOs, microfinance institutions, and cooperative societies. Simplify loans, borrowers, installments, and collections. Developed by Imran Hossain.",
  keywords: [
    "micro credit software",
    "microfinance management software",
    "loan management",
    "borrower management",
    "collection tracking",
    "NGO software",
    "MFI software",
    "cooperative software",
  ],
  authors: [
    { name: "Imran Hossain", url: "https://imranh-dev-portfolio.vercel.app" },
  ],
  openGraph: {
    title: "MicroCredit — Simplify Microfinance. Empower Financial Growth.",
    description:
      "Centralized micro-credit management software for NGOs, MFIs, and cooperative societies. Built by Imran Hossain.",
    type: "website",
    siteName: "MicroCredit",
  },
  twitter: {
    card: "summary_large_image",
    title: "MicroCredit — Micro Credit Software Solution",
    description:
      "Centralized micro-credit management software for NGOs, MFIs, and cooperative societies.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        oxanium.variable,
        nunitoSansHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Providers>
          {children}
          <Toaster position="bottom-right" richColors closeButton />
        </Providers>
      </body>
    </html>
  );
}
