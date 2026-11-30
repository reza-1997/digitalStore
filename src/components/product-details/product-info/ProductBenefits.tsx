'use client';

import { Box, Typography } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

import type { Dictionary } from '@/src/lang/dictionary';

interface ProductBenefitsProps {
    dict: Dictionary;
}

export function ProductBenefits({ dict }: ProductBenefitsProps) {
    const t = dict.productDetails.benefits;
    const benefits = [
        {
            icon: LocalShippingIcon,
            title: t.shipping,
            desc: t.shippingDesc,
        },
        {
            icon: AssignmentReturnIcon,
            title: t.returns,
            desc: t.returnsDesc,
        },
        {
            icon: VerifiedUserIcon,
            title: t.payment,
            desc: t.paymentDesc,
        },
        {
            icon: SupportAgentIcon,
            title: t.support,
            desc: t.supportDesc,
        },
    ];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            {benefits.map(({ icon: Icon, title, desc }, index) => (
                <Box
                    key={title}
                    sx={{
                        display: 'flex',
                        gap: 1.5,
                        alignItems: 'flex-start',
                        py: index === 0 ? 0 : 1.5,
                    }}
                >
                    <Icon
                        sx={{
                            color: 'secondary.main',
                            fontSize: 26,
                            mt: '2px',
                        }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 700,
                                color: 'text.primary',
                                lineHeight: 1.4,
                            }}
                        >
                            {title}
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                display: 'block',
                                color: 'text.secondary',
                                lineHeight: 1.6,
                                mt: 0.25,
                            }}
                        >
                            {desc}
                        </Typography>
                    </Box>
                </Box>
            ))}
        </Box>
    );
}
