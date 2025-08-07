"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import enMessages from '@/messages/en.json';
import frMessages from '@/messages/fr.json';
import nlMessages from '@/messages/nl.json';

type Locale = 'en' | 'fr' | 'nl';

interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Static import of translation files
const translations = {
  en: enMessages,
  fr: frMessages,
  nl: nlMessages,
};

export function TranslationProvider({ 
  children, 
  initialLocale = 'en' 
}: { 
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const t = (key: string): string => {
    // During SSR, always use initialLocale to avoid hydration mismatch
    const currentLocale = mounted ? locale : initialLocale;
    
    // Get messages for current locale
    const messages = translations[currentLocale];
    
    // Direct lookup since JSON has flat structure with dot notation
    const value = messages[key as keyof typeof messages];
    return typeof value === 'string' ? value : key;
  };

  const contextValue: TranslationContextType = {
    locale,
    setLocale,
    t,
  };

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}