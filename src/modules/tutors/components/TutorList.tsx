import { TutorResponseDto, TutorResponseComPetsDto } from "../types/tutor.types"
import { TutorCard } from "./TutorCard"
import { EntityCardSkeleton } from "@/shared/components/EntityCardSkeleton"
import { EmptyState } from "@/shared/components/EmptyState"
import { useInfiniteScroll } from "@/shared/hooks/useInfiniteScroll"

interface TutorListProps {
    tutors: (TutorResponseDto | TutorResponseComPetsDto)[]
    isLoading: boolean
    isFetchingNextPage: boolean
    hasNextPage: boolean
    fetchNextPage: () => void
    onEdit: (tutor: TutorResponseDto) => void
    onDelete: (tutor: TutorResponseDto) => void
    onClick: (tutor: TutorResponseDto) => void
}

export function TutorList({
    tutors,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    onEdit,
    onDelete,
    onClick
}: TutorListProps) {
    const observerTarget = useInfiniteScroll(() => {
        if (hasNextPage) {
            fetchNextPage()
        }
    })

    if (isLoading && tutors.length === 0) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <EntityCardSkeleton key={i} />
                ))}
            </div>
        )
    }

    if (tutors.length === 0 && !isLoading) {
        return (
            <EmptyState
                title="Nenhum tutor encontrado"
                description="Tente ajustar os filtros ou adicione um novo tutor."
            />
        )
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {tutors.map((tutor) => (
                    <TutorCard
                        key={tutor.id}
                        tutor={tutor}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onClick={onClick}
                    />
                ))}
                {isFetchingNextPage && (
                    Array.from({ length: 3 }).map((_, i) => (
                        <EntityCardSkeleton key={`loading-${i}`} />
                    ))
                )}
            </div>
            <div ref={observerTarget} className="h-4 w-full" />
        </div>
    )
}
