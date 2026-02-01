import type { PetResponseDto } from "../types/pet.types"
import { PetCard } from "./PetCard"
import { PetCardSkeleton } from "./PetCardSkeleton"
import { useEffect, useRef } from "react"
import { EmptyState } from "@/shared/components/EmptyState"

interface PetListProps {
    pets: PetResponseDto[]
    isLoading: boolean
    isFetchingNextPage: boolean
    hasNextPage: boolean
    fetchNextPage: () => void
}

export function PetList({ pets, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage }: PetListProps) {
    const observerTarget = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage) {
                    fetchNextPage()
                }
            },
            { threshold: 0.1 }
        )

        if (observerTarget.current) {
            observer.observe(observerTarget.current)
        }

        return () => observer.disconnect()
    }, [hasNextPage, fetchNextPage])

    if (isLoading && pets.length === 0) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 9 }).map((_, i) => (
                    <PetCardSkeleton key={i} />
                ))}
            </div>
        )
    }

    if (pets.length === 0 && !isLoading) {
        return (
            <EmptyState
                title="Nenhum pet encontrado"
                description="Tente ajustar os filtros ou adicione um novo pet."
            />
        )
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {pets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} />
                ))}
                {isFetchingNextPage && (
                    Array.from({ length: 3 }).map((_, i) => (
                        <PetCardSkeleton key={`loading-${i}`} />
                    ))
                )}
            </div>
            <div ref={observerTarget} className="h-4 w-full" />
        </div>
    )
}
