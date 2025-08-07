"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export function DiscoverBanner() {
  const { t, locale } = useTranslation();
  
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-background/90 backdrop-blur-sm rounded-3xl px-8 py-6 shadow-sm border border-border/10">
            <div className="text-center lg:text-left">
              <p className="text-foreground text-base lg:text-lg font-[500] leading-relaxed">
                {t('discover.text')}<br />
                <span className="text-muted-foreground font-[400]">{t('discover.subtext')}</span>
              </p>
            </div>

            <Button
              variant="secondary"
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 py-3 text-sm font-[600] shadow-md hover:shadow-lg transition-all duration-300 h-auto whitespace-nowrap"
              asChild
            >
              <a href={`/${locale}/form`}>
                {t('discover.cta')}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}