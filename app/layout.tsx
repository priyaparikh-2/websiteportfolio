import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { ThemeScript } from "@/components/ThemeScript";
import { profile } from "@/content/profile";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"]
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: `${profile.fullName} · Product Management & House of Belonging`,
  description: "Product manager and writer working across AI products, research, and House of Belonging: writing on home, selfhood, and belonging.",
  metadataBase: new URL("https://priyacparikh.com"),
  openGraph: {
    title: profile.fullName,
    description: "Product manager and writer working across AI products, research, and House of Belonging: writing on home, selfhood, and belonging.",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "Priya Parikh · Product Management & House of Belonging" }]
  },
  twitter: {
    card: "summary_large_image",
    title: profile.fullName,
    description: "Product manager and writer working across AI products, research, and House of Belonging: writing on home, selfhood, and belonging.",
    images: ["/og-cover.jpg"]
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/apple-touch-icon.png"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body`}>
        <Nav />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
