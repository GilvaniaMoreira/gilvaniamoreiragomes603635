import { Button } from "@/shared/ui/button"
import { Menu } from "lucide-react"
import { useSidebar } from "@/shared/ui/sidebar"
import { UserNav } from "../components/UserNav"

export function Navbar() {
    const { toggleSidebar } = useSidebar()

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center gap-4 bg-primary px-4 text-primary-foreground shadow-sm">
            <Button
                variant="ghost"
                size="icon"
                className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={toggleSidebar}
            >
                <Menu className="size-4" />
            </Button>
            <div className="flex flex-col text-left text-sm leading-tight flex-1">
                <span className="truncate font-semibold">Pet Manager</span>
                <span className="truncate text-xs text-primary-foreground/80">Governo do Estado do Mato Grosso</span>
            </div>

            <UserNav />
        </header>
    )
}
