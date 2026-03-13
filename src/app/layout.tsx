import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/layout/navigation"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: "Dopamine Tutorials | PCMB Coaching for JEE & NEET Foundation",
  description: "Premium coaching center for Physics, Chemistry, Mathematics & Biology. Classes 9th & 10th, JEE & NEET Foundation programs. CBSE/ICSE/WBBSE Boards.",
  keywords: ["PCMB coaching", "JEE foundation", "NEET foundation", "Physics coaching", "Chemistry coaching", "Mathematics coaching", "Biology coaching", "Class 9 coaching", "Class 10 coaching", "CBSE coaching", "ICSE coaching", "WBBSE coaching"],
  authors: [{ name: "Dopamine Tutorials" }],
  openGraph: {
    title: "Dopamine Tutorials | PCMB Coaching for JEE & NEET Foundation",
    description: "Premium coaching center for Physics, Chemistry, Mathematics & Biology. Building strong foundations for JEE & NEET success.",
    type: "website",
    locale: "en_IN",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-dopamine-purple text-white antialiased`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
