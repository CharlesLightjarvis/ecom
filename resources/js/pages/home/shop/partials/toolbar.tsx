import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Filters, type FiltersState } from './filters';

export type SortOption =
    | 'relevance'
    | 'price-asc'
    | 'price-desc'
    | 'rating'
    | 'newest';

const sortLabels: Record<SortOption, string> = {
    relevance: 'Pertinence',
    'price-asc': 'Prix croissant',
    'price-desc': 'Prix décroissant',
    rating: 'Meilleures notes',
    newest: 'Nouveautés',
};

type ToolbarProps = FiltersState & {
    resultCount: number;
    sortBy: SortOption;
    onSortChange: (value: SortOption) => void;
    onCategoryToggle: (slug: string) => void;
    onBrandToggle: (brand: string) => void;
    onPriceRangeChange: (range: [number, number]) => void;
    onMinRatingChange: (rating: number) => void;
    onReset: () => void;
};

export function Toolbar({
    resultCount,
    sortBy,
    onSortChange,
    ...filterProps
}: ToolbarProps) {
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    return (
        <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                    {resultCount}
                </span>{' '}
                produit{resultCount > 1 ? 's' : ''} trouvé
                {resultCount > 1 ? 's' : ''}
            </p>

            <div className="flex items-center gap-2">
                <Sheet
                    open={mobileFiltersOpen}
                    onOpenChange={setMobileFiltersOpen}
                >
                    <SheetTrigger asChild>
                        <Button
                            variant="outline"
                            size="sm"
                            className="gap-2 md:hidden"
                        >
                            <SlidersHorizontal
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                            Filtres
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80 sm:max-w-80">
                        <SheetHeader>
                            <SheetTitle>Filtres</SheetTitle>
                        </SheetHeader>
                        <div className="overflow-y-auto px-4 pb-6">
                            <Filters {...filterProps} />
                        </div>
                    </SheetContent>
                </Sheet>

                <Select
                    value={sortBy}
                    onValueChange={(value) => onSortChange(value as SortOption)}
                >
                    <SelectTrigger className="w-[180px]" size="sm">
                        <SelectValue placeholder="Trier par" />
                    </SelectTrigger>
                    <SelectContent align="end">
                        {Object.entries(sortLabels).map(([value, label]) => (
                            <SelectItem key={value} value={value}>
                                {label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
