'use client';

import { useState } from 'react';
import {
    Box,
    Button,
    IconButton,
    Tooltip,
    Typography,
    useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import CheckIcon from '@mui/icons-material/Check';

import type { Dictionary } from '@/src/lang/dictionary';
import CustomNumeralNumericFormat from '@/src/utils/CustomNumeralNumericFormat';

interface ProductPurchaseControlsProps {
    isAvailable: boolean;
    maxQuantity: number;
    selectedColorSlug: string | null;
    dict: Dictionary;
}

export function ProductPurchaseControls({
    isAvailable,
    maxQuantity,
    selectedColorSlug,
    dict,
}: ProductPurchaseControlsProps) {
    const theme = useTheme();
    const t = dict.productDetails;
    const [quantityState, setQuantityState] = useState({
        value: 1,
        colorSlug: selectedColorSlug,
    });
    const [addedToCart, setAddedToCart] = useState(false);
    const [inWishlist, setInWishlist] = useState(false);
    const [inCompare, setInCompare] = useState(false);

    const quantity =
        quantityState.colorSlug === selectedColorSlug
            ? Math.min(quantityState.value, maxQuantity)
            : 1;

    const handleQuantity = (delta: number) => {
        setQuantityState((current) => {
            const currentQuantity =
                current.colorSlug === selectedColorSlug
                    ? Math.min(current.value, maxQuantity)
                    : 1;

            return {
                value: Math.min(
                    Math.max(currentQuantity + delta, 1),
                    maxQuantity
                ),
                colorSlug: selectedColorSlug,
            };
        });
    };

    const handleAddToCart = () => {
        setAddedToCart(true);
        window.setTimeout(() => setAddedToCart(false), 1600);
    };

    return (
        <Box>
            <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}
            >
                {t.quantity}
            </Typography>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: { xs: 0.75, sm: 1 },
                    flexWrap: 'wrap',
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 0.75, sm: 1 },
                        flex: '1 1 204px',
                        minWidth: 204,
                    }}
                >
                    <Box
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            border: 1,
                            borderColor: 'divider',
                            borderRadius: 2,
                            overflow: 'hidden',
                            flexShrink: 0,
                        }}
                    >
                        <IconButton
                            size="small"
                            onClick={() => handleQuantity(-1)}
                            disabled={quantity <= 1 || !isAvailable}
                            aria-label="Decrease quantity"
                            sx={{ borderRadius: 0 }}
                        >
                            <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography
                            component="span"
                            sx={{
                                minWidth: 40,
                                textAlign: 'center',
                                fontWeight: 600,
                                fontVariantNumeric: 'tabular-nums',
                                userSelect: 'none',
                            }}
                        >
                            <CustomNumeralNumericFormat
                                value={quantity}
                                thousandSeparator={false}
                            />
                        </Typography>
                        <IconButton
                            size="small"
                            onClick={() => handleQuantity(1)}
                            disabled={quantity >= maxQuantity || !isAvailable}
                            aria-label="Increase quantity"
                            sx={{ borderRadius: 0 }}
                        >
                            <AddIcon fontSize="small" />
                        </IconButton>
                    </Box>

                    <Button
                        variant="contained"
                        color="primary"
                        disabled={!isAvailable}
                        onClick={handleAddToCart}
                        startIcon={addedToCart ? <CheckIcon /> : undefined}
                        sx={{
                            flex: '1 1 88px',
                            minWidth: 88,
                            height: { xs: 44, sm: 48 },
                            borderRadius: 999,
                            textTransform: 'uppercase',
                            whiteSpace: 'nowrap',
                            px: { xs: 0.75, sm: 2 },
                            fontSize: { xs: '0.7rem', sm: '0.875rem' },
                            '--button-hover-fill': theme.palette.secondary.dark,
                            '&:hover': { color: '#fff', fontWeight: 900 },
                        }}
                    >
                        {addedToCart ? t.addedToCart : t.addToCart}
                    </Button>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        gap: 0.75,
                        flex: '0 0 auto',
                        justifyContent: { xs: 'flex-end', sm: 'flex-start' },
                        ms: 'auto',
                    }}
                >
                    <Tooltip title={dict.productCard.wishlist} placement="top-start">
                        <IconButton
                            aria-label={dict.productCard.wishlist}
                            onClick={() => setInWishlist((value) => !value)}
                            sx={{
                                width: { xs: 44, sm: 48 },
                                height: { xs: 44, sm: 48 },
                                flexShrink: 0,
                                borderRadius: '50%',
                                border: 1,
                                borderColor: 'divider',
                                color: 'text.primary',
                                transition:
                                    'border-color 200ms ease, color 200ms ease',
                                '&:hover': {
                                    borderColor: 'secondary.main',
                                    color: 'secondary.main',
                                },
                            }}
                        >
                            {inWishlist ? (
                                <FavoriteIcon
                                    color="error"
                                    sx={{ fontSize: 22 }}
                                />
                            ) : (
                                <FavoriteBorderIcon sx={{ fontSize: 22 }} />
                            )}
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={dict.productCard.compare} placement="top-start">
                        <IconButton
                            aria-label={dict.productCard.compare}
                            onClick={() => setInCompare((value) => !value)}
                            sx={{
                                width: { xs: 44, sm: 48 },
                                height: { xs: 44, sm: 48 },
                                flexShrink: 0,
                                borderRadius: '50%',
                                border: 1,
                                borderColor: 'divider',
                                color: 'text.primary',
                                transition:
                                    'border-color 200ms ease, color 200ms ease',
                                '&:hover': {
                                    borderColor: 'secondary.main',
                                    color: 'secondary.main',
                                },
                            }}
                        >
                            <CompareArrowsIcon
                                sx={{
                                    fontSize: 22,
                                    color: inCompare
                                        ? 'primary.main'
                                        : 'inherit',
                                }}
                            />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>

            <Button
                variant="contained"
                disabled={!isAvailable}
                onClick={handleAddToCart}
                sx={{
                    width: '100%',
                    mt: 1.5,
                    height: { xs: 44, sm: 48 },
                    borderRadius: 999,
                    textTransform: 'uppercase',
                    '--button-hover-fill': theme.palette.secondary.dark,
                    bgcolor: 'text.secondary',
                    color: 'background.default',
                    '&:hover': { color: '#fff', fontWeight: 900 },
                }}
            >
                {t.buyNow}
            </Button>
        </Box>
    );
}
