'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { BANNER_TITLE_CLASS, BANNER_SUBTITLE_CLASS } from './bannerStyles';

interface PageBannerProps {
  locale: string;
  title: ReactNode;
  label?: ReactNode;
  subtitle?: ReactNode;
  backgroundSrc?: string;
  ariaLabel?: string;
  animateTitle?: boolean;
  animateSubtitle?: boolean;
}

export function PageBanner({
  locale,
  title,
  label,
  subtitle,
  backgroundSrc = '/images/about/pattern.svg',
  ariaLabel,
  animateTitle = false,
  animateSubtitle = false,
}: PageBannerProps) {
  const isRtl = locale === 'ar';
  const titleClassName = [
    BANNER_TITLE_CLASS,
    'text-white',
    isRtl ? 'font-arabic' : '',
  ].join(' ');
  const subtitleClassName = [
    'mt-4 max-w-[640px]',
    BANNER_SUBTITLE_CLASS,
    isRtl ? 'font-arabic' : 'font-helvetica',
  ].join(' ');

  return (
    <section
      className="relative min-h-[370px] overflow-hidden bg-page-bg"
      dir={isRtl ? 'rtl' : 'ltr'}
      aria-label={ariaLabel}
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <Image
          src={backgroundSrc}
          alt=""
          fill
          sizes="100vw"
          className={['object-cover object-top', isRtl ? 'scale-x-[-1]' : ''].join(' ')}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#101010]/30 to-[#101010]/90" />
      </div>

      <div className="relative z-10 flex min-h-[370px] flex-col">
        <Navbar locale={locale} />

        <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col items-center justify-center px-[clamp(1rem,10vw,7.5rem)] pb-10 text-center">
          {label ? (
            <p className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 font-helvetica text-sm uppercase tracking-[0.24em] text-white/80">
              {label}
            </p>
          ) : null}
          {animateTitle ? (
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={titleClassName}
            >
              {title}
            </motion.h1>
          ) : (
            <h1 className={titleClassName}>{title}</h1>
          )}
          {subtitle ? (
            animateSubtitle ? (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={subtitleClassName}
              >
                {subtitle}
              </motion.p>
            ) : (
              <p className={subtitleClassName}>{subtitle}</p>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
