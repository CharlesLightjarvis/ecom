import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { Filters, type FiltersState } from './partials/filters';
import { products as allProducts } from './partials/data';
import { ProductGrid } from './partials/product-grid';
import { ShopPagination } from './partials/shop-pagination';
import { Toolbar, type SortOption } from './partials/toolbar';

const PAGE_SIZE = 8;

const defaultFilters: FiltersState = {
    selectedCategories: [],
    selectedBrands: [],
    priceRange: [0, 500],
    minRating: 0,
};

function initialFilters(): FiltersState {
    if (typeof window === 'undefined') {
        return defaultFilters;
    }

    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');

    return {
        ...defaultFilters,
        selectedCategories: category ? [category] : [],
    };
}

export default function Shop() {
    const [filters, setFilters] = useState<FiltersState>(initialFilters);
    const [sortBy, setSortBy] = useState<SortOption>('relevance');
    const [currentPage, setCurrentPage] = useState(1);

    const toggleCategory = (slug: string) => {
        setFilters((prev) => ({
            ...prev,
            selectedCategories: prev.selectedCategories.includes(slug)
                ? prev.selectedCategories.filter((c) => c !== slug)
                : [...prev.selectedCategories, slug],
        }));
        setCurrentPage(1);
    };

    const toggleBrand = (brand: string) => {
        setFilters((prev) => ({
            ...prev,
            selectedBrands: prev.selectedBrands.includes(brand)
                ? prev.selectedBrands.filter((b) => b !== brand)
                : [...prev.selectedBrands, brand],
        }));
        setCurrentPage(1);
    };

    const setPriceRange = (priceRange: [number, number]) => {
        setFilters((prev) => ({ ...prev, priceRange }));
        setCurrentPage(1);
    };

    const setMinRating = (minRating: number) => {
        setFilters((prev) => ({ ...prev, minRating }));
        setCurrentPage(1);
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        setCurrentPage(1);
    };

    const filteredProducts = useMemo(() => {
        const result = allProducts.filter((product) => {
            if (
                filters.selectedCategories.length > 0 &&
                !filters.selectedCategories.includes(product.category)
            ) {
                return false;
            }
            if (
                filters.selectedBrands.length > 0 &&
                !filters.selectedBrands.includes(product.brand)
            ) {
                return false;
            }
            if (
                product.price < filters.priceRange[0] ||
                product.price > filters.priceRange[1]
            ) {
                return false;
            }
            if (filters.minRating > 0 && product.rating < filters.minRating) {
                return false;
            }
            return true;
        });

        switch (sortBy) {
            case 'price-asc':
                return [...result].sort((a, b) => a.price - b.price);
            case 'price-desc':
                return [...result].sort((a, b) => b.price - a.price);
            case 'rating':
                return [...result].sort((a, b) => b.rating - a.rating);
            case 'newest':
                return [...result].sort((a, b) => b.id - a.id);
            default:
                return result;
        }
    }, [filters, sortBy]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredProducts.length / PAGE_SIZE),
    );
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
    );

    const filterHandlers = {
        ...filters,
        onCategoryToggle: toggleCategory,
        onBrandToggle: toggleBrand,
        onPriceRangeChange: setPriceRange,
        onMinRatingChange: setMinRating,
        onReset: resetFilters,
    };

    return (
        <>
            <Head title="Boutique" />

            <div className="px-6 py-10 md:px-8 lg:px-10 xl:px-14">
                <div className="mb-8">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                        Boutique
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Découvrez notre sélection de produits.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-[240px_1fr]">
                    {/* filtres — sticky sur desktop */}
                    <aside className="hidden md:block">
                        <div className="sticky top-24">
                            <Filters {...filterHandlers} />
                        </div>
                    </aside>

                    {/* contenu principal */}
                    <div>
                        <Toolbar
                            resultCount={filteredProducts.length}
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                            {...filterHandlers}
                        />

                        <ProductGrid
                            products={paginatedProducts}
                            onReset={resetFilters}
                        />

                        <div className="mt-10">
                            <ShopPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
