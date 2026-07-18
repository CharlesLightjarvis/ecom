import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';

type Product = {
    id: number;
    name: string;
    category: string;
    image: string;
    price: number;
    oldPrice?: number;
    rating: number;
    reviewCount: number;
    badge?: string;
};

const products: Product[] = [
    {
        id: 1,
        name: 'Veste Oversize Éditée',
        category: 'Mode & Vêtements',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
        price: 79,
        oldPrice: 120,
        rating: 4.9,
        reviewCount: 386,
        badge: '-35%',
    },
    {
        id: 2,
        name: 'Casque Audio Sans Fil',
        category: 'Électronique',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        price: 129,
        oldPrice: 169,
        rating: 4.8,
        reviewCount: 512,
        badge: 'Best-seller',
    },
    {
        id: 3,
        name: 'Lampe Céramique Artisanale',
        category: 'Maison & Déco',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
        price: 59,
        rating: 4.7,
        reviewCount: 204,
    },
    {
        id: 4,
        name: 'Sneakers Édition Limitée',
        category: 'Sport & Loisirs',
        image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80',
        price: 99,
        oldPrice: 140,
        rating: 4.9,
        reviewCount: 671,
        badge: 'Nouveau',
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

export function BestSellers() {
    return (
        <section className="relative bg-muted/30 py-24 md:py-32">
            <div className="px-6 md:px-8 lg:px-10 xl:px-14">
                {/* en-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
                >
                    <div className="max-w-xl">
                        <Badge
                            variant="secondary"
                            className="mb-5 gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase"
                        >
                            Best-sellers
                        </Badge>
                        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                            Les produits préférés de nos clients
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Sélectionnés, testés et plébiscités par notre
                            communauté.
                        </p>
                    </div>

                    <Button variant="outline" className="w-fit" asChild>
                        <Link href="/shop">
                            Voir toute la boutique
                            <ArrowRight
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                        </Link>
                    </Button>
                </motion.div>

                {/* grille produits */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {products.map((product) => (
                        <motion.div key={product.id} variants={itemVariants}>
                            <Link
                                href="/shop"
                                className="group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-2xl border border-border"
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                {product.badge && (
                                    <Badge className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow">
                                        {product.badge}
                                    </Badge>
                                )}

                                <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                                    <div>
                                        <p className="text-xs text-white/70">
                                            {product.category}
                                        </p>
                                        <h3 className="text-lg font-semibold text-white">
                                            {product.name}
                                        </h3>
                                        <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                                            <span className="font-semibold text-white">
                                                {product.price}€
                                            </span>
                                            {product.oldPrice && (
                                                <span className="text-xs text-white/50 line-through">
                                                    {product.oldPrice}€
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1 text-xs">
                                                <Star
                                                    className="h-3 w-3 fill-amber-400 text-amber-400"
                                                    aria-hidden="true"
                                                />
                                                {product.rating.toFixed(1)}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-white/25">
                                        <ShoppingBag
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
