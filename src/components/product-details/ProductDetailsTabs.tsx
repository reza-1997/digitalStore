'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import { IntroductionSection } from './product-details-tabs/IntroductionSection';
import { SpecificationsSection } from './product-details-tabs/SpecificationsSection';
import { ReviewsSection } from './product-details-tabs/ReviewsSection';

interface ProductDetailsTabsProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
}

export function ProductDetailsTabs({
    product,
    lang,
    dict,
}: ProductDetailsTabsProps) {
    const t = dict.productDetails;
    const [tab, setTab] = useState(0);
    const sectionRefs = useRef<(HTMLElement | null)[]>([]);

    const handleTabChange = (_: unknown, value: number) => {
        setTab(value);
        sectionRefs.current[value]?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    useEffect(() => {
        const updateActiveTab = () => {
            let active = 0;
            sectionRefs.current.forEach((element, index) => {
                if (element && element.getBoundingClientRect().top <= 100) {
                    active = index;
                }
            });
            setTab(active);
        };

        updateActiveTab();
        window.addEventListener('scroll', updateActiveTab, { passive: true });
        return () => window.removeEventListener('scroll', updateActiveTab);
    }, []);

    return (
        <Box>
            <Box
                sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1100,
                    backgroundColor: 'background.default',
                }}
            >
                <Tabs
                    value={tab}
                    onChange={handleTabChange}
                    aria-label={t.description}
                    variant="fullWidth"
                    sx={{
                        minHeight: 48,
                        borderBottom: 1,
                        borderColor: 'divider',
                        '& .MuiTab-root': {
                            minHeight: 48,
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                        },
                        '& .MuiTabIndicator-root': {
                            height: 3,
                            borderRadius: '3px 3px 0 0',
                        },
                    }}
                >
                    <Tab label={t.tabs.introduction} />
                    <Tab label={t.tabs.details} />
                    <Tab label={t.tabs.reviews} />
                </Tabs>
            </Box>

            <Box sx={{ pt: { xs: 2.5, md: 3.5 } }}>
                <Box
                    ref={(element: HTMLElement | null) => {
                        sectionRefs.current[0] = element;
                    }}
                    sx={{ scrollMarginTop: '60px' }}
                >
                    <IntroductionSection
                        product={product}
                        lang={lang}
                        dict={dict}
                    />
                </Box>

                <Box
                    ref={(element: HTMLElement | null) => {
                        sectionRefs.current[1] = element;
                    }}
                    sx={{ scrollMarginTop: '60px', mt: { xs: 4, md: 6 } }}
                >
                    <SpecificationsSection
                        product={product}
                        lang={lang}
                        dict={dict}
                    />
                </Box>

                <Box
                    ref={(element: HTMLElement | null) => {
                        sectionRefs.current[2] = element;
                    }}
                    sx={{ scrollMarginTop: '60px', mt: { xs: 4, md: 6 } }}
                >
                    <ReviewsSection
                        product={product}
                        lang={lang}
                        dict={dict}
                    />
                </Box>
            </Box>
        </Box>
    );
}
