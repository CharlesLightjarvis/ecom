import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

type Product = {
    name: string;
    category: string;
    price: number;
    oldPrice?: number;
    tag?: 'Nouveau' | 'Promo';
    image: string;
};

const picsum = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const categories = [
    { name: 'Mode Femme', image: picsum('mode-femme', 500, 400), count: 128 },
    { name: 'Mode Homme', image: picsum('mode-homme', 500, 400), count: 96 },
    { name: 'Maison & Déco', image: picsum('maison-deco', 500, 400), count: 74 },
    { name: 'Accessoires', image: picsum('accessoires', 500, 400), count: 52 },
];

const products: Product[] = [
    { name: 'Robe Portefeuille Lin', category: 'Mode Femme', price: 79, tag: 'Nouveau', image: picsum('robe-portefeuille-lin', 600, 600) },
    { name: 'Chemise Oxford Coton', category: 'Mode Homme', price: 59, image: picsum('chemise-oxford-coton', 600, 600) },
    { name: 'Vase Céramique Ivoire', category: 'Maison & Déco', price: 42, image: picsum('vase-ceramique-ivoire', 600, 600) },
    { name: 'Sac Cabas Cuir', category: 'Accessoires', price: 128, oldPrice: 160, tag: 'Promo', image: picsum('sac-cabas-cuir', 600, 600) },
    { name: 'Pull Col Rond Laine', category: 'Mode Femme', price: 89, image: picsum('pull-col-rond-laine', 600, 600) },
    { name: 'Pantalon Chino Slim', category: 'Mode Homme', price: 69, image: picsum('pantalon-chino-slim', 600, 600) },
    { name: 'Coussin Velours Sauge', category: 'Maison & Déco', price: 34, tag: 'Nouveau', image: picsum('coussin-velours-sauge', 600, 600) },
    { name: 'Ceinture Cuir Tressé', category: 'Accessoires', price: 45, image: picsum('ceinture-cuir-tresse', 600, 600) },
];

