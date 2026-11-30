'use client';

import {
    Alert,
    Box,
    Button,
    Rating,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import { ProductRating } from '@/src/components/common/product/ProductRating';
import { useProductReviews } from './useProductReviews';

interface ReviewsSectionProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
}

export function ReviewsSection({
    product,
    lang,
    dict,
}: ReviewsSectionProps) {
    const t = dict.productDetails;
    const rt = t.reviews;
    const isRtl = lang === 'fa';
    const {
        allReviews,
        showForm,
        setShowForm,
        form,
        setForm,
        errors,
        successMsg,
        setSuccessMsg,
        handleSubmit,
        cancelForm,
    } = useProductReviews(product, lang, dict);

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
                {t.tabs.reviews}
            </Typography>
            <Stack spacing={2.5}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 2, md: 3 },
                        flexWrap: 'wrap',
                        p: { xs: 2, md: 2.5 },
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 2,
                    }}
                >
                    <Box
                        sx={{
                            textAlign: 'center',
                            minWidth: { xs: '100%', sm: 110 },
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: '2.4rem',
                                fontWeight: 800,
                                lineHeight: 1.1,
                                color: 'text.primary',
                                fontVariantNumeric: 'tabular-nums',
                            }}
                        >
                            {product.rating.toFixed(1)}
                        </Typography>
                        <ProductRating
                            rating={product.rating}
                            reviewsCount={product.reviewsCount}
                            isRtl={isRtl}
                            size="small"
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 180px', minWidth: 0 }}>
                        <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 700, color: 'text.primary' }}
                        >
                            {rt.title}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary', mt: 0.25 }}
                        >
                            {allReviews.length > 0
                                ? `${allReviews.length} ${t.tabs.reviews}`
                                : rt.noReviews}
                        </Typography>
                    </Box>
                    {!showForm && (
                        <Button
                            variant="contained"
                            onClick={() => setShowForm(true)}
                            sx={{ borderRadius: 999, px: 3 }}
                        >
                            {rt.writeReview}
                        </Button>
                    )}
                </Box>

                {successMsg && (
                    <Alert
                        severity="success"
                        onClose={() => setSuccessMsg(null)}
                    >
                        {successMsg}
                    </Alert>
                )}

                {showForm && (
                    <Box
                        sx={{
                            p: { xs: 2, md: 3 },
                            border: 1,
                            borderColor: 'divider',
                            borderRadius: 2,
                            bgcolor: 'background.paper',
                        }}
                    >
                        <Stack spacing={2.5}>
                            <Box>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        mb: 0.5,
                                        color: 'text.primary',
                                    }}
                                >
                                    {rt.yourRating}
                                </Typography>
                                <Rating
                                    value={form.rating}
                                    onChange={(_, value) =>
                                        setForm((previous) => ({
                                            ...previous,
                                            rating: value ?? 0,
                                        }))
                                    }
                                    precision={1}
                                    size="large"
                                    sx={{ color: '#f5a623' }}
                                />
                                {errors.rating && (
                                    <Typography
                                        variant="caption"
                                        color="error"
                                        sx={{ display: 'block', mt: 0.5 }}
                                    >
                                        {errors.rating}
                                    </Typography>
                                )}
                            </Box>
                            <TextField
                                label={rt.namePlaceholder}
                                value={form.name}
                                onChange={(event) =>
                                    setForm((previous) => ({
                                        ...previous,
                                        name: event.target.value,
                                    }))
                                }
                                size="small"
                                fullWidth
                                error={Boolean(errors.name)}
                                helperText={errors.name}
                            />
                            <TextField
                                label={rt.reviewPlaceholder}
                                value={form.review}
                                onChange={(event) =>
                                    setForm((previous) => ({
                                        ...previous,
                                        review: event.target.value,
                                    }))
                                }
                                multiline
                                minRows={4}
                                fullWidth
                                error={Boolean(errors.review)}
                                helperText={errors.review}
                            />
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 1.5,
                                    justifyContent: 'flex-end',
                                }}
                            >
                                <Button variant="text" onClick={cancelForm}>
                                    {rt.cancel}
                                </Button>
                                <Button variant="contained" onClick={handleSubmit}>
                                    {rt.submitReview}
                                </Button>
                            </Box>
                        </Stack>
                    </Box>
                )}

                <Stack spacing={1.5}>
                    {allReviews.length === 0 && !showForm && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                textAlign: 'center',
                                py: 2,
                            }}
                        >
                            {rt.noReviews}
                        </Typography>
                    )}
                    {allReviews.map((review) => (
                        <Box
                            key={review.id}
                            sx={{
                                p: { xs: 2, md: 2.5 },
                                border: 1,
                                borderColor: 'divider',
                                borderRadius: 2,
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.25,
                                    flexWrap: 'wrap',
                                    mb: 1,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '50%',
                                        bgcolor: 'secondary.main',
                                        color: 'secondary.contrastText',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 700,
                                        fontSize: '0.9rem',
                                        flexShrink: 0,
                                    }}
                                >
                                    {review.name.trim().charAt(0).toUpperCase()}
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 700,
                                            color: 'text.primary',
                                            lineHeight: 1.3,
                                        }}
                                    >
                                        {review.name}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{ color: 'text.secondary' }}
                                    >
                                        {review.date}
                                    </Typography>
                                </Box>
                                <Box sx={{ ms: 'auto' }}>
                                    <Rating
                                        value={review.rating}
                                        readOnly
                                        size="small"
                                        sx={{ color: '#f5a623' }}
                                    />
                                </Box>
                            </Box>
                            <Typography
                                variant="body2"
                                sx={{
                                    lineHeight: 1.8,
                                    color: 'text.secondary',
                                }}
                            >
                                {review.text}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </Stack>
        </>
    );
}
