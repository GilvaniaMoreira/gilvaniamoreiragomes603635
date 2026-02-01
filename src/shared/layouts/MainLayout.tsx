import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/shared/ui/sidebar"
import { AppSidebar } from "./Sidebar"
import { Outlet } from "react-router-dom"

export function MainLayout() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0 bg-slate-50 min-h-[calc(100vh-4rem)]">
                    <SidebarTrigger className="-ml-1" />
                    <Outlet />
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
