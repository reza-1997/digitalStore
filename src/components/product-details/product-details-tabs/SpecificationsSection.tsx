'use client';

import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Typography,
} from '@mui/material';

import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';

interface SpecificationsSectionProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
}

export function SpecificationsSection({
    product,
    lang,
    dict,
}: SpecificationsSectionProps) {
    return (
        <>
            <Typography
                variant="h5"
                component="h2"
                sx={{
                    fontWeight: 700,
                    mb: { xs: 2.5, md: 3.5 },
                    color: 'text.primary',
                }}
            >
                {dict.productDetails.tabs.details}
            </Typography>
            <TableContainer sx={{ overflowX: 'auto' }}>
                <Table
                    size="small"
                    sx={{
                        minWidth: { xs: 480, sm: 'auto' },
                        '& .MuiTableCell-root': {
                            borderBottom: '1px solid',
                            borderColor: 'divider',
                            py: 1.5,
                            px: 2,
                            verticalAlign: 'top',
                        },
                        '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                            borderBottom: '1px solid',
                            borderColor: 'divider',
                        },
                    }}
                >
                    <TableBody>
                        {product.specifications.map((spec, index) => (
                            <TableRow key={index} hover>
                                <TableCell
                                    sx={{
                                        width: '38%',
                                        color: 'text.secondary',
                                        fontWeight: 500,
                                        textAlign: 'start',
                                    }}
                                >
                                    {spec.key[lang]}
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: 500,
                                        color: 'text.primary',
                                        textAlign: 'center',
                                    }}
                                >
                                    {spec.value[lang]}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}
