'use client';

import { useMemo, useState } from 'react';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import { TESTIMONIALS } from '@/src/data/testimonials';

export interface UserReview {
    id: string;
    name: string;
    rating: number;
    text: string;
    date: string;
}

const initialForm = { name: '', review: '', rating: 0 };

export function useProductReviews(
    product: Product,
    lang: 'fa' | 'en',
    dict: Dictionary
) {
    const rt = dict.productDetails.reviews;
    const [userReviews, setUserReviews] = useState<UserReview[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState<{
        name?: string;
        review?: string;
        rating?: string;
    }>({});
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    const productReviews = useMemo(
        () =>
            TESTIMONIALS.filter((review) => review.productSlug === product.slug).map(
                (review) => ({
                    id: review.id,
                    name: lang === 'fa' ? review.userNameFa : review.userName,
                    rating: review.rating,
                    text: lang === 'fa' ? review.reviewFa : review.review,
                    date:
                        lang === 'fa'
                            ? review.purchaseDateFa
                            : review.purchaseDate,
                })
            ),
        [product.slug, lang]
    );

    const allReviews = [...userReviews, ...productReviews];

    const handleSubmit = () => {
        const next: typeof errors = {};
        if (!form.name.trim()) next.name = rt.nameRequired;
        if (!form.review.trim()) next.review = rt.reviewRequired;
        if (form.rating <= 0) next.rating = rt.ratingRequired;
        setErrors(next);
        if (Object.keys(next).length > 0) return;

        setUserReviews((previous) => [
            {
                id: `user-${Date.now()}`,
                name: form.name.trim(),
                rating: form.rating,
                text: form.review.trim(),
                date: new Date().toLocaleDateString(
                    lang === 'fa' ? 'fa-IR' : 'en-US',
                    { year: 'numeric', month: 'long', day: 'numeric' }
                ),
            },
            ...previous,
        ]);
        setForm(initialForm);
        setErrors({});
        setShowForm(false);
        setSuccessMsg(rt.reviewSubmitted);
    };

    const cancelForm = () => {
        setShowForm(false);
        setErrors({});
    };

    return {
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
    };
}
