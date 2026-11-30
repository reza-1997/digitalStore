'use client';

import { useEffect, useRef } from 'react';
import { Box, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import ProductImage from '@/src/components/common/product/ProductImage';
import {
    DEFAULT_DESKTOP_THUMB_COUNT,
    MAX_DESKTOP_THUMB_COUNT,
    MAX_MOBILE_THUMB_COUNT,
    THUMB_GAP,
    THUMB_SIZE,
} from './galleryConstants';

interface GalleryThumbnailsProps {
    images: string[];
    overrideImage?: string | null;
    activeIndex: number;
    onSelect: (index: number) => void;
    isRtl: boolean;
}

export const GalleryThumbnails = ({
    images,
    overrideImage,
    activeIndex,
    onSelect,
    isRtl,
}: GalleryThumbnailsProps) => {
    const thumbsRef = useRef<HTMLDivElement | null>(null);
    const hasMultiple = images.length > 1;
    const desktopThumbCount =
        images.length > MAX_DESKTOP_THUMB_COUNT
            ? MAX_DESKTOP_THUMB_COUNT
            : Math.min(images.length, DEFAULT_DESKTOP_THUMB_COUNT);
    const mobileThumbCount = Math.min(images.length, MAX_MOBILE_THUMB_COUNT);
    const hasDesktopThumbOverflow = images.length > desktopThumbCount;
    const hasMobileThumbOverflow = images.length > mobileThumbCount;
    const PrevIcon = isRtl ? ChevronRightIcon : ChevronLeftIcon;
    const NextIcon = isRtl ? ChevronLeftIcon : ChevronRightIcon;

    const scrollThumbs = (direction: -1 | 1, vertical = false) => {
        const thumbWidth =
            thumbsRef.current?.firstElementChild?.getBoundingClientRect()
                .width ?? THUMB_SIZE;
        thumbsRef.current?.scrollBy(
            vertical
                ? { top: direction * (THUMB_SIZE + THUMB_GAP), behavior: 'smooth' }
                : {
                      left:
                          direction *
                          (isRtl ? -1 : 1) *
                          (thumbWidth + THUMB_GAP),
                      behavior: 'smooth',
                  }
        );
    };

    useEffect(() => {
        if (overrideImage) return;
        thumbsRef.current
            ?.querySelector<HTMLButtonElement>(
                `[data-thumb-index="${activeIndex}"]`
            )
            ?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'nearest',
            });
    }, [images, overrideImage, activeIndex]);

    if (!hasMultiple) return null;

    return (
        <Box
            sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: { xs: 'row', lg: 'column' },
                gap: { xs: 0, lg: 1 },
                order: { xs: 0, lg: -1 },
                width: { xs: '100%', lg: 88 },
                flexShrink: { lg: 0 },
                alignItems: 'center',
                justifyContent: 'flex-start',
            }}
        >
            {hasDesktopThumbOverflow && (
                <IconButton
                    aria-label="Scroll thumbnails up"
                    size="small"
                    onClick={() => scrollThumbs(-1, true)}
                    sx={{ display: { xs: 'none', lg: 'inline-flex' } }}
                >
                    <KeyboardArrowUpIcon fontSize="small" />
                </IconButton>
            )}
            {hasMobileThumbOverflow && (
                <IconButton
                    aria-label={
                        isRtl
                            ? 'Scroll thumbnails right'
                            : 'Scroll thumbnails left'
                    }
                    size="small"
                    onClick={() => scrollThumbs(-1)}
                    sx={{
                        display: { xs: 'inline-flex', lg: 'none' },
                        position: 'absolute',
                        insetInlineStart: 0,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 1,
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        boxShadow: 1,
                        '&:hover': { bgcolor: 'background.paper' },
                    }}
                >
                    <PrevIcon fontSize="small" />
                </IconButton>
            )}
            <Box
                ref={thumbsRef}
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'row', lg: 'column' },
                    gap: `${THUMB_GAP}px`,
                    width: { xs: '100%', lg: `${THUMB_SIZE}px` },
                    height: {
                        xs: 'auto',
                        lg: `${
                            THUMB_SIZE * desktopThumbCount +
                            THUMB_GAP * (desktopThumbCount - 1)
                        }px`,
                    },
                    minWidth: 0,
                    flex: { xs: '1 1 0', lg: 'none' },
                    overflowX: { xs: 'auto', lg: 'hidden' },
                    overflowY: { xs: 'hidden', lg: 'auto' },
                    scrollSnapType: {
                        xs: 'x mandatory',
                        lg: 'y mandatory',
                    },
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': { display: 'none' },
                }}
            >
                {images.map((src, index) => {
                    const isActive =
                        !overrideImage && index === activeIndex;
                    return (
                        <Box
                            key={`${src}-${index}`}
                            component="button"
                            type="button"
                            data-thumb-index={index}
                            onClick={() => onSelect(index)}
                            aria-label={`View image ${index + 1}`}
                            aria-pressed={isActive}
                            sx={{
                                flexShrink: 0,
                                width: {
                                    xs: `calc((100% - ${
                                        THUMB_GAP * (mobileThumbCount - 1)
                                    }px) / ${mobileThumbCount})`,
                                    lg: THUMB_SIZE,
                                },
                                height: { xs: 'auto', lg: THUMB_SIZE },
                                flex: {
                                    xs: `0 0 calc((100% - ${
                                        THUMB_GAP * (mobileThumbCount - 1)
                                    }px) / ${mobileThumbCount})`,
                                    lg: `0 0 ${THUMB_SIZE}px`,
                                },
                                aspectRatio: '1 / 1',
                                scrollSnapAlign: 'start',
                                p: 0.5,
                                borderRadius: 1.5,
                                border: 2,
                                borderColor: isActive
                                    ? 'primary.main'
                                    : 'divider',
                                bgcolor: 'background.paper',
                                cursor: 'pointer',
                                overflow: 'hidden',
                                position: 'relative',
                                transition:
                                    'border-color 200ms ease, box-shadow 200ms ease',
                                '&:hover': {
                                    borderColor: isActive
                                        ? 'primary.main'
                                        : 'text.secondary',
                                },
                                '&:focus-visible': {
                                    outline: '2px solid',
                                    outlineColor: 'primary.main',
                                    outlineOffset: 2,
                                },
                            }}
                        >
                            <ProductImage
                                src={src}
                                alt=""
                                fill
                                sizes="72px"
                                style={{ objectFit: 'cover' }}
                            />
                        </Box>
                    );
                })}
            </Box>
            {hasDesktopThumbOverflow && (
                <IconButton
                    aria-label="Scroll thumbnails down"
                    size="small"
                    onClick={() => scrollThumbs(1, true)}
                    sx={{ display: { xs: 'none', lg: 'inline-flex' } }}
                >
                    <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
            )}
            {hasMobileThumbOverflow && (
                <IconButton
                    aria-label={
                        isRtl
                            ? 'Scroll thumbnails left'
                            : 'Scroll thumbnails right'
                    }
                    size="small"
                    onClick={() => scrollThumbs(1)}
                    sx={{
                        display: { xs: 'inline-flex', lg: 'none' },
                        position: 'absolute',
                        insetInlineEnd: 0,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 1,
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        boxShadow: 1,
                        '&:hover': { bgcolor: 'background.paper' },
                    }}
                >
                    <NextIcon fontSize="small" />
                </IconButton>
            )}
        </Box>
    );
};
