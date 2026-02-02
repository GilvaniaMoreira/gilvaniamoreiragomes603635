import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar"
import { cn } from "@/core/utils/cn"
import { LucideIcon, User } from "lucide-react"

interface EntityAvatarProps {
    src?: string | null
    alt: string
    fallback?: string | null
    fallbackIcon?: LucideIcon
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    className?: string
}

const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
    '2xl': "h-32 w-32"
}

export function EntityAvatar({
    src,
    alt,
    fallback,
    fallbackIcon: FallbackIcon = User,
    size = 'md',
    className
}: EntityAvatarProps) {
    return (
        <Avatar className={cn(sizeClasses[size], className)}>
            <AvatarImage src={src || undefined} alt={alt} className="object-cover" />
            <AvatarFallback>
                {fallback ? (
                    fallback.substring(0, 2).toUpperCase()
                ) : (
                    <FallbackIcon className="h-1/2 w-1/2 text-muted-foreground" />
                )}
            </AvatarFallback>
        </Avatar>
    )
}
