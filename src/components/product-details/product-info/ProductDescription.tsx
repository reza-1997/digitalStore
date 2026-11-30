'use client';

import { Box, Typography } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';

interface ProductDescriptionProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
}

export function ProductDescription({
    product,
    lang,
    dict,
}: ProductDescriptionProps) {
    if (!product.description?.[lang]) return null;

    return (
        <Box>
            <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, mb: 0.75, color: 'text.primary' }}
            >
                {dict.productDetails.description}
            </Typography>
            <Typography
                variant="body2"
                sx={{ lineHeight: 1.8, color: 'text.secondary' }}
            >
                {product.description[lang]}
            </Typography>
        </Box>
    );
}
