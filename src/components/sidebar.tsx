import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/app-store'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  ChevronLeft,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { label: 'Transactions', icon: ArrowLeftRight, id: 'transactions' },
  { label: 'Insights', icon: Lightbulb, id: 'insights' },
] as const

export type PageId = (typeof navItems)[number]['id']

interface SidebarProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
  className?: string
}

export function Sidebar({ currentPage, onNavigate, className }: SidebarProps) {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300',
        sidebarOpen ? 'w-60' : 'w-16',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center h-14 border-b border-sidebar-border px-4',
          sidebarOpen ? 'justify-between' : 'justify-center'
        )}
      >
        {sidebarOpen && (
          <span className="text-lg font-bold tracking-tight text-primary">
            Zorvyn
          </span>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-sidebar-foreground"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <ChevronLeft
            className={cn(
              'h-4 w-4 transition-transform duration-200',
              !sidebarOpen && 'rotate-180'
            )}
          />
        </Button>
      </div>

      <nav className="flex-1 flex flex-col gap-1 p-2">
        {navItems.map((item) => {
          const isActive = currentPage === item.id
          const button = (
            <Button
              key={item.id}
              variant={isActive ? 'secondary' : 'ghost'}
              className={cn(
                'w-full justify-start gap-3 text-sidebar-foreground',
                isActive &&
                  'bg-sidebar-accent text-sidebar-accent-foreground font-medium',
                !sidebarOpen && 'justify-center px-0'
              )}
              onClick={() => onNavigate(item.id)}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Button>
          )

          if (!sidebarOpen) {
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>{button}</TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            )
          }

          return button
        })}
      </nav>

      <div className="p-2 border-t border-sidebar-border">
        {sidebarOpen ? (
          <p className="text-xs text-muted-foreground text-center py-2">
            Zorvyn Finance v1.0
          </p>
        ) : (
          <p className="text-xs text-muted-foreground text-center py-2">v1</p>
        )}
      </div>
    </aside>
  )
}
