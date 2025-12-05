import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jay TikTok Downloader - Download TikTok Videos Without Watermark",
  description: "Download TikTok videos in high quality without watermark. Fast, free, and easy to use TikTok video downloader with galaxy theme.",
  keywords: ["TikTok downloader", "TikTok video download", "no watermark", "TikTok saver", "social media downloader"],
  authors: [{ name: "Jay TikTok Downloader" }],
  icons: {
    icon: "/galaxy-icon.png",
  },
  openGraph: {
    title: "Jay TikTok Downloader",
    description: "Download TikTok videos without watermark in high quality",
    url: "https://jay-tiktok-downloader.com",
    siteName: "Jay TikTok Downloader",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay TikTok Downloader",
    description: "Download TikTok videos without watermark in high quality",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
