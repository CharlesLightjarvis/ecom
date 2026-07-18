import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    categories,
    getProductBySlug,
    getRelatedProducts,
} from './partials/data';
import { ProductGallery } from './partials/product-gallery';
import { ProductInfo } from './partials/product-info';
import { RelatedProducts } from './partials/related-products';

export default function ProductShow({ slug }: { slug: string }) {
    const product = getProductBySlug(slug);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    if (!product) {
        return (
            <>
                <Head title="Produit introuvable" />
                <div className="flex flex-col items-center gap-4 px-6 py-32 text-center">
                    <h1 className="text-2xl font-semibold text-foreground">
                        Ce produit n'existe pas ou n'est plus disponible
                    </h1>
                    <Link
                        href="/shop"
                        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                        Retourner à la boutique
                    </Link>
                </div>
            </>
        );
    }

    const category = categories.find((c) => c.slug === product.category);
    const relatedProducts = getRelatedProducts(product);

    return (
        <>
            <Head title={product.name} />

            <div className="px-6 py-10 md:px-8 lg:px-10 xl:px-14">
                <Breadcrumb className="mb-8">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/">Accueil</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/shop">Boutique</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        {category && (
                            <>
                                <BreadcrumbSeparator />
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link
                                            href={`/shop?category=${category.slug}`}
                                        >
                                            {category.label}
                                        </Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                            </>
                        )}
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{product.name}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="mb-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <ProductGallery
                        image={product.images[activeImageIndex]}
                        name={product.name}
                    />
                    <ProductInfo
                        product={product}
                        images={product.images}
                        activeImageIndex={activeImageIndex}
                        onSelectImage={setActiveImageIndex}
                    />
                </div>

                <RelatedProducts products={relatedProducts} />
            </div>
        </>
    );
}
