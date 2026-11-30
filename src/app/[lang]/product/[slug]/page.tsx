import { Suspense } from 'react';
import { Box } from '@mui/material';

import { ProductDetailsPage } from './ProductDetailsPage';

interface ProductPageProps {
    params: Promise<{
        lang: 'fa' | 'en';
        slug: string;
    }>;
}

export default function Page({ params }: ProductPageProps) {
    return (
        <Suspense
            fallback={
                <Box
                    sx={{
                        minHeight: '70vh',
                        backgroundColor: 'background.default',
                    }}
                />
            }
        >
            <ProductDetailsPage params={params} />
        </Suspense>
    );
}
