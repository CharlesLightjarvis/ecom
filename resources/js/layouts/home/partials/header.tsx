import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { login, logout, register } from '@/routes';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, LogOut, Search, User } from 'lucide-react';
import React from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { CartDropdown } from './cart/cart-dropdown';
import Logo from './logo';
import { MenuToggleIcon } from './menu-toggle-icon';
import { useScroll } from './use-scroll';

type MegaCategory = {
    label: string;
    slug: string;
    groups: { heading: string; items: string[] }[];
    brands: string[];
};

const megaCategories: MegaCategory[] = [
    {
        label: 'Mode & Vêtements',
        slug: 'mode',
        groups: [
            {
                heading: 'Femme',
                items: [
                    'Robes',
                    'Tops & T-shirts',
                    'Pantalons',
                    'Vestes & Manteaux',
                ],
            },
            {
                heading: 'Homme',
                items: ['Chemises', 'T-shirts', 'Pantalons', 'Vestes'],
            },
            {
                heading: 'Accessoires',
                items: ['Sacs', 'Ceintures', 'Bijoux', 'Lunettes'],
            },
        ],
        brands: [
            "Levi's",
            'Nike',
            'Adidas',
            'Zara',
            'Uniqlo',
            'Tommy Hilfiger',
        ],
    },
    {
        label: 'Électronique',
        slug: 'electronique',
        groups: [
            {
                heading: 'Audio',
                items: ['Casques', 'Enceintes', 'Écouteurs'],
            },
            {
                heading: 'Image & Son',
                items: ['TV', 'Barres de son', 'Vidéoprojecteurs'],
            },
            {
                heading: 'Informatique',
                items: ['Ordinateurs portables', 'Tablettes', 'Accessoires PC'],
            },
        ],
        brands: ['Apple', 'Samsung', 'Sony', 'JBL', 'Xiaomi', 'LG'],
    },
    {
        label: 'Maison & Déco',
        slug: 'maison',
        groups: [
            {
                heading: 'Salon',
                items: ['Canapés', 'Tables', 'Luminaires'],
            },
            {
                heading: 'Cuisine',
                items: ['Ustensiles', 'Petit électroménager', 'Vaisselle'],
            },
            {
                heading: 'Déco',
                items: ['Textile', 'Miroirs', 'Objets déco'],
            },
        ],
        brands: [
            'IKEA',
            'Alessi',
            'Le Creuset',
            'Tefal',
            'Moulinex',
            'Philips',
        ],
    },
    {
        label: 'Beauté & Soins',
        slug: 'beaute',
        groups: [
            {
                heading: 'Visage',
                items: ['Crèmes', 'Sérums', 'Nettoyants'],
            },
            {
                heading: 'Corps',
                items: ['Gommages', 'Huiles', 'Parfums'],
            },
            {
                heading: 'Cheveux',
                items: ['Shampoings', 'Soins', 'Coiffants'],
            },
        ],
        brands: [
            "L'Oréal",
            'Nivea',
            'The Ordinary',
            'Garnier',
            'Nuxe',
            'Clarins',
        ],
    },
    {
        label: 'Sport & Loisirs',
        slug: 'sport',
        groups: [
            {
                heading: 'Fitness',
                items: ['Tapis', 'Haltères', 'Accessoires'],
            },
            {
                heading: 'Outdoor',
                items: ['Randonnée', 'Camping', 'Vélo'],
            },
            {
                heading: 'Sportswear',
                items: ['Chaussures', 'Vêtements techniques'],
            },
        ],
        brands: [
            'Nike',
            'Adidas',
            'Decathlon',
            'Puma',
            'Under Armour',
            'Salomon',
        ],
    },
];

/* ------------------------------------------------------------------ */
/* Header                                                             */
/* ------------------------------------------------------------------ */

