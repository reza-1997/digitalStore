'use client';

import { useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import CheckIcon from '@mui/icons-material/Check';
import PinterestIcon from '@mui/icons-material/Pinterest';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';

import type { Dictionary } from '@/src/lang/dictionary';

interface ProductShareProps {
    dict: Dictionary;
}

export function ProductShare({ dict }: ProductShareProps) {
    const [linkCopied, setLinkCopied] = useState(false);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setLinkCopied(true);
            window.setTimeout(() => setLinkCopied(false), 1600);
        } catch {
            setLinkCopied(false);
        }
    };

    const shareButtons = [
        {
            label: dict.productDetails.copyLink,
            icon: linkCopied ? CheckIcon : ContentCopyIcon,
            onClick: handleCopyLink,
        },
        { label: 'Facebook', icon: FacebookIcon, onClick: () => undefined },
        { label: 'Instagram', icon: InstagramIcon, onClick: () => undefined },
        { label: 'X', icon: XIcon, onClick: () => undefined },
        { label: 'WhatsApp', icon: WhatsAppIcon, onClick: () => undefined },
        { label: 'Pinterest', icon: PinterestIcon, onClick: () => undefined },
    ];

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                flexWrap: 'wrap',
            }}
        >
            <Typography
                variant="caption"
                sx={{ fontWeight: 600, me: 1, color: 'text.secondary' }}
            >
                {dict.productDetails.share}
            </Typography>
            {shareButtons.map(({ label, icon: Icon, onClick }) => (
                <IconButton
                    key={label}
                    size="small"
                    aria-label={label}
                    onClick={onClick}
                    sx={{
                        border: 1,
                        borderColor: 'divider',
                        color: 'text.secondary',
                        '&:hover': {
                            color: 'primary.main',
                            borderColor: 'primary.main',
                        },
                    }}
                >
                    <Icon sx={{ fontSize: 18 }} />
                </IconButton>
            ))}
        </Box>
    );
}
