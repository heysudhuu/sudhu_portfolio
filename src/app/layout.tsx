import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sudhu.info";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sudhanshu Yadav | Aspiring Software Quality Assurance (SQA) Engineer",
  description:
    "Personal portfolio of Sudhanshu Yadav, a Computer Science Engineering student at Chandigarh University pursuing Software Quality Assurance (Manual & Automation Testing, Python, SQL, SDLC & STLC).",
  keywords: [
    "Sudhanshu Yadav",
    "Aspiring SQA Engineer",
    "Software Quality Assurance",
    "Manual Testing",
    "Automation Testing",
    "Python",
    "SQL",
    "Chandigarh University",
    "Software Testing Portfolio",
  ],
  authors: [{ name: "Sudhanshu Yadav", url: "https://github.com/heysudhuu" }],
  creator: "Sudhanshu Yadav",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Sudhanshu Yadav | Aspiring SQA Engineer",
    description:
      "CSE student at Chandigarh University focusing on Software Quality Assurance, Manual & Automation Testing, Python, and SQL.",
    siteName: "Sudhanshu Yadav Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudhanshu Yadav | Aspiring SQA Engineer",
    description:
      "Real GitHub projects, 35 verified certifications, and an honest SQA learning roadmap.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#060608] text-[#f5f5f7] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
