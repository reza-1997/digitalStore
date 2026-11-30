export const ZOOM_FACTOR = 2.5;
export const THUMB_SIZE = 88;
export const THUMB_GAP = 8;
export const MAX_DESKTOP_THUMB_COUNT = 4;
export const DEFAULT_DESKTOP_THUMB_COUNT = 3;
export const MAX_MOBILE_THUMB_COUNT = 4;

export const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);
