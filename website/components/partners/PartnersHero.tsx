'use client';

import { PageBanner } from '@/components/shared/PageBanner';

interface PartnersHeroProps {
  locale: string;
}

export default function PartnersHero({ locale }: PartnersHeroProps) {
  const isRtl = locale === "ar";

  return (
    <PageBanner
      locale={locale}
      ariaLabel={isRtl ? 'شركاؤنا' : 'Our Partners'}
      animateTitle
      animateSubtitle
      title={
        isRtl ? (
          <>
            شركاؤنا <span className="text-primary">الرسميين</span>
          </>
        ) : (
          <>
            Our <span className="text-primary">Partners</span>
          </>
        )
      }
      subtitle={
        isRtl
          ? 'حدث TEDxDamascus أصبح ممكناً بفضل التعاون مع منظمات تطلعية تؤمن بقوة الأفكار في تغيير العالم.'
          : 'TEDx Damascus is made possible through the collaboration of forward-thinking organizations that believe in the power of ideas to change the world.'
      }
    />
  );
}
