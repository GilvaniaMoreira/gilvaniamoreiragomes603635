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
    // Determine the current active filter type based on which filter has a value, or default to the first option
    const initialType = filterOptions.find(opt => filters[opt.value])?.value || filterOptions[0].value

    // Initialize search value based on the current active filter
    const initialValue = filters[initialType] || ''

    const [searchType, setSearchType] = useState<string>(initialType)
    const [searchValue, setSearchValue] = useState<string>(initialValue)
    const debouncedValue = useDebounce(searchValue, 300)

    // We need to track what we just sent to the parent to avoid "echo" updates
    // where the parent sends back the same value we just told it about.
    const lastEmittedValue = useRef<string | null>(null)

    // Sync from props (Parent -> Child)
    useEffect(() => {
        const currentActiveType = filterOptions.find(opt => filters[opt.value])?.value

        if (!currentActiveType) {
            // All filters are empty -> Clear
            if (searchValue !== '') {
                setSearchValue('')
            }
        } else if (currentActiveType === searchType) {
            // Active type matches -> Sync value if different from local and last emitted
            const targetValue = filters[currentActiveType]
            if (targetValue !== searchValue && targetValue !== lastEmittedValue.current) {
                setSearchValue(targetValue)
            }
        }
        // else: Active type matches a DIFFERENT filter. 
        // This usually means we just switched type locally and are waiting for parent to update.
        // We should NOT clear the value here, otherwise we lose the text the user wants to search with new type.

    }, [filters, filterOptions, searchType]) // Removed debouncedValue from deps

    // Keep a ref of filters to access latest value in effect without triggering it
    const filtersRef = useRef(filters)
    useEffect(() => {
        filtersRef.current = filters
    }, [filters])

    // Sync to parent (Child -> Parent)
    useEffect(() => {
        // Construct new filters state
        const newFilters = filterOptions.reduce((acc, option) => {
            acc[option.value] = option.value === searchType ? debouncedValue : ''
            return acc
        }, {} as Record<string, string>) as T;

        // Check if actually changed to avoid infinite loops
        // Use filtersRef to compare against latest props without triggering effect on prop change
        const hasChanged = filterOptions.some(opt => newFilters[opt.value] !== filtersRef.current[opt.value])

        if (hasChanged) {
            lastEmittedValue.current = debouncedValue
            onFiltersChange(newFilters);
        }
    }, [debouncedValue, searchType, filterOptions])

    const handleTypeChange = (value: string) => {
        setSearchType(value);
        // We keep the search text when switching types, user verification logic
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
