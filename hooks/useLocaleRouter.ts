"use client";

import { useRouter, usePathname } from "next/navigation";
import { useTranslation } from "./useTranslation";

export function useLocaleRouter() {
  const router = useRouter();
  const pathname = usePathname();
  const { locale, switchLanguage } = useTranslation();

  const push = (href: string) => {
    // Ensure href includes locale
    const localizedHref = href.startsWith('/') && !href.startsWith(`/${locale}`) 
      ? `/${locale}${href}` 
      : href;
    router.push(localizedHref);
  };

  const replace = (href: string) => {
    // Ensure href includes locale
    const localizedHref = href.startsWith('/') && !href.startsWith(`/${locale}`) 
      ? `/${locale}${href}` 
      : href;
    router.replace(localizedHref);
  };

  const createLocalizedPath = (href: string, targetLocale?: string) => {
    const localeToUse = targetLocale || locale;
    return href.startsWith('/') && !href.startsWith(`/${localeToUse}`) 
      ? `/${localeToUse}${href}` 
      : href;
  };

  const switchLocale = (newLocale: 'en' | 'fr' | 'nl') => {
    switchLanguage(newLocale);
  };

  const getCurrentPath = () => {
    // Remove locale from pathname to get clean path
    return pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';
  };

  return {
    push,
    replace,
    createLocalizedPath,
    switchLocale,
    getCurrentPath,
    locale,
    router,
    pathname
  };
}