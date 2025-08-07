"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export function FutureIsPreventive() {
  const { t, locale } = useTranslation();
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - DNA Image */}
          <div className="relative h-[60vh] lg:h-[70vh] rounded-3xl overflow-hidden shadow-xl group">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url("https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0f93b7764315f5ed76_planet-volumes-Bi81VFGcd7c-unsplash.avif")`
              }}
            >
              {/* Enhanced DNA aesthetic overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/5 to-transparent"></div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] mb-6 text-foreground leading-tight">
                {t('future.title')}
              </h2>
              
              <p className="text-base lg:text-lg text-muted-foreground mb-6 font-[400] leading-relaxed">
                {t('future.description')}
              </p>
              
              <p className="text-base lg:text-lg font-[500] text-foreground mb-4">
                {t('future.subtitle')}
              </p>
              
              <ul className="space-y-5 mb-8">
                <li className="flex items-start space-x-4">
                  <div className="w-2.5 h-2.5 rounded-full mt-3 flex-shrink-0 bg-orange"></div>
                  <span className="text-base lg:text-lg text-muted-foreground font-[400] leading-relaxed">{t('future.point1')}</span>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="w-2.5 h-2.5 rounded-full mt-3 flex-shrink-0 bg-orange"></div>
                  <span className="text-base lg:text-lg text-muted-foreground font-[400] leading-relaxed">{t('future.point2')}</span>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="w-2.5 h-2.5 rounded-full mt-3 flex-shrink-0 bg-orange"></div>
                  <span className="text-base lg:text-lg text-muted-foreground font-[400] leading-relaxed">{t('future.point3')}</span>
                </li>
              </ul>
              
              <p className="text-base lg:text-lg text-muted-foreground mb-6 font-[400] leading-relaxed italic">
                {t('future.conclusion')}
              </p>
            </div>

            <div>
              <Button 
                size="lg" 
                className="bg-foreground hover:bg-foreground/90 text-background px-8 py-3 h-auto rounded-lg text-sm font-[600] shadow-sm hover:shadow-md transition-all duration-300"
                asChild
              >
                <a href={`/${locale}/form`}>
                  {t('future.cta')}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}