const trustBadges = [
    { label: 'Livraison gratuite', detail: 'Dès 50€ d’achat' },
    { label: 'Retours gratuits', detail: 'Sous 30 jours' },
    { label: 'Paiement sécurisé', detail: 'Carte, PayPal, Apple Pay' },
    { label: 'Service client', detail: 'Disponible 7j/7' },
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Boutique en ligne — Mode, maison &amp; accessoires" />
            <div className="bg-[#F7F4EF] text-[#1D1D1B] dark:bg-[#241C17] dark:text-[#F3EAE0]">
                {/* Header */}
                <header className="sticky top-0 z-40 border-b border-[#E9E1D7] bg-[#F7F4EF]/90 backdrop-blur-md dark:border-[#46372E] dark:bg-[#241C17]/90">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
                        <Link href="/" className="font-serif text-xl font-semibold">
                            Lumé<span className="text-[#B66A4A] dark:text-[#D08A63]">.</span>
                        </Link>
                        <nav className="hidden items-center gap-8 text-sm font-medium text-[#6F6A63] md:flex dark:text-[#B7A99A]">
                            <a href="#nouveautes" className="hover:text-[#1D1D1B] dark:hover:text-[#F3EAE0]">
                                Nouveautés
                            </a>
                            <a href="#categories" className="hover:text-[#1D1D1B] dark:hover:text-[#F3EAE0]">
                                Femme
                            </a>
                            <a href="#categories" className="hover:text-[#1D1D1B] dark:hover:text-[#F3EAE0]">
                                Homme
                            </a>
                            <a href="#categories" className="hover:text-[#1D1D1B] dark:hover:text-[#F3EAE0]">
                                Maison
                            </a>
                            <a href="#soldes" className="font-semibold text-[#B66A4A] dark:text-[#D08A63]">
                                Soldes
                            </a>
                        </nav>
                        <div className="flex items-center gap-4">
                            <button aria-label="Rechercher" className="text-[#1D1D1B] dark:text-[#F3EAE0]">
                                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                    <circle cx="11" cy="11" r="7" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                            </button>
                            <button aria-label="Panier, 2 articles" className="relative text-[#1D1D1B] dark:text-[#F3EAE0]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                    <path d="M6 6h15l-1.5 9h-12z" />
                                    <path d="M6 6L4.5 2H2" />
                                    <circle cx="9" cy="20" r="1" />
                                    <circle cx="17" cy="20" r="1" />
                                </svg>
                                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#B66A4A] text-[10px] font-semibold text-[#FFFDFC] dark:bg-[#D08A63] dark:text-[#241C17]">
                                    2
                                </span>
                            </button>
                            <div className="hidden items-center gap-3 border-l border-[#E9E1D7] pl-4 text-sm sm:flex dark:border-[#46372E]">
                                {auth.user ? (
                                    <Link
                                        href={dashboard()}
                                        className="rounded-sm border border-[#1D1D1B]/20 px-4 py-1.5 leading-normal hover:border-[#B66A4A] hover:text-[#B66A4A] dark:border-[#F3EAE0]/20 dark:hover:border-[#D08A63] dark:hover:text-[#D08A63]"
                                    >
                                        Mon compte
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={login()}
                                            className="py-1.5 leading-normal text-[#6F6A63] hover:text-[#1D1D1B] dark:text-[#B7A99A] dark:hover:text-[#F3EAE0]"
                                        >
                                            Connexion
                                        </Link>
                                        <Link
                                            href={register()}
                                            className="rounded-sm bg-[#B66A4A] px-4 py-1.5 leading-normal text-[#FFFDFC] hover:bg-[#9C5638] dark:bg-[#D08A63] dark:text-[#241C17] dark:hover:bg-[#B96F4A]"
                                        >
                                            Créer un compte
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                <main>
                    {/* Hero */}
                    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
                        <div className="grid grid-cols-1 items-center gap-10 rounded-2xl bg-[#E9E1D7] p-8 lg:grid-cols-2 lg:p-16 dark:bg-[#2C221C]">
                            <div>
                                <span className="inline-block rounded-full bg-[#FFFDFC] px-3 py-1 text-xs font-semibold tracking-wide text-[#B66A4A] uppercase dark:bg-[#241C17] dark:text-[#D08A63]">
                                    Collection Été 2026
                                </span>
                                <h1 className="mt-5 font-serif text-4xl leading-[1.08] font-semibold text-balance lg:text-6xl">
                                    Des essentiels qui vous ressemblent.
                                </h1>
                                <p className="mt-5 max-w-md text-base text-[#6F6A63] lg:text-lg dark:text-[#B7A99A]">
                                    Mode, maison et accessoires sélectionnés pour durer. Nouvelle collection chaque
                                    mois, livrée chez vous en 48h.
                                </p>
                                <div className="mt-8 flex flex-wrap gap-3">
                                    <a
                                        href="#produits"
                                        className="rounded-full bg-[#B66A4A] px-7 py-3 text-sm font-semibold text-[#FFFDFC] transition-transform hover:-translate-y-0.5 hover:bg-[#9C5638] dark:bg-[#D08A63] dark:text-[#241C17] dark:hover:bg-[#B96F4A]"
                                    >
                                        Découvrir la collection
                                    </a>
                                    <a
                                        href="#nouveautes"
                                        className="rounded-full border border-[#1D1D1B] px-7 py-3 text-sm font-semibold hover:border-[#B66A4A] hover:text-[#B66A4A] dark:border-[#F3EAE0] dark:hover:border-[#D08A63] dark:hover:text-[#D08A63]"
                                    >
                                        Voir les nouveautés
                                    </a>
                                </div>
                                <p className="mt-6 text-sm text-[#6F6A63] dark:text-[#B7A99A]">
                                    ✓ Livraison gratuite dès 50€ · ✓ Retours gratuits sous 30 jours
                                </p>
                            </div>
                            <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                                <img
                                    src={picsum('hero-collection-ete', 900, 675)}
                                    alt="Collection été 2026"
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute right-6 bottom-6 rounded-lg bg-[#FFFDFC]/90 px-4 py-3 shadow-sm backdrop-blur-sm dark:bg-[#241C17]/90">
                                    <p className="text-xs text-[#6F6A63] dark:text-[#B7A99A]">Robe Portefeuille Lin</p>
                                    <p className="font-serif text-lg font-semibold">79&nbsp;€</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Categories */}
                    <section id="categories" className="mx-auto max-w-7xl px-6 pb-14 lg:px-10">
                        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                            {categories.map((c) => (
                                <a
                                    key={c.name}
                                    href="#produits"
                                    className="group relative flex aspect-4/3 flex-col justify-end overflow-hidden rounded-xl transition-transform hover:-translate-y-1"
                                >
                                    <img src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover" />
                                    <div className="absolute inset-0 bg-linear-to-t from-[#1D1D1B]/70 via-[#1D1D1B]/5 to-transparent" />
                                    <div className="relative p-5">
                                        <span className="font-serif text-lg font-semibold text-[#FFFDFC]">{c.name}</span>
                                        <span className="mt-1 flex items-center justify-between text-sm text-[#FFFDFC]/80">
                                            {c.count} produits
                                            <svg
                                                className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                            >
                                                <path d="M5 12h14M13 6l6 6-6 6" />
                                            </svg>
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>

                    {/* Products grid */}
                    <section id="produits" className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
                        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold tracking-widest text-[#B66A4A] uppercase dark:text-[#D08A63]">
                                    Sélection
                                </p>
                                <h2 id="nouveautes" className="mt-2 font-serif text-3xl font-semibold lg:text-4xl">
                                    Les plus populaires
                                </h2>
                            </div>
                            <a
                                href="#"
                                className="text-sm font-semibold text-[#1D1D1B] underline underline-offset-4 hover:text-[#B66A4A] dark:text-[#F3EAE0] dark:hover:text-[#D08A63]"
                            >
                                Voir tout le catalogue
                            </a>
                        </div>
                        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                            {products.map((p) => (
                                <div
                                    key={p.name}
                                    className="group overflow-hidden rounded-xl border border-[#E9E1D7] bg-[#FFFDFC] transition-shadow hover:shadow-md dark:border-[#46372E] dark:bg-[#2C221C]"
                                >
                                    <div className="relative aspect-square overflow-hidden">
                                        <img
                                            src={p.image}
                                            alt={p.name}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                        {p.tag && (
                                            <span
                                                className={
                                                    'absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase ' +
                                                    (p.tag === 'Promo'
                                                        ? 'bg-[#B66A4A] text-[#FFFDFC] dark:bg-[#D08A63] dark:text-[#241C17]'
                                                        : 'bg-[#87917B] text-[#FFFDFC] dark:bg-[#9BA68C] dark:text-[#241C17]')
                                                }
                                            >
                                                {p.tag}
                                            </span>
                                        )}
                                        <button
                                            aria-label={`Ajouter ${p.name} au panier`}
                                            className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDFC] text-[#1D1D1B] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-[#241C17] dark:text-[#F3EAE0]"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <path d="M6 6h15l-1.5 9h-12z" />
                                                <path d="M6 6L4.5 2H2" />
                                                <circle cx="9" cy="20" r="1" />
                                                <circle cx="17" cy="20" r="1" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="p-4">
                                        <p className="text-xs text-[#6F6A63] dark:text-[#B7A99A]">{p.category}</p>
                                        <p className="mt-1 font-serif text-base font-semibold text-balance">{p.name}</p>
                                        <p className="mt-2 flex items-center gap-2 text-sm font-semibold [font-variant-numeric:tabular-nums]">
                                            {p.price}&nbsp;€
                                            {p.oldPrice && (
                                                <span className="text-xs font-normal text-[#6F6A63] line-through dark:text-[#B7A99A]">
                                                    {p.oldPrice}&nbsp;€
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Sale band */}
                    <section id="soldes" className="bg-[#493B32] py-14 dark:bg-[#17110D]">
                        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 lg:px-10">
                            <div>
                                <h2 className="font-serif text-2xl font-semibold text-[#F7F1E9] lg:text-3xl">
                                    Soldes d'été — jusqu'à -40%
                                </h2>
                                <p className="mt-2 text-[#F7F1E9]/70">Sur une sélection d'articles, dans la limite des stocks disponibles.</p>
                            </div>
                            <a
                                href="#produits"
                                className="rounded-full bg-[#B66A4A] px-7 py-3 text-sm font-semibold whitespace-nowrap text-[#FFFDFC] transition-transform hover:-translate-y-0.5 hover:bg-[#9C5638] dark:bg-[#D08A63] dark:text-[#241C17] dark:hover:bg-[#B96F4A]"
                            >
                                J'en profite
                            </a>
                        </div>
                    </section>

                    {/* Trust badges */}
                    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
                        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                            {trustBadges.map((b) => (
                                <div key={b.label} className="text-center">
                                    <p className="font-serif text-base font-semibold">{b.label}</p>
                                    <p className="mt-1 text-sm text-[#6F6A63] dark:text-[#B7A99A]">{b.detail}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Newsletter */}
                    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
                        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E9E1D7] bg-[#FFFDFC] p-8 md:grid-cols-[1fr_auto] md:items-center lg:p-12 dark:border-[#46372E] dark:bg-[#2C221C]">
                            <div>
                                <h2 className="font-serif text-2xl font-semibold lg:text-3xl">-10% sur votre première commande</h2>
                                <p className="mt-2 max-w-md text-[#6F6A63] dark:text-[#B7A99A]">
                                    Inscrivez-vous à la newsletter et recevez votre code de réduction immédiatement.
                                </p>
                            </div>
                            <form className="flex min-w-70 gap-2" onSubmit={(e) => e.preventDefault()}>
                                <label htmlFor="email" className="sr-only">
                                    Adresse e-mail
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    placeholder="vous@exemple.fr"
                                    className="flex-1 rounded-full border border-[#E9E1D7] bg-[#F7F4EF] px-4 py-3 text-sm placeholder:text-[#6F6A63] focus:border-[#87917B] focus:outline-none dark:border-[#46372E] dark:bg-[#241C17] dark:placeholder:text-[#B7A99A]"
                                />
                                <button
                                    type="submit"
                                    className="rounded-full bg-[#B66A4A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#FFFDFC] hover:bg-[#9C5638] dark:bg-[#D08A63] dark:text-[#241C17] dark:hover:bg-[#B96F4A]"
                                >
                                    S'inscrire
                                </button>
                            </form>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-[#E9E1D7] py-16 dark:border-[#46372E]">
                    <div className="mx-auto max-w-7xl px-6 lg:px-10">
                        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                            <div>
                                <span className="font-serif text-xl font-semibold">
                                    Lumé<span className="text-[#B66A4A] dark:text-[#D08A63]">.</span>
                                </span>
                                <p className="mt-4 max-w-xs text-sm text-[#6F6A63] dark:text-[#B7A99A]">
                                    Mode, maison et accessoires — une sélection resserrée, livrée partout en France.
                                </p>
                            </div>
                            <div>
                                <h4 className="mb-4 text-xs font-semibold tracking-widest text-[#6F6A63] uppercase dark:text-[#B7A99A]">
                                    Boutique
                                </h4>
                                <ul className="space-y-2.5 text-sm">
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Mode Femme
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Mode Homme
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Maison &amp; Déco
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Accessoires
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="mb-4 text-xs font-semibold tracking-widest text-[#6F6A63] uppercase dark:text-[#B7A99A]">
                                    Aide
                                </h4>
                                <ul className="space-y-2.5 text-sm">
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Livraison
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Retours &amp; échanges
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Suivre ma commande
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Contact
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="mb-4 text-xs font-semibold tracking-widest text-[#6F6A63] uppercase dark:text-[#B7A99A]">
                                    Entreprise
                                </h4>
                                <ul className="space-y-2.5 text-sm">
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            À propos
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            Mentions légales
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" className="hover:text-[#B66A4A] dark:hover:text-[#D08A63]">
                                            CGV
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E1D7] pt-6 text-xs text-[#6F6A63] dark:border-[#46372E] dark:text-[#B7A99A]">
                            <span>© 2026 Lumé. Tous droits réservés.</span>
                            <span>Instagram · Pinterest · TikTok</span>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
