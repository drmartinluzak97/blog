import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-context"
import { UmamiAnalytics } from "@/components/umami-analytics"
import { CursorGlow } from "@/components/cursor-glow"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://blog.martinluzak.sk"),
  alternates: { canonical: "./" },
  title: {
    default: "Blog — Martin Lužák",
    template: "%s | Martin Lužák Blog",
  },
  description:
    "Technical articles, practical insights, and thoughts where logic meets humanity. By Martin Lužák.",
  authors: [{ name: "Martin Lužák", url: "https://martinluzak.sk" }],
  creator: "Martin Lužák",
  publisher: "Martin Lužák",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Martin Lužák — Blog",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Martin Lužák — Blog" }],
  },
  twitter: { card: "summary_large_image", creator: "@martinluzak", images: ["/og-image.png"] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true} storageKey="theme-mode">
            <main className="relative min-h-screen overflow-hidden scanlines">
              <CursorGlow />
              <div className="relative z-10">
                <Header />
                {children}
                <Footer />
              </div>
            </main>
          </ThemeProvider>
        </LanguageProvider>
        <Analytics />
        <UmamiAnalytics />
      </body>
    </html>
  )
}
