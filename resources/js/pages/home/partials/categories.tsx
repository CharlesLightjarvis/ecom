import { Badge } from '@/components/ui/badge';
import { Link } from '@inertiajs/react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categories = [
    {
        title: 'Mode & Vêtements',
        count: '1 240+ produits',
        slug: 'mode',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop',
        span: 'lg:col-span-2 lg:row-span-2',
    },
    {
        title: 'Électronique',
        count: '860+ produits',
        slug: 'electronique',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop',
        span: '',
    },
    {
        title: 'Maison & Déco',
        count: '2 100+ produits',
        slug: 'maison',
        image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop',
        span: '',
    },
    {
        title: 'Beauté & Soins',
        count: '540+ produits',
        slug: 'beaute',
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
        span: '',
    },
    {
        title: 'Sport & Loisirs',
        count: '780+ produits',
        slug: 'sport',
        image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop',
        span: '',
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

export function Categories() {
    return (
        <section className="relative py-24 md:py-32">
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
                            Catégories
                        </Badge>
                        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                            Trouvez exactement ce qu'il vous faut
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Un catalogue organisé par univers pour explorer
                            rapidement des milliers de produits.
                        </p>
                    </div>

                    <Link
                        href="/shop"
                        className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
                    >
                        Voir toutes les catégories
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </motion.div>

                {/* grille asymétrique */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid auto-rows-[220px] gap-4 lg:grid-cols-4 lg:auto-rows-[180px]"
                >
                    {categories.map((category) => (
                        <motion.div
                            key={category.title}
                            variants={itemVariants}
                            className={category.span}
                        >
                            <Link
                                href={`/shop?category=${category.slug}`}
                                className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-2xl border border-border"
                            >
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                                <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">
                                            {category.title}
                                        </h3>
                                        <p className="text-sm text-white/70">
                                            {category.count}
                                        </p>
                                    </div>
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-white/25">
                                        <ArrowUpRight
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
