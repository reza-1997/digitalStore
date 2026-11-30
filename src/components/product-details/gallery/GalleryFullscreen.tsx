'use client';

import { Box, Dialog, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';

import ProductImage from '@/src/components/common/product/ProductImage';

interface GalleryFullscreenProps {
    open: boolean;
    images: string[];
    activeIndex: number;
    alt: string;
    isRtl: boolean;
    closeLabel: string;
    onIndexChange: (index: number) => void;
    onClose: () => void;
}

const navButtonSx = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    border: 1,
    boxShadow: 1,
    zIndex: 2,
} as const;

export const GalleryFullscreen = ({
    open,
    images,
    activeIndex,
    alt,
    isRtl,
    closeLabel,
    onIndexChange,
    onClose,
}: GalleryFullscreenProps) => {
    const PrevIcon = isRtl ? ChevronRightIcon : ChevronLeftIcon;
    const NextIcon = isRtl ? ChevronLeftIcon : ChevronRightIcon;
    const viewerSrc = images[activeIndex];

    const goViewer = (direction: -1 | 1) => {
        onIndexChange(
            (activeIndex + direction + images.length) % images.length
        );
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            onKeyDown={(event) => {
                if (event.key === 'ArrowLeft') {
                    goViewer(isRtl ? 1 : -1);
                } else if (event.key === 'ArrowRight') {
                    goViewer(isRtl ? -1 : 1);
                }
            }}
            maxWidth="lg"
            fullWidth
            slotProps={{
                paper: {
                    sx: {
                        bgcolor: 'rgba(0,0,0,0.92)',
                        boxShadow: 'none',
                        m: { xs: 1, sm: 3 },
                        borderRadius: 2,
                        overflow: 'hidden',
                    },
                },
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    width: '100%',
                    height: { xs: '70vh', sm: '80vh' },
                }}
            >
                <ProductImage
                    key={viewerSrc}
                    src={viewerSrc}
                    alt={alt}
                    fill
                    sizes="90vw"
                    style={{ objectFit: 'cover' }}
                />
                {images.length > 1 && (
                    <>
                        <IconButton
                            aria-label="Previous image"
                            onClick={() => goViewer(-1)}
                            sx={{
                                ...navButtonSx,
                                insetInlineStart: 8,
                                color: 'common.white',
                                bgcolor: 'rgba(255,255,255,0.12)',
                                borderColor: 'rgba(255,255,255,0.32)',
                                '&:hover': {
                                    bgcolor: 'rgba(255,255,255,0.24)',
                                },
                            }}
                        >
                            <PrevIcon />
                        </IconButton>
                        <IconButton
                            aria-label="Next image"
                            onClick={() => goViewer(1)}
                            sx={{
                                ...navButtonSx,
                                insetInlineEnd: 8,
                                color: 'common.white',
                                bgcolor: 'rgba(255,255,255,0.12)',
                                borderColor: 'rgba(255,255,255,0.32)',
                                '&:hover': {
                                    bgcolor: 'rgba(255,255,255,0.24)',
                                },
                            }}
                        >
                            <NextIcon />
                        </IconButton>
                    </>
                )}
                <IconButton
                    aria-label={closeLabel}
                    onClick={onClose}
                    sx={{
                        position: 'absolute',
                        top: 8,
                        insetInlineEnd: 8,
                        color: 'common.white',
                        '&:hover': {
                            bgcolor: 'rgba(255,255,255,0.15)',
                        },
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Box>
        </Dialog>
    );
};
