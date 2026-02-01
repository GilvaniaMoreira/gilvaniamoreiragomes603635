import { Input } from "@/shared/ui/input"
import { Button } from "@/shared/ui/button"
import { Search, X } from "lucide-react"
import { useEffect, useState } from "react"
import { useDebounce } from "@/shared/hooks/useDebounce"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shared/ui/select"

interface PetFiltersProps {
    filters: { nome: string; raca: string }
    onFilterChange: (key: 'nome' | 'raca', value: string) => void
    onClear: () => void
}

type FilterType = 'nome' | 'raca';

export function PetFilters({ filters, onFilterChange, onClear }: PetFiltersProps) {
    const [searchType, setSearchType] = useState<FilterType>('nome')
    // Local value should reflect the active filter's value
    const [searchValue, setSearchValue] = useState(filters.nome)
    const debouncedValue = useDebounce(searchValue, 300)

    // Sync local state when filters change externally (e.g. clear) - utilizing key to reset state is better, but here we can just watch filters if needed
    // However, to avoid the lint error and cascade, we can rely on the fact that if searchType changes, we want to load the value.
    // If filters prop changes (e.g. clear button from parent?), we might need to sync.
    // For now, let's remove the sync effect that causes the error and handle type change explicitly in the handler.


    // Apply filter when debounce settles
    useEffect(() => {
        const currentValue = searchType === 'nome' ? filters.nome : filters.raca
        if (debouncedValue !== currentValue) {
            onFilterChange(searchType, debouncedValue)
            // Optionally clear the other filter if we want exclusive search
            // const otherType = searchType === 'nome' ? 'raca' : 'nome';
            // if (filters[otherType]) onFilterChange(otherType, '');
        }
    }, [debouncedValue, searchType, filters, onFilterChange])

    const handleClear = () => {
        setSearchValue('')
        onClear()
    }

    return (
        <div className="flex w-full items-center gap-2">
            <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder={`Buscar por ...`}
                    className="pl-8 pr-10 bg-white dark:bg-zinc-950 [&::-webkit-search-cancel-button]:appearance-none"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                />
                {searchValue && (
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleClear}
                        className="absolute right-1 top-1 h-7 w-7 text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <Select
                value={searchType}
                onValueChange={(value: FilterType) => {
                    setSearchType(value)
                    setSearchValue(value === 'nome' ? filters.nome : filters.raca)
                }}
            >
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Buscar por" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="nome">Nome</SelectItem>
                    <SelectItem value="raca">Raça</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}
