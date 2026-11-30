'use client';

import { useMemo, useState } from 'react';
import { Box } from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import { GalleryMainImage } from './gallery/GalleryMainImage';
import { GalleryThumbnails } from './gallery/GalleryThumbnails';
import { GalleryFullscreen } from './gallery/GalleryFullscreen';
import { clamp } from './gallery/galleryConstants';

interface ProductGalleryProps {
    images: string[];
    /** When set (e.g. a selected color variant), overrides the active slide image. */
    overrideImage?: string | null;
    alt: string;
    activeIndex: number;
    onSelect: (index: number) => void;
    isRtl: boolean;
    dict: Dictionary;
}

export const ProductGallery = ({
    images,
    overrideImage,
    alt,
    activeIndex,
    onSelect,
    isRtl,
    dict,
}: ProductGalleryProps) => {
    const t = dict.productDetails;
    const hasMultiple = images.length > 1;
    const safeIndex = Math.min(Math.max(activeIndex, 0), images.length - 1);
    const displaySrc = overrideImage || images[safeIndex];

    const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
    const [fullscreenIndex, setFullscreenIndex] = useState(0);

    const viewerImages = useMemo(() => {
        if (overrideImage && !images.includes(overrideImage)) {
            return [overrideImage, ...images];
        }
        return images;
    }, [images, overrideImage]);

    const safeViewerIndex = clamp(
        fullscreenIndex,
        0,
        Math.max(viewerImages.length - 1, 0)
    );

    const openFullscreen = () => {
        setFullscreenIndex(
            overrideImage && viewerImages[0] === overrideImage ? 0 : safeIndex
        );
        setIsFullscreenOpen(true);
    };

    const goTo = (direction: -1 | 1) => {
        onSelect((safeIndex + direction + images.length) % images.length);
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', lg: 'row' },
                    gap: { xs: 1.5, lg: 2 },
                    alignItems: { xs: 'stretch', lg: 'flex-start' },
                }}
            >
                <GalleryMainImage
                    src={displaySrc}
                    alt={alt}
                    fullscreenLabel={t.viewFullscreen}
                    isRtl={isRtl}
                    hasMultiple={hasMultiple}
                    onPrevious={() => goTo(-1)}
                    onNext={() => goTo(1)}
                    onOpenFullscreen={openFullscreen}
                />

                <GalleryThumbnails
                    images={images}
                    overrideImage={overrideImage}
                    activeIndex={safeIndex}
                    onSelect={onSelect}
                    isRtl={isRtl}
                />
            </Box>

            <GalleryFullscreen
                open={isFullscreenOpen}
                images={viewerImages}
                activeIndex={safeViewerIndex}
                alt={alt}
                isRtl={isRtl}
                closeLabel={t.closeViewer}
                onIndexChange={setFullscreenIndex}
                onClose={() => setIsFullscreenOpen(false)}
            />
        </Box>
    );
};
