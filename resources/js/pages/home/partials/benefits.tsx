import { Badge } from '@/components/ui/badge';
import { motion, type Variants } from 'framer-motion';
import {
    BadgeCheck,
    Headset,
    RotateCcw,
    ShieldCheck,
    Truck,
} from 'lucide-react';

const benefits = [
    {
        icon: Truck,
        title: 'Livraison rapide 24-48h',
        description:
            'Vos commandes préparées et expédiées sous 24h, livrées partout en France et en Europe.',
        span: 'lg:col-span-2 lg:row-span-2',
        featured: true,
    },
    {
        icon: ShieldCheck,
        title: 'Paiement 100% sécurisé',
        description:
            'Transactions chiffrées et partenaires certifiés pour des achats en toute confiance.',
        span: '',
        featured: false,
    },
    {
        icon: RotateCcw,
        title: 'Retours gratuits 30 jours',
        description:
            'Un produit ne convient pas ? Renvoyez-le gratuitement, sans justification.',
        span: '',
        featured: false,
    },
    {
        icon: Headset,
        title: 'Support client réactif',
        description:
            'Une équipe disponible 7j/7 par chat, email ou téléphone.',
        span: '',
        featured: false,
    },
    {
        icon: BadgeCheck,
        title: 'Qualité garantie',
        description:
            'Chaque produit est contrôlé avant expédition pour garantir votre satisfaction.',
        span: '',
        featured: false,
    },
] as const;

const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export function Benefits() {
    return (
        <section className="relative py-24 md:py-32">
            <div className="px-6 md:px-8 lg:px-10 xl:px-14">
                {/* en-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-12 text-center"
                >
                    <Badge
                        variant="secondary"
                        className="mb-5 gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase"
                    >
                        Pourquoi nous choisir
                    </Badge>
                    <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                        Une expérience d'achat pensée pour vous
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Au-delà des produits, nous soignons chaque étape de
                        votre parcours d'achat pour vous offrir une
                        tranquillité totale.
                    </p>
                </motion.div>

                {/* grille bento */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid auto-rows-[180px] gap-4 lg:grid-cols-4 lg:auto-rows-[160px]"
                >
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;

                        if (benefit.featured) {
                            return (
                                <motion.div
                                    key={benefit.title}
                                    variants={itemVariants}
                                    className={benefit.span}
                                >
                                    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border p-6">
                                        <img
                                            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop"
                                            alt=""
                                            aria-hidden="true"
                                            loading="lazy"
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

                                        <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
                                            <Icon
                                                className="h-7 w-7"
                                                aria-hidden="true"
                                            />
                                        </span>

                                        <div className="relative z-10">
                                            <h3 className="text-2xl font-semibold text-white">
                                                {benefit.title}
                                            </h3>
                                            <p className="mt-1.5 max-w-xs text-base leading-relaxed text-white/80">
                                                {benefit.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        }

                        return (
                            <motion.div
                                key={benefit.title}
                                variants={itemVariants}
                                className={benefit.span}
                            >
                                <div className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                                        <Icon
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </span>

                                    <div>
                                        <h3 className="text-base font-semibold text-foreground">
                                            {benefit.title}
                                        </h3>
                                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
