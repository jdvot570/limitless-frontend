"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export function OnePlatform() {
  const { t, locale } = useTranslation();
  
  const cards = [
    {
      title: t('platform.card1.title'),
      description: t('platform.card1.description'),
      image: "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/688350dc8ae8d72927704889_Blood-tubes-branded.png"
    },
    {
      title: t('platform.card2.title'), 
      description: t('platform.card2.description'),
      image: "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0f733038ee1ecbd3ec_planet-volumes-8A7XcO6VpNc-unsplash.avif"
    },
    {
      title: t('platform.card3.title'),
      description: t('platform.card3.description'),
      image: "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0fdaf49068c27b2984_planet-volumes-dXqP6T-r9R0-unsplash.avif"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-left">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] mb-2 text-foreground leading-tight">
            {t('platform.title')}
          </h2>
          <h3 className="text-3xl lg:text-4xl xl:text-5xl font-[700] text-foreground leading-tight">
            {t('platform.subtitle')}
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, index) => (
            <Card key={card.title} className="group border-0 bg-secondary/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 relative h-96">
              {/* Image covering full card */}
              <div className="absolute inset-0">
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `url("${card.image}")` }}
                />
              </div>
              
              {/* Content overlay at bottom */}
              <div className="relative z-10 h-full flex flex-col justify-end">
                <CardHeader className="p-4 bg-gradient-to-t from-background/95 to-background/80 backdrop-blur-sm">
                  <CardTitle className="text-base font-[600] mb-2 text-foreground leading-tight">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground leading-relaxed font-[400]">
                    {card.description}
                  </CardDescription>
                </CardHeader>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action Button */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            className="bg-foreground hover:bg-foreground/90 text-background px-8 py-3 h-auto rounded-lg text-sm font-[600] shadow-sm hover:shadow-md transition-all duration-300"
            asChild
          >
            <a href={`/${locale}/form`}>
              {t('platform.cta')}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}