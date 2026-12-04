'use client';

import { PageBanner } from '@/components/shared/PageBanner';

interface OrganizersHeroProps {
  locale: string;
}

export default function OrganizersHero({ locale }: OrganizersHeroProps) {
  const isRtl = locale === "ar";

  return (
    <PageBanner
      locale={locale}
      ariaLabel={isRtl ? 'منظمونا' : 'Our Organizers'}
      animateTitle
      title={
        isRtl ? (
          <>
            منظمونا <span className="text-primary">الرسميون</span>
          </>
        ) : (
          <>
            Our <span className="text-primary">Organizers</span>
          </>
        )
      }
    />
  );
}
