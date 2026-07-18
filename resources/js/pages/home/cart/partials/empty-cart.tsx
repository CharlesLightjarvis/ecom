import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { ShoppingCart } from 'lucide-react';

export function EmptyCart() {
    return (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <ShoppingCart className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
                <p className="text-lg font-semibold text-foreground">
                    Votre panier est vide
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                    Parcourez la boutique pour trouver votre bonheur.
                </p>
            </div>
            <Button asChild>
                <Link href="/shop">Voir la boutique</Link>
            </Button>
        </div>
    );
}
