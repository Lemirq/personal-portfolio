import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";
import { PostHogProvider } from "@/components/PostHogProvider";
import { profile } from "@/content/profile";
import { SITE_URL } from "@/lib/seo";

const dm_sans = DM_Sans({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const instrument_serif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
});

const cabinet_grotesk = localFont({
  src: "../public/font/fonts/CabinetGrotesk-Variable.woff2",
  variable: "--font-cabinet",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: profile.name,
  description: profile.tagline,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={`${dm_sans.variable} ${instrument_serif.variable} ${cabinet_grotesk.variable} ${dm_sans.className}`}
      >
        <body className="bg-black min-h-screen">
          <PostHogProvider>
            <div>{children}</div>
          </PostHogProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
