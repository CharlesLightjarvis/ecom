import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Star } from 'lucide-react';
import { brands, categories } from './data';

export type FiltersState = {
    selectedCategories: string[];
    selectedBrands: string[];
    priceRange: [number, number];
    minRating: number;
};

type FiltersProps = FiltersState & {
    onCategoryToggle: (slug: string) => void;
    onBrandToggle: (brand: string) => void;
    onPriceRangeChange: (range: [number, number]) => void;
    onMinRatingChange: (rating: number) => void;
    onReset: () => void;
};

const ratingOptions = [4, 3, 2] as const;

export function Filters({
    selectedCategories,
    selectedBrands,
    priceRange,
    minRating,
    onCategoryToggle,
    onBrandToggle,
    onPriceRangeChange,
    onMinRatingChange,
    onReset,
}: FiltersProps) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-foreground">
                    Filtres
                </h2>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onReset}
                    className="h-auto p-0 text-xs text-muted-foreground hover:bg-transparent hover:text-foreground"
                >
                    Réinitialiser
                </Button>
            </div>

            <Separator />

            {/* catégories */}
            <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                    Catégories
                </h3>
                <div className="flex flex-col gap-2.5">
                    {categories.map((category) => (
                        <div
                            key={category.slug}
                            className="flex items-center gap-2.5"
                        >
                            <Checkbox
                                id={`category-${category.slug}`}
                                checked={selectedCategories.includes(
                                    category.slug,
                                )}
                                onCheckedChange={() =>
                                    onCategoryToggle(category.slug)
                                }
                            />
                            <Label
                                htmlFor={`category-${category.slug}`}
                                className="text-sm font-normal text-muted-foreground"
                            >
                                {category.label}
                            </Label>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />

            {/* prix */}
            <div className="flex flex-col gap-4">
                <h3 className="text-sm font-semibold text-foreground">
                    Prix
                </h3>
                <Slider
                    min={0}
                    max={500}
                    step={10}
                    value={priceRange}
                    onValueChange={(value) =>
                        onPriceRangeChange(value as [number, number])
                    }
                />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{priceRange[0]}€</span>
                    <span>{priceRange[1]}€</span>
                </div>
            </div>

            <Separator />

            {/* marques */}
            <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                    Marques
                </h3>
                <div className="flex flex-col gap-2.5">
                    {brands.map((brand) => (
                        <div key={brand} className="flex items-center gap-2.5">
                            <Checkbox
                                id={`brand-${brand}`}
                                checked={selectedBrands.includes(brand)}
                                onCheckedChange={() => onBrandToggle(brand)}
                            />
                            <Label
                                htmlFor={`brand-${brand}`}
                                className="text-sm font-normal text-muted-foreground"
                            >
                                {brand}
                            </Label>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />

            {/* note minimum */}
            <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                    Note minimum
                </h3>
                <div className="flex flex-col gap-1.5">
                    {ratingOptions.map((rating) => (
                        <button
                            key={rating}
                            type="button"
                            onClick={() =>
                                onMinRatingChange(
                                    minRating === rating ? 0 : rating,
                                )
                            }
                            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm transition-colors ${
                                minRating === rating
                                    ? 'bg-accent text-foreground'
                                    : 'text-muted-foreground hover:bg-accent/50'
                            }`}
                        >
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    className={`h-3.5 w-3.5 ${
                                        i < rating
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'text-muted-foreground/30'
                                    }`}
                                    aria-hidden="true"
                                />
                            ))}
                            <span>et plus</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
