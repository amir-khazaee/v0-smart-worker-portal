"use client"

import { ModeProvider } from "@/components/mode-context"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesGrid } from "@/components/services-grid"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <ModeProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-grow">
          <HeroSection />
          <ServicesGrid />
        </main>
        <Footer />
      </div>
    </ModeProvider>
  )
}
