'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

import en from '@/src/lang/en.json';
import fa from '@/src/lang/fa.json';

export default function NotFound() {
    const { lang } = useParams<{ lang: 'fa' | 'en' }>();
    const dictionary = lang === 'fa' ? fa : en;

    useEffect(() => {
        document.documentElement.dataset.notFoundPage = 'true';
        window.dispatchEvent(
            new CustomEvent('notFoundPageChange', {
                detail: { isNotFound: true },
            })
        );

        return () => {
            delete document.documentElement.dataset.notFoundPage;
            window.dispatchEvent(
                new CustomEvent('notFoundPageChange', {
                    detail: { isNotFound: false },
                })
            );
        };
    }, []);

    return (
        <Box
            component="section"
            sx={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                backgroundColor: 'background.default',
                py: 8,
            }}
        >
            <Container maxWidth="sm">
                <Typography
                    variant="h1"
                    sx={{
                        fontWeight: 800,
                        fontSize: { xs: '5rem', md: '7rem' },
                        color: 'secondary.main',
                        mb: 1,
                        lineHeight: 1,
                    }}
                >
                    404
                </Typography>

                <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                    {dictionary.notFound.title}
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    {dictionary.notFound.description}
                </Typography>

                <Button
                    variant="contained"
                    href={`/${lang}`}
                    sx={{
                        px: 4,
                        py: 1.5,
                        fontWeight: 600,
                        borderRadius: 2,
                    }}
                >
                    {dictionary.notFound.backToHome}
                </Button>
            </Container>
        </Box>
    );
}