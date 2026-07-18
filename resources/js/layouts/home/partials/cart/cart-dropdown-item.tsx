import { Minus, Plus, Trash2 } from 'lucide-react';
import { getItemPrice, type CartItem } from './data';

type CartDropdownItemProps = {
    item: CartItem;
    onQuantityChange: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
};

export function CartDropdownItem({
    item,
    onQuantityChange,
    onRemove,
}: CartDropdownItemProps) {
    const variant = item.product.variants.find(
        (v) => v.label === item.variantLabel,
    );
    const maxStock = variant?.stock ?? 99;

    return (
        <div className="flex items-start gap-3">
            <img
                src={item.product.image}
                alt={item.product.name}
                className="h-14 w-14 shrink-0 rounded-lg border border-border object-cover"
            />
            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                    {item.product.name}
                </p>
                <p className="mb-1.5 text-xs text-muted-foreground">
                    {item.variantLabel}
                </p>
                <div className="inline-flex items-center gap-2 rounded-md border border-input px-1 py-0.5">
                    <button
                        type="button"
                        onClick={() =>
                            onQuantityChange(
                                item.id,
                                Math.max(1, item.quantity - 1),
                            )
                        }
                        aria-label="Diminuer la quantité"
                        className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <span className="w-4 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                    </span>
                    <button
                        type="button"
                        onClick={() =>
                            onQuantityChange(
                                item.id,
                                Math.min(maxStock, item.quantity + 1),
                            )
                        }
                        disabled={item.quantity >= maxStock}
                        aria-label="Augmenter la quantité"
                        className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
                    >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>
                </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
                <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="Retirer l'article"
                    className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="text-sm font-semibold text-foreground">
                    {getItemPrice(item) * item.quantity}€
                </span>
            </div>
        </div>
    );
}
