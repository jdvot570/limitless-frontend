"use client";

import { useTranslation as useTranslationContext } from '@/contexts/TranslationContext';
import { useRouter, usePathname } from 'next/navigation';

export function useTranslation() {
  const { t, locale, setLocale } = useTranslationContext();
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: 'en' | 'fr' | 'nl'): void => {
    setLocale(newLocale);
    // Update URL
    const segments = pathname.split('/');
    segments[1] = newLocale; // Replace locale in URL
    router.push(segments.join('/'));
  };

  return {
    t,
    locale,
    switchLanguage,
  };
}