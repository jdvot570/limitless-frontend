import { notFound } from "next/navigation";
import { ReactNode } from "react";
import { TranslationProvider } from "@/contexts/TranslationContext";
import { SessionProvider } from "@/components/providers/SessionProvider";

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'fr' }, { locale: 'nl' }];
}

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

// Helper pour vérifier la locale
function isSupportedLocale(locale: string): locale is "en" | "fr" | "nl" {
  return ["en", "fr", "nl"].includes(locale);
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate that the incoming `locale` parameter is valid
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return (
    <SessionProvider>
      <TranslationProvider initialLocale={locale}>
        {children}
      </TranslationProvider>
    </SessionProvider>
  );
}
