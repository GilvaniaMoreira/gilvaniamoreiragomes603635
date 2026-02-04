import { Card, CardContent, CardFooter } from "@/shared/ui/card"
import { Badge } from "@/shared/ui/badge"
import { LucideIcon, MoreVertical } from "lucide-react"
import { ReactNode, useState } from "react"
import { cn } from "@/core/utils/cn"
import { EntityAvatar } from "./EntityAvatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import { Button } from "@/shared/ui/button"

export interface EntityAction {
    label: string
    icon: LucideIcon
    onClick: () => void
    variant?: 'default' | 'destructive'
}

interface EntityCardProps {
    title: string
    subtitle?: string
    imageUrl?: string | null
    imageAlt: string
    fallbackIcon?: LucideIcon
    badges?: { label: string; variant?: "default" | "secondary" | "destructive" | "outline" }[]
    onClick?: () => void
    actions?: ReactNode // Custom actions render prop (DropdownMenuItems)
    customImageArea?: ReactNode // Optional custom image area (e.g. for Pets 4/3 aspect)
    className?: string
}

export function EntityCard({
    title,
    subtitle,
    imageUrl,
    imageAlt,
    fallbackIcon,
    badges,
    onClick,
    actions,
    customImageArea,
    className
}: EntityCardProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <Card className={cn(
            "overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.02] rounded-xl group relative",
            onClick && "cursor-pointer",
            className
        )}>
            {/* Link Overlay */}
            {onClick && (
                <div
                    className="absolute inset-0 z-10 cursor-pointer"
                    onClick={onClick}
                />
            )}

            {/* Actions Dropdown */}
            {actions && (
                <div className={cn(
                    "absolute top-2 right-2 z-20 transition-opacity duration-200",
                    isMenuOpen ? "opacity-100" : "opacity-100 md:opacity-0 md:group-hover:opacity-100"
                )}>
                    <DropdownMenu onOpenChange={setIsMenuOpen}>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="secondary"
                                size="icon"
                                className={cn(
                                    "h-8 w-8 rounded-full shadow-sm bg-white/90 hover:bg-white transition-opacity",
                                    "data-[state=open]:bg-white data-[state=open]:opacity-100"
                                )}
                            >
                                <MoreVertical className="h-4 w-4 text-slate-700" />
                                <span className="sr-only">Ações</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            {actions}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            )}

            {/* Image Area */}
            {customImageArea ? (
                customImageArea
            ) : (
                <div className="p-6 pb-0 flex justify-center">
                    <EntityAvatar
                        src={imageUrl}
                        alt={imageAlt}
                        fallback={title}
                        fallbackIcon={fallbackIcon}
                        size="xl"
                    />
                </div>
            )}

            <CardContent className="p-4 text-center">
                <h3 className="text-lg font-semibold text-slate-900 truncate">{title}</h3>
                {subtitle && <p className="text-sm text-slate-500 truncate">{subtitle}</p>}
            </CardContent>

            {badges && badges.length > 0 && (
                <CardFooter className="p-4 pt-0 gap-2 flex-wrap justify-center">
                    {badges.map((badge, index) => (
                        <Badge key={index} variant={badge.variant || "secondary"}>
                            {badge.label}
                        </Badge>
                    ))}
                </CardFooter>
            )}
        </Card>
    )
}
