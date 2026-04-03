import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PageId } from '@/components/sidebar'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { label: 'Transactions', icon: ArrowLeftRight, id: 'transactions' },
  { label: 'Insights', icon: Lightbulb, id: 'insights' },
] as const

interface MobileSidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

export function MobileSidebar({
  open,
  onOpenChange,
  currentPage,
  onNavigate,
}: MobileSidebarProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-64 bg-sidebar p-0">
        <SheetHeader className="border-b border-sidebar-border px-4 py-4">
          <SheetTitle className="text-lg font-bold tracking-tight text-primary">
            Zorvyn
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 p-3">
          {navItems.map((item) => {
            const isActive = currentPage === item.id
            return (
              <Button
                key={item.id}
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-3 text-sidebar-foreground',
                  isActive &&
                    'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                )}
                onClick={() => {
                  onNavigate(item.id)
                  onOpenChange(false)
                }}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Button>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground text-center">
            Zorvyn Finance v1.0
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
