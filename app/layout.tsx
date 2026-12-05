import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Instrument_Serif,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "WTFDidIClick — You clicked. We don't know why either.";
const siteDescription =
  "You clicked a mysterious link and ended up here. There is nothing here.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: siteTitle,
  description: siteDescription,
  applicationName: "WTFDidIClick",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "WTFDidIClick",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink flex flex-col relative">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-noise-overlay"
        />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
