import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';

export function Newsletter() {
    const [email, setEmail] = useState('');
    const [envoye, setEnvoye] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setEnvoye(true);
    }

    return (
        <section className="relative py-24 md:py-32">
            <div className="px-6 md:px-8 lg:px-10 xl:px-14">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.75 }}
                    className="mx-auto max-w-4xl rounded-3xl border border-border bg-muted/30 px-8 py-16 text-center md:px-16"
                >
                    <Badge
                        variant="secondary"
                        className="mb-6 gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase"
                    >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Newsletter
                    </Badge>

                    <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
                        -10% sur votre première commande
                    </h2>

                    <p className="mx-auto mb-10 max-w-md text-lg text-muted-foreground">
                        Inscrivez-vous à la newsletter pour recevoir votre
                        code de bienvenue et être informé de nos meilleures
                        offres en avant-première.
                    </p>

                    {envoye ? (
                        <p className="text-sm font-medium text-foreground">
                            Merci ! Votre code promo arrive dans votre boîte
                            mail.
                        </p>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
                        >
                            <Input
                                type="email"
                                required
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                placeholder="vous@exemple.com"
                                aria-label="Adresse email"
                                className="h-11 flex-1 rounded-full bg-background px-5"
                            />
                            <Button
                                type="submit"
                                size="lg"
                                className="group h-11 shrink-0 gap-2 rounded-full"
                            >
                                S'inscrire
                                <ArrowRight
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Button>
                        </form>
                    )}

                    <p className="mt-6 text-xs text-muted-foreground">
                        En vous inscrivant, vous acceptez de recevoir nos
                        emails. Désabonnement possible à tout moment.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
