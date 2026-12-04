'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { PageBanner } from '@/components/shared/PageBanner';
import { teamApi, getImageUrl, type TeamMemberApiData } from '@/lib/api/client';
import { pickLocaleText } from '@/lib/utils';
import { TeamCard } from './TeamCard';
import { teamMemberHref } from '@/lib/team-member';

interface TeamPageProps {
  locale: string;
}

function arabicName(member: TeamMemberApiData): string {
  return pickLocaleText(member.name, 'ar').trim();
}

export function TeamPage({ locale }: TeamPageProps) {
  const t = useTranslations('Team');
  const isRtl = locale === 'ar';
  const yearParam = useSearchParams().get('year');

  const [liveMembers, setLiveMembers] = useState<TeamMemberApiData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    teamApi
      .getAll({ limit: 500 })
      .then((res: any) => {
        const raw: TeamMemberApiData[] = Array.isArray(res) ? res : (res?.data ?? []);
        setLiveMembers(raw);
      })
      .catch(() => setLiveMembers([]))
      .finally(() => setLoading(false));
  }, []);

  // When the nav's year dropdown links here with `?year=`, only show members from that edition.
  const filteredLive = yearParam
    ? liveMembers.filter((m) => String(m.year ?? '') === yearParam)
    : liveMembers;

  // Always order by Arabic name (أ، ب، ت…) even when the UI is in English.
  const members = [...filteredLive]
    .sort((a, b) => arabicName(a).localeCompare(arabicName(b), 'ar', { sensitivity: 'base' }))
    .map((live) => ({
      id: String(live._id),
      name: pickLocaleText(live.name, locale),
      role: '',
      category: `TEDx Damascus ${live.year ?? ''}`.trim(),
      photo: getImageUrl(live.image),
    }));

  return (
    <section className="relative overflow-hidden bg-page-bg" dir={isRtl ? 'rtl' : 'ltr'}>
      <PageBanner
        locale={locale}
        title={
          <>
            {t('heroTitleBefore')} <span className="text-primary">{t('heroTitleHighlight')}</span>
          </>
        }
      />

      {/* ── Our Team grid ── */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-16">
        <h2
          className={[
            'mb-12 flex items-center gap-3 font-helvetica text-[28px] font-normal text-white lg:text-[34px]',
            isRtl ? 'font-arabic flex-row-reverse' : '',
          ].join(' ')}
        >
          <span className="inline-block h-8 w-1 bg-primary" aria-hidden />
          {t('sectionTitle')}
        </h2>

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="animate-pulse font-helvetica text-white/40">Loading...</span>
          </div>
        ) : members.length === 0 ? (
          <p className={['py-16 text-center font-helvetica text-[#a8a8a8]', isRtl ? 'font-arabic' : ''].join(' ')}>
            {t('noMembers')}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m) => (
              <TeamCard
                key={m.id}
                href={teamMemberHref(locale, m.id)}
                photo={m.photo}
                name={m.name}
                role={m.role}
                category={m.category}
                isRtl={isRtl}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── CTA banner ── */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-24">
        <div className="relative flex flex-col items-start gap-6 overflow-hidden bg-card-bg p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
          <div className="max-w-xl">
            <h3
              className={['font-helvetica text-[26px] font-normal text-white lg:text-[32px]', isRtl ? 'font-arabic' : ''].join(
                ' '
              )}
            >
              {t('ctaTitle')}
            </h3>
            <p className={['mt-3 font-helvetica text-[15px] leading-[1.6] text-[#a8a8a8]', isRtl ? 'font-arabic' : ''].join(' ')}>
              {t('ctaDesc')}
            </p>
          </div>
          <Link
            href={`/${locale}/forms/volunteer`}
            className="inline-flex h-14 shrink-0 items-center justify-center whitespace-nowrap bg-primary px-8 font-helvetica text-[15px] font-medium uppercase tracking-[0.4px] text-[#f1f1f1] transition-opacity hover:opacity-90"
          >
            {t('ctaButton')}
          </Link>
        </div>
      </div>
    </section>
  );
}
