import { Badge } from '@/components/ui/badge';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const questions = [
    {
        question: 'Quels sont les délais de livraison ?',
        reponse:
            'Vos commandes sont préparées sous 24h et livrées en 24 à 48h en France métropolitaine, et sous 3 à 5 jours ouvrés à l’international.',
    },
    {
        question: 'Comment suivre ma commande ?',
        reponse:
            'Dès l’expédition, vous recevez un email avec un lien de suivi en temps réel. Vous pouvez aussi consulter le statut depuis votre espace client.',
    },
    {
        question: 'Puis-je retourner un produit ?',
        reponse:
            'Oui, vous disposez de 30 jours après réception pour retourner un article qui ne convient pas. Le retour est gratuit et sans justification.',
    },
    {
        question: 'Quels moyens de paiement acceptez-vous ?',
        reponse:
            'Nous acceptons les cartes bancaires (Visa, Mastercard), PayPal et le paiement en 3 ou 4 fois sans frais sur les commandes éligibles.',
    },
    {
        question: 'Comment contacter le service client ?',
        reponse:
            'Notre équipe est disponible 7j/7 par chat en direct, email ou téléphone. Le temps de réponse moyen est inférieur à 2 heures.',
    },
    {
        question: 'Livrez-vous à l’international ?',
        reponse:
            'Oui, nous livrons dans plus de 40 pays. Les frais et délais de livraison sont calculés automatiquement à l’étape du paiement.',
    },
] as const;

export function FAQ() {
    const [ouvert, setOuvert] = useState<number | null>(null);

    return (
        <section className="relative bg-muted/30 py-24 md:py-32">
            <div className="mx-auto max-w-5xl px-6 md:px-8 lg:px-10 xl:px-14">
                {/* en-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 text-center"
                >
                    <Badge
                        variant="secondary"
                        className="mb-5 gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase"
                    >
                        Questions fréquentes
                    </Badge>
                    <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                        Toutes vos questions, répondues
                    </h2>
                    <p className="mx-auto max-w-xl text-lg text-muted-foreground">
                        Livraison, retours, paiement... retrouvez les réponses
                        aux questions les plus fréquentes.
                    </p>
                </motion.div>

                {/* accordéon */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="flex flex-col gap-3"
                >
                    {questions.map((item, index) => (
                        <div
                            key={index}
                            className="overflow-hidden rounded-2xl border border-border bg-background"
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setOuvert(ouvert === index ? null : index)
                                }
                                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                                aria-expanded={ouvert === index}
                            >
                                <span className="text-sm font-semibold text-foreground md:text-base">
                                    {item.question}
                                </span>

                                <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-300 ${
                                        ouvert === index ? 'rotate-45' : ''
                                    }`}
                                    aria-hidden="true"
                                >
                                    <Plus className="h-4 w-4" />
                                </span>
                            </button>

                            <AnimatePresence initial={false}>
                                {ouvert === index && (
                                    <motion.div
                                        key="content"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.3,
                                            ease: 'easeInOut',
                                        }}
                                    >
                                        <div className="border-t border-border px-6 pt-4 pb-5 text-sm leading-relaxed text-muted-foreground">
                                            {item.reponse}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
