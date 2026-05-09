import type { Metadata } from "next"
import { Syne, Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import ScrollToTopButton from "@/components/ui/ScrollToTopButton"

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
})

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: {
    default: "ElanorAI | AI Automation Agency",
    template: "%s | ElanorAI",
  },
  description: "ElanorAI builds custom AI automation systems for businesses — from ecommerce and lead generation to customer support and CRM workflows.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col text-white"
        suppressHydrationWarning
        style={{
          background: "linear-gradient(to bottom, #0A0A0A 0%, #111827 100%)",
          backgroundAttachment: "fixed",
        }}
      >
        <Navbar />
        <main className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
        <ScrollToTopButton />
      </body>
    </html>
  )
}
