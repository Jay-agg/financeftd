import { useState, useEffect } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useAppStore } from '@/store/app-store'
import { Sidebar, type PageId } from '@/components/sidebar'
import { MobileSidebar } from '@/components/mobile-sidebar'
import { Header } from '@/components/header'

export default function App() {
  const theme = useAppStore((s) => s.theme)
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />

        <MobileSidebar
          open={mobileMenuOpen}
          onOpenChange={setMobileMenuOpen}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />

        <div className="flex flex-1 flex-col overflow-hidden">
          <Header
            currentPage={currentPage}
            onMobileMenuToggle={() => setMobileMenuOpen(true)}
          />

          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="mx-auto max-w-7xl">
              <div className="flex items-center justify-center h-[60vh] rounded-lg border-2 border-dashed border-border">
                <p className="text-muted-foreground text-sm">
                  {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} content goes here
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}
