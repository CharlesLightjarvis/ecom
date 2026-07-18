import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Link } from '@inertiajs/react';
import { motion, type Variants } from 'framer-motion';
import {
    ArrowRight,
    RotateCcw,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Star,
    Truck,
} from 'lucide-react';

const trustBadges = [
    { icon: Truck, label: 'Livraison offerte dès 50€' },
    { icon: ShieldCheck, label: 'Paiement 100% sécurisé' },
    { icon: RotateCcw, label: 'Retours gratuits sous 30 jours' },
] as const;

const reviewers = [
    { name: 'Léa', src: 'https://i.pravatar.cc/64?img=47' },
    { name: 'Marc', src: 'https://i.pravatar.cc/64?img=12' },
    { name: 'Sofia', src: 'https://i.pravatar.cc/64?img=32' },
    { name: 'Yanis', src: 'https://i.pravatar.cc/64?img=5' },
] as const;

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.6, staggerChildren: 0.12 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export function Hero() {
    return (
        <section
            className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-background"
            role="region"
            aria-label="Hero boutique en ligne"
        >
            {/* image plein format à droite */}
            <div className="absolute inset-y-0 right-0 z-0 hidden w-[56%] lg:block">
                <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop"
                    alt="Sélection de produits mis en avant dans la boutique"
                    fetchPriority="high"
                    decoding="sync"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/10 to-transparent" />

                {/* badge promo flottant */}
                <Badge className="absolute top-10 left-10 gap-1 rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg">
                    -35% aujourd'hui
                </Badge>

                {/* chip produit flottant */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                    className="absolute bottom-32 left-10 flex items-center gap-3 rounded-xl border border-border bg-background/95 px-4 py-3 shadow-lg backdrop-blur"
                >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                        <p className="text-xs text-muted-foreground">
                            Veste éditée
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                            79€{' '}
                            <span className="text-xs text-muted-foreground line-through">
                                120€
                            </span>
                        </p>
                    </div>
                </motion.div>

                {/* chip avis flottant */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                    className="absolute right-10 bottom-10 flex max-w-48 flex-col gap-1 rounded-xl border border-border bg-background/95 px-4 py-3 shadow-lg backdrop-blur"
                >
                    <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                                key={i}
                                className="h-3.5 w-3.5 fill-primary text-primary"
                                aria-hidden="true"
                            />
                        ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                        « Livraison ultra rapide, produit conforme ! »
                    </p>
                </motion.div>
            </div>

            {/* fond avec dégradés (côté texte) */}
            <div className="pointer-events-none absolute inset-0 z-0">
                <div className="absolute top-0 left-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[140px] dark:bg-primary/[0.1]" />
                <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-foreground/[0.03] blur-[120px] dark:bg-foreground/[0.06]" />
            </div>

            {/* contenu texte & CTA */}
            <div className="relative z-20 w-full px-6 py-24 md:px-8 lg:w-[56%] lg:px-10 xl:px-14">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-xl lg:text-left"
                >
                    <motion.div variants={itemVariants}>
                        <Badge
                            variant="secondary"
                            className="gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase"
                        >
                            <Sparkles
                                className="h-3.5 w-3.5 text-primary"
                                aria-hidden="true"
                            />
                            Nouvelle collection été 2026
                        </Badge>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                    >
                        Le style qui vous
                        <span className="block bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                            ressemble vraiment
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0"
                    >
                        Des milliers de produits sélectionnés avec soin, une
                        livraison express et un service client réactif. Tout
                        ce qu'il vous faut, en un seul clic.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
                    >
                        <Button size="lg" className="group gap-2" asChild>
                            <Link href="/shop">
                                Découvrir la boutique
                                <ArrowRight
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>

                        <Button size="lg" variant="outline" asChild>
                            <Link href="/shop?filter=promotions">
                                Voir les promotions
                            </Link>
                        </Button>
                    </motion.div>

                    {/* avis clients */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
                    >
                        <div className="flex -space-x-3">
                            {reviewers.map((reviewer) => (
                                <Avatar
                                    key={reviewer.name}
                                    className="h-10 w-10 border-2 border-background"
                                >
                                    <AvatarImage
                                        src={reviewer.src}
                                        alt={reviewer.name}
                                    />
                                    <AvatarFallback>
                                        {reviewer.name[0]}
                                    </AvatarFallback>
                                </Avatar>
                            ))}
                        </div>

                        <div className="text-left">
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className="h-4 w-4 fill-primary text-primary"
                                        aria-hidden="true"
                                    />
                                ))}
                                <span className="ml-1 text-sm font-semibold text-foreground">
                                    4.9/5
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                +15 000 clients satisfaits
                            </p>
                        </div>
                    </motion.div>

                    <Separator className="my-10" />

                    {/* réassurance */}
                    <motion.ul
                        variants={itemVariants}
                        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                    >
                        {trustBadges.map(({ icon: Icon, label }) => (
                            <li
                                key={label}
                                className="flex items-center justify-center gap-2.5 text-sm text-muted-foreground lg:justify-start"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                                    <Icon
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                </span>
                                {label}
                            </li>
                        ))}
                    </motion.ul>
                </motion.div>
            </div>
        </section>
    );
}
