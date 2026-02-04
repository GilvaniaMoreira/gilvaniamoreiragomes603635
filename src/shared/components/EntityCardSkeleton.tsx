import { Card, CardContent, CardFooter } from "@/shared/ui/card"
import { Skeleton } from "@/shared/ui/skeleton"

export function EntityCardSkeleton() {
    return (
        <Card className="overflow-hidden rounded-xl">
            <Skeleton className="aspect-[4/3] w-full" />
            <CardContent className="p-4 space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Skeleton className="h-5 w-16" />
            </CardFooter>
        </Card>
    )
}
