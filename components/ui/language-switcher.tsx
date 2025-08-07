'use client';

import { useTranslation } from '@/hooks/useTranslation';
import { Button } from './button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { ChevronDown } from 'lucide-react';

const locales = ['en', 'fr', 'nl'] as const;

const localeNames: Record<string, string> = {
  en: 'English',
  fr: 'Français', 
  nl: 'Nederlands',
};

export function LanguageSwitcher() {
  const { locale, switchLanguage } = useTranslation();

  const handleLanguageChange = (newLocale: 'en' | 'fr' | 'nl') => {
    switchLanguage(newLocale);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className="text-muted-foreground hover:text-foreground font-[400] px-3 py-1 h-auto gap-1"
        >
          {locale.toUpperCase()}
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {locales.map((loc) => (
          <DropdownMenuItem
            key={loc}
            onClick={() => handleLanguageChange(loc)}
            className={`cursor-pointer ${locale === loc ? 'bg-accent' : ''}`}
          >
            <span className="text-sm font-[400]">
              {localeNames[loc]}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}