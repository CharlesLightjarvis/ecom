import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { CreditCard, PackageCheck, Search, ShoppingCart } from 'lucide-react';

const steps = [
    {
        icon: Search,
        title: 'Parcourez le catalogue',
        description:
            'Explorez des milliers de produits, filtrez par catégorie et trouvez rapidement ce qu’il vous faut.',
    },
    {
        icon: ShoppingCart,
        title: 'Ajoutez au panier',
        description:
            'Sélectionnez vos articles préférés et ajustez quantités, tailles ou couleurs en un instant.',
    },
    {
        icon: CreditCard,
        title: 'Payez en toute sécurité',
        description:
            'Réglez votre commande par carte, virement ou paiement en plusieurs fois, en toute confiance.',
    },
    {
        icon: PackageCheck,
        title: 'Recevez votre colis',
        description:
            'Suivez votre livraison en temps réel jusqu’à la réception, où que vous soyez.',
    },
] as const;

export function Steps() {
    return (
        <section className="relative py-24 md:py-32">
            <div className="px-6 md:px-8 lg:px-10 xl:px-14">
                {/* en-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-20 text-center"
                >
                    <Badge
                        variant="secondary"
                        className="mb-5 gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase"
                    >
                        Comment ça marche
                    </Badge>
                    <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                        Commander n'a jamais été aussi simple
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        De la découverte du produit à la livraison chez vous,
                        quatre étapes suffisent.
                    </p>
                </motion.div>

                {/* timeline */}
                <div className="relative">
                    <div className="absolute top-[2.6rem] right-0 left-0 hidden h-px bg-border lg:block" />

                    <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 28 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-60px' }}
                                    transition={{
                                        duration: 0.6,
                                        ease: 'easeOut',
                                        delay: index * 0.12,
                                    }}
                                    className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
                                >
                                    <div className="relative z-10 mb-6 flex h-[5.2rem] w-[5.2rem] items-center justify-center rounded-2xl border border-border bg-background">
                                        <Icon
                                            className="h-7 w-7 text-primary"
                                            aria-hidden="true"
                                        />
                                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                            {index + 1}
                                        </span>
                                    </div>

                                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {step.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
