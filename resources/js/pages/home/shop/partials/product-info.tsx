import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
    Minus,
    Plus,
    RotateCcw,
    ShieldCheck,
    ShoppingBag,
    Star,
    Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Product } from './data';

const trustBadges = [
    { icon: Truck, label: 'Livraison offerte dès 50€' },
    { icon: ShieldCheck, label: 'Paiement 100% sécurisé' },
    { icon: RotateCcw, label: 'Retours gratuits sous 30 jours' },
] as const;

type ProductInfoProps = {
    product: Product;
    images: string[];
    activeImageIndex: number;
    onSelectImage: (index: number) => void;
};

export function ProductInfo({
    product,
    images,
    activeImageIndex,
    onSelectImage,
}: ProductInfoProps) {
    const [selectedVariantId, setSelectedVariantId] = useState(
        product.variants[0]?.id,
    );
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    const selectedVariant = useMemo(
        () => product.variants.find((v) => v.id === selectedVariantId),
        [product.variants, selectedVariantId],
    );

    const price = selectedVariant?.priceOverride ?? product.price;
    const inStock = (selectedVariant?.stock ?? 0) > 0;
    const hasSingleDefaultVariant =
        product.variants.length === 1 && product.variants[0].id === 'default';

    const handleSelectVariant = (id: string, stock: number) => {
        if (stock === 0) return;
        setSelectedVariantId(id);
        setQuantity(1);
        setAdded(false);
    };

    const handleAddToCart = () => {
        if (!inStock) return;
        setAdded(true);
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <p className="text-sm font-medium text-muted-foreground capitalize">
                    {product.brand}
                </p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    {product.name}
                </h1>

                <div className="mt-3 flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                                key={i}
                                className={cn(
                                    'h-4 w-4',
                                    i < Math.round(product.rating)
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-muted-foreground/30',
                                )}
                                aria-hidden="true"
                            />
                        ))}
                    </div>
                    <span className="font-medium text-foreground">
                        {product.rating.toFixed(1)}
                    </span>
                    <span className="text-muted-foreground">
                        ({product.reviewCount} avis)
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-semibold text-foreground">
                        {price}€
                    </span>
                    {product.oldPrice && !selectedVariant?.priceOverride && (
                        <span className="text-lg text-muted-foreground line-through">
                            {product.oldPrice}€
                        </span>
                    )}
                </div>

                {images.length > 1 && (
                    <div className="flex items-center gap-2">
                        {images.map((image, index) => (
                            <button
                                key={image}
                                type="button"
                                onClick={() => onSelectImage(index)}
                                aria-label={`Voir l'image ${index + 1}`}
                                aria-current={index === activeImageIndex}
                                className={cn(
                                    'h-11 w-11 shrink-0 overflow-hidden rounded-lg border-2 transition-colors',
                                    index === activeImageIndex
                                        ? 'border-primary'
                                        : 'border-transparent hover:border-border',
                                )}
                            >
                                <img
                                    src={image}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-full w-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <Separator />

            {/* variantes */}
            {!hasSingleDefaultVariant && (
                <div className="flex flex-col gap-3">
                    <h2 className="text-sm font-semibold text-foreground">
                        {product.category === 'mode' ||
                        product.category === 'sport'
                            ? 'Taille'
                            : 'Options'}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {product.variants.map((variant) => {
                            const isSelected = variant.id === selectedVariantId;
                            const isOutOfStock = variant.stock === 0;

                            return (
                                <button
                                    key={variant.id}
                                    type="button"
                                    disabled={isOutOfStock}
                                    onClick={() =>
                                        handleSelectVariant(
                                            variant.id,
                                            variant.stock,
                                        )
                                    }
                                    className={cn(
                                        'min-w-11 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors',
                                        isSelected
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-background text-foreground hover:border-primary/50',
                                        isOutOfStock &&
                                            'cursor-not-allowed border-border text-muted-foreground line-through opacity-50 hover:border-border',
                                    )}
                                >
                                    {variant.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* stock */}
            <p
                className={cn(
                    'text-sm font-medium',
                    inStock ? 'text-emerald-600' : 'text-destructive',
                )}
            >
                {inStock
                    ? selectedVariant && selectedVariant.stock <= 5
                        ? `Plus que ${selectedVariant.stock} en stock`
                        : 'En stock'
                    : 'Rupture de stock'}
            </p>

            {/* quantité + cta */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex items-center rounded-lg border border-input">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="rounded-r-none"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        disabled={!inStock}
                        aria-label="Diminuer la quantité"
                    >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <span className="w-10 text-center text-sm font-medium tabular-nums">
                        {quantity}
                    </span>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="rounded-l-none"
                        onClick={() =>
                            setQuantity((q) =>
                                Math.min(selectedVariant?.stock ?? 1, q + 1),
                            )
                        }
                        disabled={
                            !inStock ||
                            quantity >= (selectedVariant?.stock ?? 1)
                        }
                        aria-label="Augmenter la quantité"
                    >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                </div>

                <Button
                    size="lg"
                    className="flex-1 gap-2"
                    disabled={!inStock}
                    onClick={handleAddToCart}
                >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    {added ? 'Ajouté au panier' : 'Ajouter au panier'}
                </Button>
            </div>

            <Separator />

            <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description}
            </p>

            <Separator />

            <ul className="flex flex-col gap-3">
                {trustBadges.map(({ icon: Icon, label }) => (
                    <li
                        key={label}
                        className="flex items-center gap-2.5 text-sm text-muted-foreground"
                    >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {label}
                    </li>
                ))}
            </ul>
        </div>
    );
}
