"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export function DesignedForBusyLives() {
  const { t, locale } = useTranslation();
  
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Top section - Designed for busy lives */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-12">
          {/* Left - Title */}
          <div>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] mb-6 text-foreground leading-tight">
              {t('busyLives.title')}
            </h2>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <p className="text-sm lg:text-base text-muted-foreground leading-relaxed font-[400]">
              {t('busyLives.description')}
            </p>

            <Button
              size="lg"
              className="bg-orange hover:opacity-80 px-8 py-3 h-auto rounded-full text-sm font-[600] shadow-sm hover:shadow-md transition-all duration-300 text-dark-charcoal"
              asChild
            >
              <a href={`/${locale}/form`} className="text-dark-charcoal">
                {t('busyLives.cta')}
              </a>
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