export function Header() {
    const [open, setOpen] = React.useState(false);
    const scrolled = useScroll(10);
    const { auth } = usePage<{ auth: { user: { id: number } | null } }>().props;

    React.useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <header
            className={cn('sticky top-0 z-50 w-full bg-background', {
                'shadow-sm': scrolled,
            })}
        >
            <div className="flex h-16 w-full items-center gap-4 px-4 lg:h-20 lg:gap-8 lg:px-6">
                {/* logo */}
                <div className="flex shrink-0 items-center justify-start">
                    <Link href="/">
                        <Logo className="h-8 w-auto" />
                    </Link>
                </div>

                {/* grande barre de recherche */}
                <form
                    action="/shop"
                    method="get"
                    className="mx-auto hidden max-w-2xl flex-1 items-center lg:flex"
                >
                    <div className="flex w-full overflow-hidden rounded-lg border border-input focus-within:ring-[3px] focus-within:ring-ring/50">
                        <Input
                            type="search"
                            name="q"
                            placeholder="Rechercher un produit, une marque..."
                            aria-label="Rechercher un produit"
                            className="h-11 flex-1 rounded-none border-0 shadow-none focus-visible:ring-0"
                        />
                        <Button
                            type="submit"
                            className="h-11 shrink-0 rounded-none px-5"
                            aria-label="Lancer la recherche"
                        >
                            <Search
                                className="h-4.5 w-4.5"
                                aria-hidden="true"
                            />
                        </Button>
                    </div>
                </form>

                {/* actions — droite (desktop) */}
                <div className="ml-auto hidden shrink-0 items-center gap-1 lg:flex">
                    {auth.user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    aria-label="Mon compte"
                                >
                                    <User
                                        className="h-4.5 w-4.5"
                                        aria-hidden="true"
                                    />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                    <Link href="/dashboard">
                                        <LayoutDashboard aria-hidden="true" />
                                        Mon compte
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild variant="destructive">
                                    <Link href={logout()} as="button">
                                        <LogOut aria-hidden="true" />
                                        Déconnexion
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Button variant="secondary" asChild>
                                <Link href={login()}>Connexion</Link>
                            </Button>
                            <Button variant="default" asChild>
                                <Link href={register()}>S'inscrire</Link>
                            </Button>
                        </div>
                    )}
                    <CartDropdown />
                </div>

                {/* actions mobile */}
                <div className="ml-auto flex items-center gap-1 lg:hidden">
                    <CartDropdown />

                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label="Toggle menu"
                    >
                        <MenuToggleIcon
                            open={open}
                            className="size-5"
                            duration={300}
                        />
                    </Button>
                </div>
            </div>

            {/* barre de catégories avec méga-menu */}
            <div className="hidden border-y border-border lg:block">
                <div className="px-4 lg:px-6">
                    <NavigationMenu viewport={false} className="max-w-none">
                        <NavigationMenuList className="gap-1">
                            {megaCategories.map((category) => (
                                <NavigationMenuItem key={category.slug}>
                                    <NavigationMenuTrigger className="h-11 bg-transparent px-3 text-sm font-semibold">
                                        {category.label}
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <div className="grid w-[min(92vw,880px)] grid-cols-4 gap-8 p-6">
                                            {category.groups.map((group) => (
                                                <div key={group.heading}>
                                                    <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                                        {group.heading}
                                                    </p>
                                                    <ul className="flex flex-col gap-2">
                                                        {group.items.map(
                                                            (item) => (
                                                                <li key={item}>
                                                                    <NavigationMenuLink
                                                                        asChild
                                                                    >
                                                                        <Link
                                                                            href={`/shop?category=${category.slug}`}
                                                                            className="p-0 text-sm text-foreground/70 hover:bg-transparent hover:text-primary"
                                                                        >
                                                                            {
                                                                                item
                                                                            }
                                                                        </Link>
                                                                    </NavigationMenuLink>
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>
                                            ))}

                                            <div>
                                                <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                                    Marques populaires
                                                </p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {category.brands.map(
                                                        (brand) => (
                                                            <Link
                                                                key={brand}
                                                                href={`/shop?category=${category.slug}&brand=${brand}`}
                                                                className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-foreground/70 transition-colors hover:border-primary/40 hover:text-primary"
                                                            >
                                                                {brand}
                                                            </Link>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            ))}
                            <NavigationMenuItem>
                                <Link
                                    href="/shop?filter=promotions"
                                    className="flex h-11 items-center rounded-md px-3 text-sm font-semibold text-primary hover:bg-accent"
                                >
                                    Promotions
                                </Link>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
            </div>

            <MobileMenu open={open} auth={auth} />
        </header>
    );
}

/* ------------------------------------------------------------------ */
/* Menu mobile                                                        */
/* ------------------------------------------------------------------ */

function MobileMenu({
    open,
    auth,
}: {
    open: boolean;
    auth: { user: { id: number } | null };
}) {
    if (!open || typeof window === 'undefined') {
        return null;
    }

    return createPortal(
        <div
            id="mobile-menu"
            className="fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y border-border bg-background lg:hidden"
        >
            <div
                data-slot={open ? 'open' : 'closed'}
                className="flex size-full flex-col justify-between overflow-y-auto p-4 ease-out data-[slot=open]:animate-in data-[slot=open]:zoom-in-97"
            >
                <div className="flex flex-col gap-1">
                    <form action="/shop" method="get" className="mb-4">
                        <div className="flex w-full overflow-hidden rounded-lg border border-input">
                            <Input
                                type="search"
                                name="q"
                                placeholder="Rechercher un produit..."
                                aria-label="Rechercher un produit"
                                className="h-12 flex-1 rounded-none border-0 shadow-none focus-visible:ring-0"
                            />
                            <Button
                                type="submit"
                                className="h-12 shrink-0 rounded-none px-5"
                                aria-label="Lancer la recherche"
                            >
                                <Search
                                    className="h-4.5 w-4.5"
                                    aria-hidden="true"
                                />
                            </Button>
                        </div>
                    </form>

                    {megaCategories.map((category) => (
                        <Link
                            key={category.slug}
                            href={`/shop?category=${category.slug}`}
                            className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
                        >
                            {category.label}
                        </Link>
                    ))}
                    <Link
                        href="/shop?filter=promotions"
                        className="rounded-md px-3 py-3 text-base font-medium text-primary hover:bg-accent"
                    >
                        Promotions
                    </Link>
                </div>

                <div className="flex flex-col gap-3 pt-4">
                    {auth.user ? (
                        <>
                            <Button
                                variant="secondary"
                                className="w-full"
                                asChild
                            >
                                <Link href="/dashboard">Mon compte</Link>
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full"
                                asChild
                            >
                                <Link href={logout()} as="button">
                                    Déconnexion
                                </Link>
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="secondary"
                                className="w-full"
                                asChild
                            >
                                <Link href={login()}>Connexion</Link>
                            </Button>
                            <Button
                                variant="default"
                                className="w-full"
                                asChild
                            >
                                <Link href={register()}>S'inscrire</Link>
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </div>,
        document.body,
    );
}
