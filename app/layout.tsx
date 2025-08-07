import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { StructuredData } from "@/components/seo/structured-data";
import { ImagePreload } from "@/components/seo/image-preload";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Limitless - Life is long. Make it limitless.",
  description:
    "Track, understand, and optimize over 100+ biomarkers to thrive for life. Preventive healthcare with personalized testing and expert guidance from licensed doctors.",
  keywords:
    "preventive healthcare, biomarkers, blood testing, personalized health plan, health optimization, medical testing, wellness, longevity",
  authors: [{ name: "Limitless" }],
  creator: "Limitless",
  publisher: "Limitless",
  openGraph: {
    title: "Limitless - Life is long. Make it limitless.",
    description:
      "Track, understand, and optimize over 100+ biomarkers to thrive for life. Preventive healthcare with personalized testing.",
    url: "https://limitless.today",
    siteName: "Limitless",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg",
        width: 1200,
        height: 630,
        alt: "Limitless - Preventive Healthcare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Limitless - Life is long. Make it limitless.",
    description:
      "Track, understand, and optimize over 100+ biomarkers to thrive for life.",
    images: [
      "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={mulish.variable}>
      <head>
        <StructuredData />
        <ImagePreload />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
