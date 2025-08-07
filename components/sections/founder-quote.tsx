"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTranslation } from "@/hooks/useTranslation";

export function FounderQuote() {
  const { t } = useTranslation();
  
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Column - Microscopic Image */}
          <div className="relative">
            <div 
              className="aspect-square rounded-3xl bg-cover bg-center bg-no-repeat shadow-2xl"
              style={{ 
                backgroundImage: `url("https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0ffe217aa1e96f4d5c_planet-volumes-g01yoN2QsB0-unsplash.jpg")`
              }}
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/10 to-transparent"></div>
          </div>

          {/* Right Column - Quote and Founder */}
          <div className="space-y-10 lg:pl-8">
            {/* Founder Image */}
            <div className="flex justify-start">
              <Avatar className="w-28 h-28 shadow-xl ring-4 ring-background">
                <AvatarImage 
                  src="https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/687a1a343d34c0f28157d3e5_limitless-cardon_founder.png"
                  alt="Alex Cardon, Founder of Limitless"
                />
                <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                  AC
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Quote */}
            <blockquote className="text-xl lg:text-2xl text-foreground leading-relaxed font-light">
              {t('founder.quote')}
            </blockquote>
            
            <p className="text-base lg:text-lg font-semibold text-muted-foreground">
              {t('founder.name')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}