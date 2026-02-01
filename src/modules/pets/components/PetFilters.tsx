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
    onFiltersChange: (filters: { nome: string; raca: string }) => void
    onClear: () => void
}

type FilterType = 'nome' | 'raca';

export function PetFilters({ filters, onFiltersChange, onClear }: PetFiltersProps) {
    const [searchType, setSearchType] = useState<FilterType>('nome')
    const [searchValue, setSearchValue] = useState(filters.nome)
    const debouncedValue = useDebounce(searchValue, 300)

    // Apply exclusive filter when debounce triggers OR searchType changes
    useEffect(() => {
        // Construct exclusive filter state
        const newFilters = {
            nome: searchType === 'nome' ? debouncedValue : '',
            raca: searchType === 'raca' ? debouncedValue : ''
        };

        // Only update if actual changes occurred to avoid loops
        if (newFilters.nome !== filters.nome || newFilters.raca !== filters.raca) {
            onFiltersChange(newFilters);
        }
    }, [debouncedValue, searchType]) // Intentionally omit filters to avoid loop, we read them in check

    const handleTypeChange = (value: FilterType) => {
        setSearchType(value);
        // Note: We DO NOT reset searchValue here. We want to persist the input text.
        // The useEffect above [debouncedValue, searchType] will run and apply the switch.
    }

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
                onValueChange={handleTypeChange}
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
