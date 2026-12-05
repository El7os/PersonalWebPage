import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Navigation from "@/components/Navigation";
import { siteUrl } from "@/lib/site";

// Google Search Console's HTML-tag verification code (the content="..." value of the tag it gives you).
// Set as the GOOGLE_SITE_VERIFICATION repository variable; the tag is omitted when it is empty.
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION || undefined;

export const metadata: Metadata = {
  // Resolves relative URLs in metadata (canonical, Open Graph) against the published site.
  metadataBase: new URL(`${siteUrl}/`),
  title: "Personal Game Dev Portfolio",
  description: "C++ Unreal Engine Developer Portfolio & Research Blog",
  verification: googleVerification ? { google: googleVerification } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Navigation>
          {children}
        </Navigation>
      </body>
    </html>
  );
}
