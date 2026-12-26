import type { Metadata, Viewport } from "next";
import { Figtree, Gaegu, Yeseva_One } from "next/font/google";
import { site } from "@/config/birthday";
import "./globals.css";

const display = Yeseva_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yeseva",
});

const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const hand = Gaegu({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-gaegu",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  // A private surprise for one person: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#e9d5fb",
  // Paint behind the notch; safe-area padding keeps content clear of it.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${body.variable} ${hand.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
