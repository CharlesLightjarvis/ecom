import {
    cartItems as initialCartItems,
    getItemPrice,
} from '@/layouts/home/partials/cart/data';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { CartItemRow } from './partials/cart-item-row';
import { CartSummary } from './partials/cart-summary';
import { EmptyCart } from './partials/empty-cart';

export default function Cart() {
    const [items, setItems] = useState(initialCartItems);

    const handleQuantityChange = (id: string, quantity: number) => {
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, quantity } : item)),
        );
    };

    const handleRemove = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    const subtotal = items.reduce(
        (sum, item) => sum + getItemPrice(item) * item.quantity,
        0,
    );

    return (
        <>
            <Head title="Panier" />

            <div className="px-6 py-10 md:px-8 lg:px-10 xl:px-14">
                <h1 className="mb-8 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    Mon panier
                </h1>

                {items.length === 0 ? (
                    <EmptyCart />
                ) : (
                    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
                        <div className="divide-y divide-border">
                            {items.map((item) => (
                                <CartItemRow
                                    key={item.id}
                                    item={item}
                                    onQuantityChange={handleQuantityChange}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>

                        <div>
                            <CartSummary subtotal={subtotal} />
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
