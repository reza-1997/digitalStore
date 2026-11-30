'use client';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import { ProductSlider } from '@/src/components/common/product';

interface RelatedProductsProps {
    lang: 'fa' | 'en';
    dict: Dictionary;
    products: Product[];
}

export function RelatedProducts({
    lang,
    dict,
    products,
}: RelatedProductsProps) {
    return (
        <ProductSlider
            lang={lang}
            dict={dict}
            title={dict.productDetails.relatedProducts}
            products={products}
        />
    );
}
