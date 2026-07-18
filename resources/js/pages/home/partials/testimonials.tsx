import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const avis = [
    {
        nom: 'Sophie M.',
        avatar: 'https://i.pravatar.cc/64?img=47',
        produit: 'Veste Oversize Éditée',
        note: 5,
        contenu:
            'Commande reçue en 2 jours, qualité au rendez-vous. La coupe est exactement comme sur les photos, je recommande sans hésiter.',
    },
    {
        nom: 'Karim D.',
        avatar: 'https://i.pravatar.cc/64?img=12',
        produit: 'Casque Audio Sans Fil',
        note: 5,
        contenu:
            'Le service client a été très réactif pour un souci de livraison. Le produit est top, autonomie annoncée respectée.',
    },
    {
        nom: 'Amélie L.',
        avatar: 'https://i.pravatar.cc/64?img=32',
        produit: 'Lampe Céramique Artisanale',
        note: 4,
        contenu:
            'Très bel objet, fait main, on sent la qualité. Léger délai de livraison mais ça valait le coup d’attendre.',
    },
    {
        nom: 'Youssef B.',
        avatar: 'https://i.pravatar.cc/64?img=5',
        produit: 'Sneakers Édition Limitée',
        note: 5,
        contenu:
            'Site fiable, paiement simple et rapide. Les baskets sont confortables dès le premier jour, aucune déception.',
    },
    {
        nom: 'Céline N.',
        avatar: 'https://i.pravatar.cc/64?img=24',
        produit: 'Sac à Main Cuir',
        note: 5,
        contenu:
            'Deuxième commande sur le site et toujours aussi satisfaite. Emballage soigné, produit conforme à la description.',
    },
    {
        nom: 'Marie-Claire B.',
        avatar: 'https://i.pravatar.cc/64?img=45',
        produit: 'Enceinte Bluetooth',
        note: 4,
        contenu:
            'Bon rapport qualité-prix. La politique de retour gratuite m’a rassurée pour passer commande sans risque.',
    },
] as const;

const avisLoop = [...avis, ...avis];

export function Testimonials() {
    return (
        <section className="relative overflow-hidden py-24 md:py-32">
            <div className="px-6 md:px-8 lg:px-10 xl:px-14">
                <div className="mb-16 text-center">
                    <Badge
                        variant="secondary"
                        className="mb-5 gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase"
                    >
                        Avis clients
                    </Badge>
                    <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                        Ce que nos clients pensent de nous
                    </h2>
                    <p className="mx-auto max-w-xl text-lg text-muted-foreground">
                        Plus de 40 000 avis vérifiés témoignent de la qualité de
                        nos produits et de notre service.
                    </p>
                </div>
            </div>

            <div className="relative overflow-hidden">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

                <motion.div
                    className="flex w-max gap-5 px-6 md:px-8 lg:px-10 xl:px-14"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{
                        duration: 32,
                        ease: 'linear',
                        repeat: Infinity,
                    }}
                >
                    {avisLoop.map((temoignage, index) => (
                        <div
                            key={`${temoignage.nom}-${index}`}
                            className="flex min-h-[220px] w-[320px] shrink-0 flex-col gap-4 rounded-2xl border border-border bg-background p-6"
                        >
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 ${
                                            i < temoignage.note
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'text-muted-foreground/30'
                                        }`}
                                        aria-hidden="true"
                                    />
                                ))}
                            </div>

                            <p className="flex-1 text-sm leading-relaxed text-foreground/80">
                                « {temoignage.contenu} »
                            </p>

                            <div className="flex items-center gap-3 border-t border-border pt-4">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage
                                        src={temoignage.avatar}
                                        alt={temoignage.nom}
                                    />
                                    <AvatarFallback>
                                        {temoignage.nom[0]}
                                    </AvatarFallback>
                                </Avatar>

                                <div>
                                    <div className="text-sm font-semibold text-foreground">
                                        {temoignage.nom}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        A acheté « {temoignage.produit} »
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
