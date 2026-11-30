'use client';

import { useRef } from 'react';
import { Box, Fade, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import FullscreenIcon from '@mui/icons-material/Fullscreen';

import ProductImage from '@/src/components/common/product/ProductImage';
import { useGalleryZoom } from './useGalleryZoom';

interface GalleryMainImageProps {
    src: string | undefined;
    alt: string;
    fullscreenLabel: string;
    isRtl: boolean;
    hasMultiple: boolean;
    onPrevious: () => void;
    onNext: () => void;
    onOpenFullscreen: () => void;
}

const navButtonSx = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
    boxShadow: 1,
    '&:hover': { bgcolor: 'background.paper' },
    zIndex: 2,
} as const;

export const GalleryMainImage = ({
    src,
    alt,
    fullscreenLabel,
    isRtl,
    hasMultiple,
    onPrevious,
    onNext,
    onOpenFullscreen,
}: GalleryMainImageProps) => {
    const imageBoxRef = useRef<HTMLDivElement | null>(null);
    const previewRef = useRef<HTMLDivElement | null>(null);
    const zoom = useGalleryZoom(imageBoxRef, previewRef);
    const PrevIcon = isRtl ? ChevronRightIcon : ChevronLeftIcon;
    const NextIcon = isRtl ? ChevronLeftIcon : ChevronRightIcon;

    return (
        <Box sx={{ flex: 1, minWidth: 0, order: { xs: 0, lg: 1 } }}>
            <Box
                ref={imageBoxRef}
                sx={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: 2,
                    overflow: 'hidden',
                    border: 1,
                    borderColor: 'divider',
                    bgcolor: 'action.hover',
                    cursor: 'zoom-in',
                }}
                onClick={onOpenFullscreen}
                onMouseEnter={zoom.handleMouseEnter}
                onMouseMove={zoom.handleMouseMove}
                onMouseLeave={zoom.handleMouseLeave}
            >
                <ProductImage
                    key={src}
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 55vw"
                    style={{ objectFit: 'cover' }}
                />

                <Fade
                    in={zoom.canHoverZoom && zoom.isZoomVisible}
                    timeout={150}
                    unmountOnExit
                >
                    <Box
                        ref={previewRef}
                        sx={{
                            position: 'absolute',
                            top: 12,
                            insetInlineEnd: 12,
                            zIndex: 3,
                            width: '34%',
                            maxWidth: 340,
                            minWidth: 200,
                            aspectRatio: '1 / 1',
                            borderRadius: 2,
                            border: 1,
                            borderColor: 'divider',
                            bgcolor: 'background.paper',
                            boxShadow: 3,
                            overflow: 'hidden',
                            pointerEvents: 'none',
                        }}
                    >
                        {zoom.zoom && src && (
                            <Box
                                component="img"
                                src={src}
                                alt=""
                                sx={{
                                    position: 'absolute',
                                    left: zoom.zoom.left,
                                    top: zoom.zoom.top,
                                    width: zoom.zoom.width,
                                    height: zoom.zoom.height,
                                    maxWidth: 'none',
                                    pointerEvents: 'none',
                                    userSelect: 'none',
                                }}
                            />
                        )}
                    </Box>
                </Fade>

                <IconButton
                    aria-label={fullscreenLabel}
                    onClick={(event) => {
                        event.stopPropagation();
                        onOpenFullscreen();
                    }}
                    sx={{
                        position: 'absolute',
                        top: 12,
                        insetInlineStart: 12,
                        zIndex: 2,
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        boxShadow: 1,
                        '&:hover': { bgcolor: 'background.paper' },
                    }}
                >
                    <FullscreenIcon fontSize="small" />
                </IconButton>

                {hasMultiple && (
                    <>
                        <IconButton
                            aria-label="Previous image"
                            onClick={(event) => {
                                event.stopPropagation();
                                onPrevious();
                            }}
                            sx={{ ...navButtonSx, insetInlineStart: 8 }}
                        >
                            <PrevIcon />
                        </IconButton>
                        <IconButton
                            aria-label="Next image"
                            onClick={(event) => {
                                event.stopPropagation();
                                onNext();
                            }}
                            sx={{ ...navButtonSx, insetInlineEnd: 8 }}
                        >
                            <NextIcon />
                        </IconButton>
                    </>
                )}
            </Box>
        </Box>
    );
};
