import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Appscrip Store | Product Listing",
    template: "%s | Appscrip Store"
  },
  description:
    "Browse high-quality products with server-rendered pages, fast performance, and accessible shopping filters.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Appscrip Store | Product Listing",
    description:
      "Browse high-quality products with server-rendered pages, fast performance, and accessible shopping filters.",
    type: "website",
    url: "https://example.com/"
  },
  twitter: {
    card: "summary_large_image",
    title: "Appscrip Store | Product Listing",
    description:
      "Browse high-quality products with server-rendered pages, fast performance, and accessible shopping filters."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
