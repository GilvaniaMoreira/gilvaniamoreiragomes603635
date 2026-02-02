import { Card } from "@/shared/ui/card"
import { LucideIcon } from "lucide-react"
import { ReactNode } from "react"
import { cn } from "@/core/utils/cn"

export interface EntityInfoItem {
    icon: LucideIcon
    label: string
    value: string | ReactNode
}

interface EntityProfileCardProps {
    title: string
    badges?: ReactNode[]
    imageUrl?: string
    imageAlt?: string
    fallbackIcon: LucideIcon
    infoItems: EntityInfoItem[]
    className?: string
}

export function EntityProfileCard({
    title,
    badges,
    imageUrl,
    imageAlt,
    fallbackIcon: FallbackIcon,
    infoItems,
    className
}: EntityProfileCardProps) {
    return (
        <Card className={cn("overflow-hidden h-full", className)}>
            <div className="flex flex-col h-full">
                <div className="relative aspect-video w-full overflow-hidden bg-muted flex items-center justify-center">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={imageAlt || title}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <FallbackIcon className="h-20 w-20 text-muted-foreground/30" />
                    )}
                </div>

                <div className="flex flex-col flex-1 p-6 gap-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight text-primary-blue">{title}</h2>
                        {badges && badges.length > 0 && (
                            <div className="flex gap-2 flex-wrap">
                                {badges}
                            </div>
                        )}
                    </div>

                    <div className="grid gap-4">
                        {infoItems.map((item, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 shrink-0">
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-medium leading-none text-muted-foreground uppercase mb-1">{item.label}</p>
                                    <div className="text-base font-semibold truncate">{item.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Card>
    )
}
