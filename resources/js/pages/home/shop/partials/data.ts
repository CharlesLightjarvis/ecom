export type ProductVariant = {
    id: string;
    label: string;
    stock: number;
    priceOverride?: number;
};

export type Product = {
    id: number;
    slug: string;
    name: string;
    category: string;
    brand: string;
    price: number;
    oldPrice?: number;
    rating: number;
    reviewCount: number;
    image: string;
    images: string[];
    description: string;
    badge?: string;
    variants: ProductVariant[];
};

export const categories = [
    { label: 'Mode & Vêtements', slug: 'mode' },
    { label: 'Électronique', slug: 'electronique' },
    { label: 'Maison & Déco', slug: 'maison' },
    { label: 'Beauté & Soins', slug: 'beaute' },
    { label: 'Sport & Loisirs', slug: 'sport' },
] as const;

export const brands = [
    'Nike',
    'Adidas',
    'Apple',
    'Samsung',
    'IKEA',
    "L'Oréal",
] as const;

const sizeVariants = (
    base: number,
    stocks: [number, number, number, number] = [6, 12, 9, 0],
): ProductVariant[] => [
    { id: 's', label: 'S', stock: stocks[0] },
    { id: 'm', label: 'M', stock: stocks[1] },
    { id: 'l', label: 'L', stock: stocks[2] },
    { id: 'xl', label: 'XL', stock: stocks[3], priceOverride: base + 5 },
];

const shoeSizeVariants = (stocks: number[]): ProductVariant[] =>
    ['40', '41', '42', '43', '44'].map((size, i) => ({
        id: size,
        label: size,
        stock: stocks[i] ?? 0,
    }));

const colorVariants = (
    colors: { label: string; stock: number }[],
): ProductVariant[] =>
    colors.map((c) => ({
        id: c.label.toLowerCase(),
        label: c.label,
        stock: c.stock,
    }));

const defaultVariant = (stock: number): ProductVariant[] => [
    { id: 'default', label: 'Standard', stock },
];

