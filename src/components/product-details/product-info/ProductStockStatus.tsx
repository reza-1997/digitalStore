'use client';

import { Box, Typography } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';

interface ProductStockStatusProps {
    isAvailable: boolean;
    stock: number;
    dict: Dictionary;
}

export function ProductStockStatus({
    isAvailable,
    stock,
    dict,
}: ProductStockStatusProps) {
    const t = dict.productDetails;

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                flexWrap: 'wrap',
            }}
        >
            <Box
                sx={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    bgcolor: isAvailable ? 'success.main' : 'error.main',
                }}
            />
            <Typography
                variant="body2"
                sx={{
                    fontWeight: 600,
                    color: isAvailable ? 'success.main' : 'error.main',
                }}
            >
                {isAvailable ? t.inStock : t.outOfStock}
            </Typography>
            {isAvailable && stock <= 10 && (
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    ({t.onlyLeftInStock.replace('{count}', String(stock))})
                </Typography>
            )}
        </Box>
    );
}
