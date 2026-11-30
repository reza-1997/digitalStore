'use client';

import { Box, Typography } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product, ProductColor } from '@/src/types';

interface ProductColorSelectorProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
    selectedColor: ProductColor | null;
    onColorSelect: (slug: string | null) => void;
}

export function ProductColorSelector({
    product,
    lang,
    dict,
    selectedColor,
    onColorSelect,
}: ProductColorSelectorProps) {
    if (product.colors.length === 0) return null;

    return (
        <Box>
            <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}
            >
                {dict.productDetails.color}
                {selectedColor && (
                    <Box
                        component="span"
                        sx={{ color: 'text.secondary', fontWeight: 400, ms: 1 }}
                    >
                        : {selectedColor.name[lang]}
                    </Box>
                )}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {product.colors.map((color) => {
                    const isSelected = selectedColor?.slug === color.slug;
                    return (
                        <Box
                            key={color.slug}
                            component="button"
                            type="button"
                            onClick={() =>
                                onColorSelect(isSelected ? null : color.slug)
                            }
                            title={color.name[lang]}
                            aria-label={color.name[lang]}
                            aria-pressed={isSelected}
                            sx={{
                                width: 34,
                                height: 34,
                                borderRadius: '50%',
                                border: 2,
                                borderColor: isSelected
                                    ? 'primary.main'
                                    : 'divider',
                                bgcolor: color.value,
                                cursor: 'pointer',
                                p: 0,
                                position: 'relative',
                                transition:
                                    'border-color 200ms ease, transform 200ms ease',
                                '&:hover': { transform: 'scale(1.08)' },
                                '&:focus-visible': {
                                    outline: '2px solid',
                                    outlineColor: 'primary.main',
                                    outlineOffset: 2,
                                },
                                '&::after': isSelected
                                    ? {
                                        content: '""',
                                        position: 'absolute',
                                        inset: -7,
                                        borderRadius: '50%',
                                        border: '1px solid',
                                        borderColor: 'primary.main',
                                    }
                                    : undefined,
                            }}
                        />
                    );
                })}
            </Box>
        </Box>
    );
}
