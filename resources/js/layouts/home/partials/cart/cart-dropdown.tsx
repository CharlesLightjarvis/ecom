import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { Link } from '@inertiajs/react';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { CartDropdownItem } from './cart-dropdown-item';
import { cartItems as initialCartItems, getCartSubtotal } from './data';

const MAX_VISIBLE_ITEMS = 5;

export function CartDropdown() {
    const [items, setItems] = useState(initialCartItems);

    const handleQuantityChange = (id: string, quantity: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity } : item,
            ),
        );
    };

    const handleRemove = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const visibleItems = items.slice(0, MAX_VISIBLE_ITEMS);
    const hiddenCount = items.length - visibleItems.length;
    const subtotal = getCartSubtotal(items);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    size="icon"
                    variant="ghost"
                    className="relative"
                    aria-label="Voir le panier"
                >
                    <ShoppingCart className="h-4.5 w-4.5" aria-hidden="true" />
                    {totalCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-4.5 min-w-4.5 justify-center rounded-full p-0 text-[10px]">
                            {totalCount}
                        </Badge>
                    )}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-80 p-0">
                {items.length === 0 ? (
                    <p className="p-6 text-center text-sm text-muted-foreground">
                        Votre panier est vide
                    </p>
                ) : (
                    <>
                        <div className="flex flex-col gap-4 p-4">
                            {visibleItems.map((item) => (
                                <CartDropdownItem
                                    key={item.id}
                                    item={item}
                                    onQuantityChange={handleQuantityChange}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>

                        {hiddenCount > 0 && (
                            <p className="px-4 pb-2 text-xs text-muted-foreground">
                                +{hiddenCount} autre
                                {hiddenCount > 1 ? 's' : ''} article
                                {hiddenCount > 1 ? 's' : ''}
                            </p>
                        )}

                        <Separator />

                        <div className="flex items-center justify-between p-4">
                            <span className="text-sm font-medium text-muted-foreground">
                                Sous-total
                            </span>
                            <span className="text-base font-semibold text-foreground">
                                {subtotal}€
                            </span>
                        </div>

                        <div className="p-4 pt-0">
                            <Button className="w-full" asChild>
                                <Link href="/cart">Voir le panier</Link>
                            </Button>
                        </div>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
