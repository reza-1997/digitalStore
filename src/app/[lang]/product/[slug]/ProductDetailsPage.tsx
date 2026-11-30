import { notFound } from 'next/navigation';
import { Box, Container } from '@mui/material';

import { PRODUCTS } from '@/src/data/dataProducts';
import en from '@/src/lang/en.json';
import fa from '@/src/lang/fa.json';
import {
    ProductDetailsSection,
    ProductPageHero,
} from '@/src/components/product-details';

interface ProductDetailsPageProps {
    params: Promise<{
        lang: 'fa' | 'en';
        slug: string;
    }>;
}

export async function ProductDetailsPage({
    params,
}: ProductDetailsPageProps) {
    const { lang, slug } = await params;
    const dictionary = lang === 'fa' ? fa : en;
    const product = PRODUCTS.find((item) => item.slug === slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = PRODUCTS.filter(
        (item) =>
            item.slug !== product.slug &&
            item.subcategorySlug === product.subcategorySlug
    );

    const relatedProductSlugs = new Set(
        relatedProducts.map((item) => item.slug)
    );
    const productTags = new Set(product.tags);
    const purchasedTogetherProducts = PRODUCTS.filter(
        (item) =>
            item.slug !== product.slug &&
            !relatedProductSlugs.has(item.slug) &&
            item.tags.some((tag) => productTags.has(tag))
    );

    return (
        <Box sx={{ backgroundColor: 'background.default' }}>
            <ProductPageHero
                product={product}
                lang={lang}
                dict={dictionary}
            />
            <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
                <ProductDetailsSection
                    product={product}
                    lang={lang}
                    dict={dictionary}
                    relatedProducts={relatedProducts}
                    purchasedTogetherProducts={purchasedTogetherProducts}
                />
            </Container>
        </Box>
    );
}
