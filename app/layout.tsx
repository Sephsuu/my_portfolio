import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "../public/style/styles.css"
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Joseph Bataller — Full-Stack Developer | Sephsuu",
  description:
    "Portfolio of Joseph Emanuel Bataller (Sephsuu), a full-stack developer from the Philippines building scalable web apps with Next.js and TypeScript.",
  authors: [{ name: "Joseph Emanuel Bataller" }],
  openGraph: {
    type: "profile",
    siteName: "Sephsuu",
    locale: "en_US",
    title: "Joseph Bataller — Full-Stack Developer",
    description:
      "Building scalable apps with user-first design. Nearly 4 years of hands-on full-stack web development.",
    images: [{ url: "/images/sephsuu_avatar.png", width: 1224, height: 1238, alt: "Joseph Emanuel Bataller" }],
  },
  twitter: { card: "summary", images: ["/images/sephsuu_avatar.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground max-w-360 mx-auto`}
      >
        {/* Light by default (ignores the OS setting); a visitor's own choice is remembered. */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <Toaster />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
