import { products, type Product } from '@/pages/home/shop/partials/data';

export type CartItem = {
    id: string;
    product: Product;
    variantLabel: string;
    quantity: number;
};

export const cartItems: CartItem[] = [
    { id: '1', product: products[0], variantLabel: 'M', quantity: 1 },
    { id: '2', product: products[3], variantLabel: '42', quantity: 2 },
    { id: '3', product: products[1], variantLabel: 'Noir', quantity: 1 },
    { id: '4', product: products[9], variantLabel: 'Rouge', quantity: 1 },
];

export function getItemPrice(item: CartItem): number {
    const variant = item.product.variants.find(
        (v) => v.label === item.variantLabel,
    );
    return variant?.priceOverride ?? item.product.price;
}

export function getCartSubtotal(items: CartItem[]): number {
    return items.reduce(
        (sum, item) => sum + getItemPrice(item) * item.quantity,
        0,
    );
}
