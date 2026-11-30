import { CategoryHero } from '@/src/components/common';
import { CATEGORIES, SUBCATEGORIES } from '@/src/data/mockData';
import type { Dictionary } from '@/src/lang/dictionary';
import type { Product } from '@/src/types';
import { getProductListingHref } from '@/src/utils/productLinks';

interface ProductPageHeroProps {
    product: Product;
    lang: 'fa' | 'en';
    dict: Dictionary;
}

export function ProductPageHero({
    product,
    lang,
    dict,
}: ProductPageHeroProps) {
    const category = CATEGORIES.find(
        (item) => item.slug === product.categorySlug
    );
    const subcategory = SUBCATEGORIES.find(
        (item) => item.slug === product.subcategorySlug
    );

    const breadcrumbs = [
        {
            label: dict.productsPage.breadcrumbs.home,
            href: `/${lang}`,
        },
        {
            label: dict.productsPage.breadcrumbs.products,
            href: `/${lang}/products`,
        },
        ...(category
            ? [
                  {
                      label: category.name[lang],
                      href: getProductListingHref(lang, {
                          category: category.slug,
                      }),
                  },
              ]
            : []),
        ...(subcategory
            ? [
                  {
                      label: subcategory.name[lang],
                      href: getProductListingHref(lang, {
                          category: product.categorySlug,
                          subcategory: subcategory.slug,
                      }),
                  },
              ]
            : []),
        { label: product.title[lang] },
    ];

    const image =
        subcategory?.image || category?.image?.[0] || undefined;

    return (
        <CategoryHero
            variant="static"
            lang={lang}
            image={image}
            breadcrumbs={breadcrumbs}
            breadcrumbsSx={{
                '& .MuiTypography-root, & .MuiLink-root, & .MuiBreadcrumbs-separator':
                    {
                        fontSize: { xs: '0.85rem', sm: '1rem' },
                    },
            }}
        />
    );
}
