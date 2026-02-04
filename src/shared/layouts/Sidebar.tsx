import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/shared/ui/sidebar"
import {
    PawPrint,
    Users,
} from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { useEffect } from "react"

export function AppSidebar() {
    const location = useLocation()
    const { isMobile, setOpenMobile } = useSidebar()


    useEffect(() => {
        if (isMobile) {
            setOpenMobile(false)
        }
    }, [location.pathname, isMobile, setOpenMobile])


    const navMain = [
        {
            title: "Pets",
            url: "/pets",
            icon: PawPrint,
            isActive: location.pathname.startsWith("/pets"),
        },
        {
            title: "Tutores",
            url: "/tutors",
            icon: Users,
            isActive: location.pathname.startsWith("/tutors"),
        },
    ]

    return (
        <Sidebar collapsible="icon" className="pt-14">

            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        {navMain.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton asChild tooltip={item.title} isActive={item.isActive}>
                                    <Link to={item.url}>
                                        <item.icon />
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    )
}
