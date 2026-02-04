import { SidebarProvider, SidebarInset } from "@/shared/ui/sidebar"
import { AppSidebar } from "./Sidebar"
import { Outlet } from "react-router-dom"
import { HealthWidget } from "@/modules/health/components/HealthWidget"

import { Navbar } from "./Navbar"

export function MainLayout() {
    return (
        <SidebarProvider>
            <Navbar />
            <AppSidebar />
            <SidebarInset>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-16 bg-slate-50 min-h-screen">
                    <Outlet />
                </div>
                <HealthWidget />
            </SidebarInset>
        </SidebarProvider>
    )
}
