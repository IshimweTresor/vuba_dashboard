import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import { MultiCountryProvider } from "@/components/multi-country-context"
import { AuthWrapper } from "@/components/auth-wrapper"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Vuba Vuba - Restaurant Dashboard",
  description: "Multi-country delivery platform for restaurants",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="font-sans">
        <MultiCountryProvider>
          <AuthWrapper>{children}</AuthWrapper>
        </MultiCountryProvider>
      </body>
    </html>
  )
}
