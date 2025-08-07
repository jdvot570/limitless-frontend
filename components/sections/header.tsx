"use client";

import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { AuthButton } from "@/components/auth/AuthButton";
import { useTranslation } from "@/hooks/useTranslation";
import { useLocaleRouter } from "@/hooks/useLocaleRouter";
import Image from "next/image";

export function Header() {
  const { t } = useTranslation();
  const { createLocalizedPath } = useLocaleRouter();
  
  return (
    <header className="bg-background border-b border-border/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <Image 
            src="https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg" 
            alt="Limitless" 
            width={120}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <LanguageSwitcher />
          <AuthButton />
          <Button 
            size="sm"
            className="bg-foreground text-background hover:bg-foreground/90 font-[600] px-6 py-2.5 h-auto rounded-full shadow-sm hover:shadow-md transition-all duration-300"
            asChild
          >
            <a href={createLocalizedPath('/form')}>
              {t('header.getStarted')}
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