export const products: Product[] = [
    {
        id: 1,
        slug: 'veste-oversize-editee',
        name: 'Veste Oversize Éditée',
        category: 'mode',
        brand: 'Nike',
        price: 79,
        oldPrice: 120,
        rating: 4.9,
        reviewCount: 386,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Coupe ample, tissu recyclé et finitions soignées. La pièce phare de la saison, déjà adoptée par des milliers de clients. Doublure intérieure douce, fermeture zippée et deux poches plaquées.',
        badge: '-35%',
        variants: sizeVariants(79, [4, 10, 6, 0]),
    },
    {
        id: 2,
        slug: 'casque-audio-sans-fil',
        name: 'Casque Audio Sans Fil',
        category: 'electronique',
        brand: 'Apple',
        price: 129,
        oldPrice: 169,
        rating: 4.8,
        reviewCount: 512,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Réduction de bruit active et 40h d’autonomie pour un son immersif où que vous soyez. Coussinets mémoire de forme et pliage compact pour le transport.',
        badge: 'Best-seller',
        variants: colorVariants([
            { label: 'Noir', stock: 14 },
            { label: 'Blanc', stock: 5 },
            { label: 'Bleu nuit', stock: 0 },
        ]),
    },
    {
        id: 3,
        slug: 'lampe-ceramique-artisanale',
        name: 'Lampe Céramique Artisanale',
        category: 'maison',
        brand: 'IKEA',
        price: 59,
        rating: 4.7,
        reviewCount: 204,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Pièce unique façonnée à la main, pour une lumière chaleureuse et un intérieur qui vous ressemble. Livrée avec ampoule LED basse consommation.',
        variants: defaultVariant(11),
    },
    {
        id: 4,
        slug: 'sneakers-edition-limitee',
        name: 'Sneakers Édition Limitée',
        category: 'sport',
        brand: 'Adidas',
        price: 99,
        oldPrice: 140,
        rating: 4.9,
        reviewCount: 671,
        image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Confort exceptionnel et design intemporel, produites en série limitée. Semelle amortissante et tige respirante pour un usage quotidien.',
        badge: 'Nouveau',
        variants: shoeSizeVariants([3, 8, 10, 6, 0]),
    },
    {
        id: 5,
        slug: 'serum-visage-eclat',
        name: 'Sérum Visage Éclat',
        category: 'beaute',
        brand: "L'Oréal",
        price: 34,
        rating: 4.6,
        reviewCount: 158,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Formule concentrée en vitamine C pour un teint lumineux et une peau visiblement plus ferme dès 4 semaines d’utilisation.',
        variants: [
            { id: '30ml', label: '30ml', stock: 20 },
            { id: '50ml', label: '50ml', stock: 9, priceOverride: 49 },
        ],
    },
    {
        id: 6,
        slug: 'montre-connectee-sport',
        name: 'Montre Connectée Sport',
        category: 'electronique',
        brand: 'Samsung',
        price: 189,
        oldPrice: 229,
        rating: 4.5,
        reviewCount: 342,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Suivi cardio, GPS intégré et étanchéité 5 ATM. Autonomie 7 jours et compatible iOS/Android.',
        badge: '-17%',
        variants: colorVariants([
            { label: 'Noir', stock: 8 },
            { label: 'Argent', stock: 6 },
        ]),
    },
    {
        id: 7,
        slug: 'canape-scandinave-2-places',
        name: 'Canapé Scandinave 2 Places',
        category: 'maison',
        brand: 'IKEA',
        price: 449,
        rating: 4.8,
        reviewCount: 96,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Structure en bois massif et assise déhoussable pour un entretien facile. Livraison à domicile et montage en 15 minutes.',
        variants: colorVariants([
            { label: 'Gris chiné', stock: 3 },
            { label: 'Beige', stock: 2 },
        ]),
    },
    {
        id: 8,
        slug: 'robe-fluide-ete',
        name: 'Robe Fluide Été',
        category: 'mode',
        brand: 'Nike',
        price: 45,
        oldPrice: 65,
        rating: 4.4,
        reviewCount: 121,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Tissu léger et fluide, coupe évasée idéale pour les journées chaudes. Existe en plusieurs tailles.',
        badge: '-30%',
        variants: sizeVariants(45, [5, 9, 7, 2]),
    },
    {
        id: 9,
        slug: 'sac-a-dos-randonnee-30l',
        name: 'Sac à Dos Randonnée 30L',
        category: 'sport',
        brand: 'Adidas',
        price: 69,
        rating: 4.7,
        reviewCount: 233,
        image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a63?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Compartiment principal spacieux, poche hydratation compatible et dos ventilé pour un confort longue distance.',
        variants: colorVariants([
            { label: 'Noir', stock: 12 },
            { label: 'Kaki', stock: 7 },
        ]),
    },
    {
        id: 10,
        slug: 'enceinte-bluetooth-portable',
        name: 'Enceinte Bluetooth Portable',
        category: 'electronique',
        brand: 'Samsung',
        price: 79,
        rating: 4.6,
        reviewCount: 289,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Son 360°, étanchéité IPX7 et 12h d’autonomie. Idéale pour vos sorties comme votre intérieur.',
        variants: colorVariants([
            { label: 'Noir', stock: 16 },
            { label: 'Rouge', stock: 4 },
        ]),
    },
    {
        id: 11,
        slug: 'creme-hydratante-bio',
        name: 'Crème Hydratante Bio',
        category: 'beaute',
        brand: "L'Oréal",
        price: 28,
        oldPrice: 36,
        rating: 4.5,
        reviewCount: 174,
        image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Formule bio certifiée, hydratation 48h. Convient à tous types de peau, y compris sensible.',
        badge: '-22%',
        variants: [
            { id: '50ml', label: '50ml', stock: 18 },
            { id: '100ml', label: '100ml', stock: 6, priceOverride: 42 },
        ],
    },
    {
        id: 12,
        slug: 'tapis-de-yoga-premium',
        name: 'Tapis de Yoga Premium',
        category: 'sport',
        brand: 'Nike',
        price: 39,
        rating: 4.8,
        reviewCount: 412,
        image: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?auto=format&fit=crop&w=800&q=80',
        images: [
            'https://images.unsplash.com/photo-1591291621164-2c6367723315?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
        ],
        description:
            'Antidérapant, épaisseur 6mm pour un confort articulaire optimal. Sangle de transport incluse.',
        variants: colorVariants([
            { label: 'Violet', stock: 10 },
            { label: 'Gris', stock: 14 },
        ]),
    },
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
    return products
        .filter(
            (p) => p.id !== product.id && p.category === product.category,
        )
        .slice(0, limit);
}
