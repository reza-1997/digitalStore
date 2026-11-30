'use client';

import { Divider, Stack } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product, ProductColor } from '@/src/types';
import { ProductHeader } from './product-info/ProductHeader';
import { ProductDescription } from './product-info/ProductDescription';
import { ProductColorSelector } from './product-info/ProductColorSelector';
import { ProductStockStatus } from './product-info/ProductStockStatus';
import { ProductPurchaseControls } from './product-info/ProductPurchaseControls';
import { ProductShare } from './product-info/ProductShare';
import { ProductBenefits } from './product-info/ProductBenefits';

interface ProductInfoProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
    selectedColor: ProductColor | null;
    onColorSelect: (slug: string | null) => void;
}

export function ProductInfo({
    product,
    lang,
    dict,
    selectedColor,
    onColorSelect,
}: ProductInfoProps) {
    const stock = selectedColor?.stock ?? product.stock;
    const isAvailable = product.inStock && stock > 0;
    const maxQuantity = Math.max(1, Math.min(stock, 99));

    return (
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ minWidth: 0 }}>
            <ProductHeader product={product} lang={lang} />

            <Divider />

            <ProductDescription product={product} lang={lang} dict={dict} />

            <ProductColorSelector
                product={product}
                lang={lang}
                dict={dict}
                selectedColor={selectedColor}
                onColorSelect={onColorSelect}
            />

            <ProductStockStatus
                isAvailable={isAvailable}
                stock={stock}
                dict={dict}
            />

            <Divider />

            <ProductPurchaseControls
                isAvailable={isAvailable}
                maxQuantity={maxQuantity}
                selectedColorSlug={selectedColor?.slug ?? null}
                dict={dict}
            />

            <ProductShare dict={dict} />
            <ProductBenefits dict={dict} />
        </Stack>
    );
}
