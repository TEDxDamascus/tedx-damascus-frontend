'use client';

import { PageBanner } from '@/components/shared/PageBanner';

interface AboutHeroProps {
  locale: string;
  label?: string;
  title?: string;
  meta?: string;
  /** Word before the highlighted word, e.g. "Our" in "Our Story". Takes precedence over `title`. */
  titlePrefix?: string;
  /** Word rendered in primary red, e.g. "Story" in "Our Story" or "Us" in "About Us". */
  titleHighlight?: string;
}

export function AboutHero({ locale, label, title, meta, titlePrefix, titleHighlight }: AboutHeroProps) {
  const isRtl = locale === 'ar';

  return (
    <PageBanner
      locale={locale}
      label={label}
      subtitle={meta}
      title={
        titleHighlight ? (
          <>
            {titlePrefix ? <span>{titlePrefix} </span> : null}
            <span className="text-primary">{titleHighlight}</span>
          </>
        ) : title ? (
          title.split(' ').map((word, index) => (
            <span key={index} className={word.toUpperCase() === 'US' ? 'text-primary' : ''}>
              {word}{' '}
            </span>
          ))
        ) : isRtl ? (
          'من نحن'
        ) : (
          <>
            About <span className="text-primary">Us</span>
          </>
        )
      }
    />
  );
}
