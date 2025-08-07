"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks/useTranslation";

const getTestCategories = (t: (key: string) => string) => [
  t("testing.categories.nutrition"),
  t("testing.categories.boneHealth"),
  t("testing.categories.immune"),
  t("testing.categories.inflammation"),
  t("testing.categories.metabolic"),
  t("testing.categories.sexualHormones"),
  t("testing.categories.heart"),
  t("testing.categories.ironMetabolism"),
  t("testing.categories.kidney"),
  t("testing.categories.thyroid"),
  t("testing.categories.heavyMetals"),
  t("testing.categories.electrolytes"),
];

export function Testing() {
  const { t, locale } = useTranslation();
  const testCategories = getTestCategories(t);

  // Debug logging
  console.log("Testing debug:", {
    titleTranslation: t("testing.title"),
    nutritionTranslation: t("testing.categories.nutrition"),
    directAccess: "testing.title",
    // directFromImport: translations.en?.['testing.title'] || 'NOT FOUND',
    // hasTranslations: !!translations.en
  });

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] text-foreground leading-tight">
              {t("testing.title")}
            </h2>

            <div className="space-y-4 max-w-lg">
              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed font-[400]">
                {t("testing.description1")}
              </p>

              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed font-[400]">
                {t("testing.description2")}
              </p>
            </div>

            <div className="pt-2">
              <Button
                size="lg"
                className="bg-foreground hover:bg-foreground/90 text-background px-8 py-3 h-auto rounded-lg text-sm font-[600] shadow-sm hover:shadow-md transition-all duration-300"
                asChild
              >
                <a href={`/${locale}/form`}>{t("testing.cta")}</a>
              </Button>
            </div>
          </div>

          {/* Right Column - Health Category Tags with Person Image */}
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
            {/* Background Person Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url("https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0f28dca5f05ef7095e_ChatGPT%20Image%20Jul%205%2C%202025%2C%2008_16_17%20AM.png")`,
              }}
            />

            {/* Overlay for better contrast */}
            <div className="absolute inset-0 bg-background/20 backdrop-blur-sm"></div>

            {/* Category Tags Grid - Overlaid with Animations */}
            <div className="absolute inset-0 p-6 flex items-center justify-center">
              <div className="flex flex-wrap gap-3 max-w-md w-full justify-center items-center">
                {testCategories.map((category, index) => {
                  // Colors using Limitless exact palette
                  const getVariantClass = (index: number) => {
                    const variants = [
                      "bg-dark-charcoal text-white shadow-lg", // Dark charcoal
                      "bg-white text-dark-charcoal shadow-md border border-cool-gray/20", // White with border
                      "bg-cool-gray text-dark-charcoal shadow-md", // Cool gray/blue
                      "bg-orange shadow-md", // Orange beige
                      "bg-accent text-dark-charcoal shadow-md", // Light blue accent
                      "bg-dark-charcoal/80 text-white shadow-lg", // Semi-transparent dark
                      "bg-white/90 text-dark-charcoal shadow-md border border-cool-gray/30", // Semi-transparent white
                      "bg-cool-gray/80 text-dark-charcoal shadow-md", // Semi-transparent cool gray
                      "bg-orange shadow-md", // Orange beige variant
                      "bg-accent/80 text-dark-charcoal shadow-md", // Semi-transparent accent
                      "bg-warm-beige text-dark-charcoal shadow-sm", // Warm beige
                      "bg-secondary text-foreground shadow-sm", // Secondary beige
                    ];
                    return variants[index % variants.length];
                  };

                  return (
                    <Badge
                      key={category}
                      variant="secondary"
                      className={`
                        ${getVariantClass(index)}
                        px-4 py-2.5 text-xs font-[500] text-center 
                        backdrop-blur-lg rounded-full border-0
                        shadow-md cursor-default whitespace-nowrap
                        transition-all duration-300 ease-out
                        animate-in fade-in-0 slide-in-from-bottom-2
                        hover:shadow-lg hover:scale-105
                        flex-shrink-0
                      `}
                      style={{
                        animationDelay: `${index * 80}ms`,
                        animationDuration: "500ms",
                      }}
                    >
                      {category}
                    </Badge>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
