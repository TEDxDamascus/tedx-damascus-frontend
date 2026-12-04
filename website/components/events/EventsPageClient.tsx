'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search } from 'lucide-react';
import { Footer } from '@/components/layout';
import { PageBanner } from '@/components/shared/PageBanner';
import { EventCard } from './EventCard';
import { eventsApi } from '@/lib/api/client';
import { eventDetailHref } from '@/lib/event-slug';

function toSlug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
}

function formatEventDate(dateStr: string | undefined, locale: string): string {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const day = d.getDate();
    const month = d.toLocaleDateString(locale === 'ar' ? 'ar-SY' : 'en-US', { month: 'long' });
    return `${day} ${month}`;
  } catch {
    return dateStr;
  }
}
const INITIAL_VISIBLE = 9;
const LOAD_MORE_STEP = 9;

type LocaleString = string | { en?: string; ar?: string };

function loc(field: LocaleString | undefined, lang: 'en' | 'ar'): string {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] ?? field['en'] ?? '';
}

interface ApiEvent {
  _id?: string;
  id?: string | number;
  slug?: string;
  title?: LocaleString;
  name?: LocaleString;
  titleAr?: string;
  nameAr?: string;
  date?: string;
  startDate?: string;
  start_time?: string;
  startTime?: string;
  end_time?: string;
  time?: string;
  event_type?: string;
  category?: string;
  badge?: string;
  brief?: LocaleString;
  bio?: LocaleString;
  bioAr?: string;
  tagline?: LocaleString;
  taglineAr?: string;
  shortDescription?: LocaleString;
  description?: LocaleString;
  event_image?: string;
  image?: string;
  imageUrl?: string;
}

interface NormalizedEvent {
  id: string | number;
  slug: string;
  title: string;
  titleAr: string;
  dateLabel: string;
  timeLabel: string;
  endTimeLabel?: string;
  badge: string;
  brief: string;
  briefAr: string;
  description: string;
  descriptionAr: string;
  image?: string;
}

interface EventsPageClientProps {
  locale: string;
}

export function EventsPageClient({ locale }: EventsPageClientProps) {
  const t = useTranslations('Events');
  const isRtl = locale === 'ar';
  const typographyClass = [
    'text-base font-normal leading-6 tracking-[0.15px]',
    isRtl ? 'font-arabic' : 'font-helvetica',
  ].join(' ');

  const [events, setEvents] = useState<NormalizedEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  useEffect(() => {
    eventsApi
      .getAll({ status: 'published', limit: 500 })
      .then((res: unknown) => {
        const raw: ApiEvent[] = Array.isArray(res) ? res : ((res as { data?: ApiEvent[] })?.data ?? []);
        const normalized: NormalizedEvent[] = raw.map((e) => {
          const rawId = e._id ?? e.id;
          const enTitle = loc(e.title ?? e.name, 'en');
          const slug = e.slug || toSlug(enTitle) || String(rawId);
          return {
            id: rawId ?? '',
            slug,
            title: loc(e.title ?? e.name, 'en') || (e.titleAr ?? t('cardTitle')),
            titleAr: loc(e.title ?? e.name, 'ar') || (e.titleAr ?? loc(e.title ?? e.name, 'en')),
            dateLabel: formatEventDate(e.date ?? e.startDate, locale) || t('cardDate'),
            timeLabel: e.time ?? e.start_time ?? e.startTime ?? t('cardTime'),
            endTimeLabel: e.end_time,
            badge: e.event_type ?? e.category ?? e.badge ?? t('cardBadge'),
            brief: loc(e.brief, 'en'),
            briefAr: loc(e.brief, 'ar'),
            description: loc(e.description ?? e.bio ?? e.tagline ?? e.shortDescription, 'en'),
            descriptionAr: loc(e.description ?? e.bio ?? e.tagline ?? e.shortDescription, 'ar'),
            image: e.event_image ?? e.image ?? e.imageUrl,
          };
        });
        raw.forEach((e, i) => {
          try { localStorage.setItem(`tedx_event_${normalized[i].slug}`, JSON.stringify(e)); } catch {}
        });
        setEvents(normalized);
      })
      .catch(() => setFetchError(true))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;
    return events.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.titleAr.toLowerCase().includes(q) ||
        e.badge.toLowerCase().includes(q)
    );
  }, [query, events]);

  const shown = filtered.slice(0, visibleCount);
  const canLoadMore = shown.length < filtered.length;

  return (
    <>
      <PageBanner
        locale={locale}
        title={
          isRtl ? (
            t('title')
          ) : (
            <>
              Our <span className="text-primary">Events</span>
            </>
          )
        }
      />

      <section
        className="bg-black px-[clamp(1rem,10vw,7.5rem)] pb-20 pt-16"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="mx-auto w-full max-w-[1180px]">
          {/* Search */}
          <div className="relative mx-auto mb-10 w-full max-w-[min(100%,80rem)] sm:mb-12">
            <Search
              className="pointer-events-none absolute start-5 top-1/2 z-[1] h-[22px] w-[22px] -translate-y-1/2 text-primary"
              strokeWidth={2}
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(INITIAL_VISIBLE);
              }}
              placeholder={t('searchPlaceholder')}
              className={[
                'w-full rounded-lg border border-white/[0.08] bg-card-bg py-3.5 pe-5 ps-12 text-white outline-none',
                typographyClass,
                'placeholder:text-secondary-200',
                'transition-[box-shadow,border-color] focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/25',
                'text-start',
              ].join(' ')}
              aria-label={t('searchPlaceholder')}
            />
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-20">
              <span className="font-helvetica text-secondary-200 animate-pulse">
                Loading...
              </span>
            </div>
          )}

          {/* Grid */}
          {!loading && shown.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
              {shown.map((event, i) => (
                <EventCard
                  key={String(event.id ?? i)}
                  title={isRtl ? event.titleAr : event.title}
                  dateLabel={event.dateLabel}
                  timeLabel={event.timeLabel}
                  endTimeLabel={event.endTimeLabel}
                  brief={isRtl ? event.briefAr : event.brief}
                  description={isRtl ? event.descriptionAr : event.description}
                  isRtl={isRtl}
                  href={eventDetailHref(locale, event.slug)}
                  image={event.image}
                />
              ))}
            </div>
          )}

          {/* Empty / error */}
          {!loading && shown.length === 0 && (
            <p className={`mt-10 text-center text-secondary-200 ${typographyClass}`}>
              {fetchError ? 'Could not load events. Please try again later.' : t('noResults')}
            </p>
          )}

          {/* Load more */}
          {canLoadMore && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((c) => Math.min(c + LOAD_MORE_STEP, filtered.length))
                }
                className={[
                  'rounded-xs bg-primary px-6 py-3 font-helvetica text-md font-normal tracking-wide text-black',
                  'transition-opacity hover:opacity-90 active:opacity-80',
                  isRtl ? 'font-arabic normal-case' : '',
                ].join(' ')}
              >
                {t('loadMore')}
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer locale={locale} />
    </>
  );
}
