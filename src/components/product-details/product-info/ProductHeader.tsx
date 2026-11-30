'use client';

import Link from 'next/link';
import { Box, Chip, Link as MuiLink, Typography } from '@mui/material';

import type { Product } from '@/src/types';
import { ProductRating } from '@/src/components/common/product/ProductRating';
import { useProductDiscount } from '@/src/components/common/product/hooks/useProductDiscount';
import CustomNumeralNumericFormat from '@/src/utils/CustomNumeralNumericFormat';
import {
    getBrandSlug,
    getProductListingHref,
} from '@/src/utils/productLinks';

interface ProductHeaderProps {
    product: Product;
    lang: 'fa' | 'en';
}

const PRICE_FORMAT = { prefix: '$', thousandSeparator: true } as const;

export function ProductHeader({ product, lang }: ProductHeaderProps) {
    const isRtl = lang === 'fa';
    const { hasDiscount, finalPrice } = useProductDiscount(
        product.price,
        product.discountPrice
    );
    const brandHref = getProductListingHref(lang, {
        brand: getBrandSlug(product.brand),
    });

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: { xs: 0.5, sm: 0.75 },
                }}
            >
                <MuiLink
                    component={Link}
                    href={brandHref}
                    underline="none"
                    sx={{
                        color: 'secondary.main',
                        fontSize: isRtl ? '0.95rem' : '0.80rem',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        lineHeight: 1.4,
                        width: 'fit-content',
                        transition: 'color 200ms ease',
                        '&:hover': { color: 'primary.main' },
                        '&:focus-visible': {
                            outline: '2px solid',
                            outlineColor: 'primary.main',
                            outlineOffset: 2,
                            borderRadius: 0.5,
                        },
                    }}
                >
                    {product.brand[lang]}
                </MuiLink>

                <Typography
                    component="h1"
                    sx={{
                        fontSize: { xs: '1.4rem', sm: '1.7rem', md: '2rem' },
                        fontWeight: 700,
                        lineHeight: 1.35,
                        color: 'text.primary',
                    }}
                >
                    {product.title[lang]}
                </Typography>
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 1.5,
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.25 }}>
                    <Typography
                        component="span"
                        sx={{
                            fontSize: { xs: '1.5rem', md: '1.75rem' },
                            fontWeight: 800,
                            color: 'text.primary',
                            fontVariantNumeric: 'tabular-nums',
                        }}
                    >
                        <CustomNumeralNumericFormat
                            {...PRICE_FORMAT}
                            value={finalPrice}
                        />
                    </Typography>
                    {hasDiscount && (
                        <>
                            <Typography
                                component="span"
                                sx={{
                                    color: 'text.secondary',
                                    textDecoration: 'line-through',
                                    fontSize: '0.95rem',
                                    fontVariantNumeric: 'tabular-nums',
                                }}
                            >
                                <CustomNumeralNumericFormat
                                    {...PRICE_FORMAT}
                                    value={product.price}
                                />
                            </Typography>
                            <Chip
                                size="small"
                                label={
                                    <CustomNumeralNumericFormat
                                        {...PRICE_FORMAT}
                                        value={Math.round(
                                            ((product.price - finalPrice) /
                                                product.price) *
                                                100
                                        )}
                                        suffix="%"
                                    />
                                }
                                sx={{
                                    bgcolor: 'error.main',
                                    color: 'error.contrastText',
                                    fontWeight: 700,
                                    fontSize: '0.75rem',
                                    height: 24,
                                }}
                            />
                        </>
                    )}
                </Box>

                <ProductRating
                    rating={product.rating}
                    reviewsCount={product.reviewsCount}
                    isRtl={isRtl}
                    size="medium"
                />
            </Box>
        </>
    );
}
