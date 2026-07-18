import { Button } from '@/components/ui/button';
import type { Product } from './data';
import { ProductCard } from './product-card';

type ProductGridProps = {
    products: Product[];
    onReset: () => void;
};

export function ProductGrid({ products, onReset }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-24 text-center">
                <p className="text-base font-semibold text-foreground">
                    Aucun produit ne correspond à ces filtres
                </p>
                <p className="max-w-sm text-sm text-muted-foreground">
                    Essayez d'élargir votre sélection ou réinitialisez les
                    filtres pour voir tous nos produits.
                </p>
                <Button variant="outline" size="sm" onClick={onReset}>
                    Réinitialiser les filtres
                </Button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
