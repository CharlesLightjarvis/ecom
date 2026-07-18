import { Button } from '@/components/ui/button';
import { getItemPrice, type CartItem } from '@/layouts/home/partials/cart/data';
import { Link } from '@inertiajs/react';
import { Minus, Plus, Trash2 } from 'lucide-react';

type CartItemRowProps = {
    item: CartItem;
    onQuantityChange: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
};

export function CartItemRow({
    item,
    onQuantityChange,
    onRemove,
}: CartItemRowProps) {
    const price = getItemPrice(item);
    const variant = item.product.variants.find(
        (v) => v.label === item.variantLabel,
    );
    const maxStock = variant?.stock ?? 99;

    return (
        <div className="flex gap-4 py-6">
            <Link href={`/shop/${item.product.slug}`} className="shrink-0">
                <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-24 w-24 rounded-xl border border-border object-cover"
                />
            </Link>

            <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <Link
                            href={`/shop/${item.product.slug}`}
                            className="text-sm font-semibold text-foreground hover:text-primary"
                        >
                            {item.product.name}
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {item.variantLabel}
                        </p>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemove(item.id)}
                        aria-label="Retirer l'article"
                    >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-input">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="rounded-r-none"
                            onClick={() =>
                                onQuantityChange(
                                    item.id,
                                    Math.max(1, item.quantity - 1),
                                )
                            }
                            aria-label="Diminuer la quantité"
                        >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium tabular-nums">
                            {item.quantity}
                        </span>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="rounded-l-none"
                            onClick={() =>
                                onQuantityChange(
                                    item.id,
                                    Math.min(maxStock, item.quantity + 1),
                                )
                            }
                            disabled={item.quantity >= maxStock}
                            aria-label="Augmenter la quantité"
                        >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                    </div>

                    <span className="text-sm font-semibold text-foreground">
                        {price * item.quantity}€
                    </span>
                </div>
            </div>
        </div>
    );
}
