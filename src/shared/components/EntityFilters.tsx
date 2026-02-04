import { Input } from "@/shared/ui/input"
import { Button } from "@/shared/ui/button"
import { Search, X } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { useDebounce } from "@/shared/hooks/useDebounce"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shared/ui/select"

export interface FilterOption {
    label: string
    value: string
}

interface EntityFiltersProps<T extends Record<string, string>> {
    filters: T
    onFiltersChange: (filters: T) => void
    onClear: () => void
    filterOptions: FilterOption[]
    placeholder?: string
}

export function EntityFilters<T extends Record<string, string>>({
    filters,
    onFiltersChange,
    onClear,
    filterOptions,
    placeholder = "Buscar por ..."
}: EntityFiltersProps<T>) {
    const initialType = filterOptions.find(opt => filters[opt.value])?.value || filterOptions[0].value
    const initialValue = filters[initialType] || ''

    const [searchType, setSearchType] = useState<string>(initialType)
    const [searchValue, setSearchValue] = useState<string>(initialValue)
    const debouncedValue = useDebounce(searchValue, 300)

    const lastEmittedValue = useRef<string | null>(null)

    useEffect(() => {
        const currentActiveType = filterOptions.find(opt => filters[opt.value])?.value

        if (!currentActiveType) {
            if (searchValue !== '') {
                setSearchValue('')
            }
        } else if (currentActiveType === searchType) {
            const targetValue = filters[currentActiveType]
            if (targetValue !== searchValue && targetValue !== lastEmittedValue.current) {
                setSearchValue(targetValue)
            }
        }

    }, [filters, filterOptions, searchType])

    const filtersRef = useRef(filters)
    useEffect(() => {
        filtersRef.current = filters
    }, [filters])

    useEffect(() => {
        const newFilters = filterOptions.reduce((acc, option) => {
            acc[option.value] = option.value === searchType ? debouncedValue : ''
            return acc
        }, {} as Record<string, string>) as T;

        const hasChanged = filterOptions.some(opt => newFilters[opt.value] !== filtersRef.current[opt.value])

        if (hasChanged) {
            lastEmittedValue.current = debouncedValue
            onFiltersChange(newFilters);
        }
    }, [debouncedValue, searchType, filterOptions])

    const handleTypeChange = (value: string) => {
        setSearchType(value)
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
                    placeholder={placeholder}
                    className="pl-8 pr-10 bg-white dark:bg-zinc-950 [&::-webkit-search-cancel-button]:appearance-none"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                />
                {searchValue && (
                    <Button
                        type="button"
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
                    <SelectValue placeholder="Filtrar por" />
                </SelectTrigger>
                <SelectContent>
                    {filterOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
