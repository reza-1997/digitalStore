'use client';

import {
    useCallback,
    useLayoutEffect,
    useRef,
    useState,
    type MouseEvent as ReactMouseEvent,
    type RefObject,
} from 'react';
import { useMediaQuery } from '@mui/material';

import { clamp, ZOOM_FACTOR } from './galleryConstants';

export interface ZoomGeometry {
    left: number;
    top: number;
    width: number;
    height: number;
}

export const useGalleryZoom = (
    imageBoxRef: RefObject<HTMLDivElement | null>,
    previewRef: RefObject<HTMLDivElement | null>
) => {
    const canHoverZoom = useMediaQuery('(hover: hover) and (pointer: fine)');
    const [isZoomVisible, setIsZoomVisible] = useState(false);
    const [zoom, setZoom] = useState<ZoomGeometry | null>(null);
    const pendingPoint = useRef<{ x: number; y: number } | null>(null);

    const updateZoom = useCallback((clientX: number, clientY: number) => {
        const img = imageBoxRef.current?.querySelector('img');
        const preview = previewRef.current;
        if (!img) return;
        if (!preview) {
            pendingPoint.current = { x: clientX, y: clientY };
            return;
        }

        const rect = img.getBoundingClientRect();
        const { naturalWidth, naturalHeight } = img;
        if (!naturalWidth || !naturalHeight || !rect.width) return;

        const fitScale = Math.max(
            rect.width / naturalWidth,
            rect.height / naturalHeight
        );
        const paintW = naturalWidth * fitScale;
        const paintH = naturalHeight * fitScale;
        const offsetX = (rect.width - paintW) / 2;
        const offsetY = (rect.height - paintH) / 2;

        const fx = clamp(
            (clientX - rect.left - offsetX) / paintW,
            0,
            1
        );
        const fy = clamp(
            (clientY - rect.top - offsetY) / paintH,
            0,
            1
        );

        const width = paintW * ZOOM_FACTOR;
        const height = paintH * ZOOM_FACTOR;
        setZoom({
            left: clamp(
                preview.clientWidth / 2 - fx * width,
                preview.clientWidth - width,
                0
            ),
            top: clamp(
                preview.clientHeight / 2 - fy * height,
                preview.clientHeight - height,
                0
            ),
            width,
            height,
        });
    }, [imageBoxRef, previewRef]);

    useLayoutEffect(() => {
        if (!isZoomVisible || !pendingPoint.current) return;
        const { x, y } = pendingPoint.current;
        pendingPoint.current = null;
        updateZoom(x, y);
    }, [isZoomVisible, updateZoom]);

    const handleMouseEnter = (event: ReactMouseEvent) => {
        if (!canHoverZoom) return;
        setIsZoomVisible(true);
        updateZoom(event.clientX, event.clientY);
    };

    const handleMouseMove = (event: ReactMouseEvent) => {
        if (!canHoverZoom || !isZoomVisible) return;
        updateZoom(event.clientX, event.clientY);
    };

    const handleMouseLeave = () => setIsZoomVisible(false);

    return {
        canHoverZoom,
        isZoomVisible,
        zoom,
        handleMouseEnter,
        handleMouseMove,
        handleMouseLeave,
    };
};
