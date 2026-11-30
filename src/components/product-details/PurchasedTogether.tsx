'use client';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import { ProductSlider } from '@/src/components/common/product';

interface PurchasedTogetherProps {
    lang: 'fa' | 'en';
    dict: Dictionary;
    products: Product[];
}

export function PurchasedTogether({
    lang,
    dict,
    products,
}: PurchasedTogetherProps) {
    return (
        <ProductSlider
            lang={lang}
            dict={dict}
            title={dict.productDetails.purchasedTogether}
            products={products}
        />
    );
}
