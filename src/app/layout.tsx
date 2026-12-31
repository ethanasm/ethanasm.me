import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

const siteDescription =
  "Full-Stack Software Engineer building AI agents at Workday, plus four side projects for travel, transit, and live shows.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ethanasm.me"),
  title: "Ethan Smith · Software Engineer",
  description: siteDescription,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Ethan Smith · Software Engineer",
    description: siteDescription,
    url: "https://ethanasm.me",
    siteName: "Ethan Smith",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethan Smith · Software Engineer",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-[#07080a] text-[#f5f7fa]">
        {children}
      </body>
    </html>
  );
}
