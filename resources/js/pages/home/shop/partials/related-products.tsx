import type { Product } from './data';
import { ProductCard } from './product-card';

export function RelatedProducts({ products }: { products: Product[] }) {
    if (products.length === 0) {
        return null;
    }

    return (
        <div className="mt-20">
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground">
                Vous aimerez aussi
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
