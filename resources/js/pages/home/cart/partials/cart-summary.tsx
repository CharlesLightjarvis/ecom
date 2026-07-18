import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export function CartSummary({ subtotal }: { subtotal: number }) {
    const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 4.99;
    const total = subtotal + shipping;

    return (
        <div className="rounded-2xl border border-border p-6">
            <h2 className="text-base font-semibold text-foreground">
                Récapitulatif
            </h2>

            <div className="mt-4 flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                    <span>Sous-total</span>
                    <span className="text-foreground">
                        {subtotal.toFixed(2)}€
                    </span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                    <span>Livraison</span>
                    <span className="text-foreground">
                        {shipping === 0
                            ? 'Offerte'
                            : `${shipping.toFixed(2)}€`}
                    </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between text-base font-semibold text-foreground">
                    <span>Total</span>
                    <span>{total.toFixed(2)}€</span>
                </div>
            </div>

            <Button size="lg" className="mt-6 w-full" disabled={subtotal === 0}>
                Passer la commande
            </Button>

            <p className="mt-3 text-center text-xs text-muted-foreground">
                Livraison offerte dès 50€ d'achat
            </p>
        </div>
    );
}
