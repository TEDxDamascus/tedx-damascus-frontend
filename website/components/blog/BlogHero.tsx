'use client';

import { PageBanner } from '@/components/shared/PageBanner';

interface BlogHeroProps {
  locale: string;
  label?: string;
  title?: string;
  meta?: string;
}

export function BlogHero({ locale, label, title, meta }: BlogHeroProps) {
  const isRtl = locale === 'ar';

  return (
    <PageBanner
      locale={locale}
      label={label}
      subtitle={meta}
      title={
        title ? (
          title
        ) : isRtl ? (
          'مدونة'
        ) : (
          <>
            Our <span className="text-primary">Blogs</span>
          </>
        )
      }
    />
  );
}