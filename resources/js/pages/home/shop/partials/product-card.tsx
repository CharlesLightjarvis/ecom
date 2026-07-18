import { Badge } from '@/components/ui/badge';
import { Link } from '@inertiajs/react';
import { ShoppingBag, Star } from 'lucide-react';
import type { Product } from './data';

export function ProductCard({ product }: { product: Product }) {
    return (
        <Link
            href={`/shop/${product.slug}`}
            className="group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-2xl border border-border"
        >
            <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            {product.badge && (
                <Badge className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow">
                    {product.badge}
                </Badge>
            )}

            <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                <div>
                    <p className="text-xs text-white/70 capitalize">
                        {product.brand}
                    </p>
                    <h3 className="text-lg font-semibold text-white">
                        {product.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                        <span className="font-semibold text-white">
                            {product.price}€
                        </span>
                        {product.oldPrice && (
                            <span className="text-xs text-white/50 line-through">
                                {product.oldPrice}€
                            </span>
                        )}
                        <span className="flex items-center gap-1 text-xs">
                            <Star
                                className="h-3 w-3 fill-amber-400 text-amber-400"
                                aria-hidden="true"
                            />
                            {product.rating.toFixed(1)}
                        </span>
                    </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-white/25">
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
            </div>
        </Link>
    );
}
