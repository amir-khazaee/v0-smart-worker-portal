"use client"

import { useState } from "react"
import { ModeProvider, useMode } from "@/components/mode-context"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { GreetingBanner } from "@/components/greeting-banner"
import { QuickActions } from "@/components/quick-actions"
import { ServicesGrid } from "@/components/services-grid"
import { ElderlyServicesGrid } from "@/components/elderly-services-grid"
import { Footer } from "@/components/footer"

function MembersView() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("dashboard")

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        isSidebarOpen={sidebarOpen}
      />

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        {/* Main Content */}
        <main className="flex-1 lg:mr-56">
          <div className="container mx-auto px-4 py-6 max-w-5xl">
            <div className="space-y-6">
              <GreetingBanner />
              <QuickActions />
              <ServicesGrid />
            </div>
          </div>
        </main>
      </div>

      <div className="lg:mr-56">
        <Footer />
      </div>
    </div>
  )
}

function ElderlyView() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="space-y-8">
            {/* Welcome Message */}
            <div className="text-center p-8 bg-white rounded-3xl border-4 border-primary/20">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                خوش آمدید
              </h2>
              <p className="text-xl text-muted-foreground">
                خدمات مورد نیاز خود را انتخاب کنید
              </p>
            </div>

            {/* Services */}
            <ElderlyServicesGrid />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function AppContent() {
  const { isTeenMode } = useMode()

  if (isTeenMode) {
    return <MembersView />
  }

  return <ElderlyView />
}

export default function Home() {
  return (
    <ModeProvider>
      <AppContent />
    </ModeProvider>
  )
}
