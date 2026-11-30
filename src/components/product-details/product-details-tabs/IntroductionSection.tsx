'use client';

import { Box, Stack, Typography } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import ProductImage from '@/src/components/common/product/ProductImage';

interface IntroductionSectionProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
}

export function IntroductionSection({
    product,
    lang,
    dict,
}: IntroductionSectionProps) {
    return (
        <>
            <Typography
                variant="h5"
                component="h2"
                sx={{
                    fontWeight: 700,
                    mb: { xs: 2.5, md: 3.5 },
                    color: 'text.primary',
                }}
            >
                {dict.productDetails.tabs.introduction}
            </Typography>
            <Stack spacing={{ xs: 4, md: 6 }}>
                {product.introduction?.sections.map((section, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            alignItems: { md: 'center' },
                            gap: { xs: 2.5, md: 4 },
                        }}
                    >
                        {section.image && (
                            <Box
                                sx={{
                                    position: 'relative',
                                    width: '100%',
                                    flex: { md: '0 0 44%' },
                                    aspectRatio: '4 / 3',
                                    borderRadius: 2,
                                    overflow: 'hidden',
                                    bgcolor: 'action.hover',
                                    order: { md: index % 2 === 1 ? 2 : 0 },
                                }}
                            >
                                <ProductImage
                                    src={section.image}
                                    alt={section.title[lang]}
                                    fill
                                    sizes="(max-width: 900px) 100vw, 44vw"
                                    style={{ objectFit: 'cover' }}
                                />
                            </Box>
                        )}
                        <Box sx={{ flex: { md: '1 1 auto' }, minWidth: 0 }}>
                            <Typography
                                variant="h6"
                                component="h3"
                                sx={{
                                    fontWeight: 700,
                                    mb: 1.25,
                                    color: 'text.primary',
                                }}
                            >
                                {section.title[lang]}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    lineHeight: 1.9,
                                    color: 'text.secondary',
                                }}
                            >
                                {section.content[lang]}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Stack>
        </>
    );
}