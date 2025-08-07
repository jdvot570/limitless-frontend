"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { useLocaleRouter } from "@/hooks/useLocaleRouter";

export function Hero() {
  const { t } = useTranslation();
  const { createLocalizedPath } = useLocaleRouter();

  return (
    <section className="bg-background min-h-screen flex items-center py-12 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center min-h-[85vh]">
          {/* Text Content */}
          <motion.div
            className="space-y-10 lg:pr-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-[700] text-foreground leading-[1.1] tracking-tight">
                {t("hero.title")}
                <br />
                <span className="text-muted-foreground font-[400]">
                  {t("hero.titleGray")}
                </span>
              </h1>

              <p className="text-base lg:text-lg text-muted-foreground font-[400] max-w-md leading-relaxed">
                {t("hero.subtitle")
                  .split("\n")
                  .map((line, index) => (
                    <React.Fragment key={index}>
                      {line}
                      {index === 0 && <br />}
                    </React.Fragment>
                  ))}
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed max-w-lg font-[400]">
                {t("hero.description")}
              </p>

              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed max-w-lg font-[400]">
                {t("hero.descriptionLong")}
              </p>
            </div>

            <motion.div
              className="pt-6"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                size="lg"
                className="bg-foreground hover:bg-foreground/90 text-background px-8 py-3 h-auto rounded-lg text-sm font-[600] shadow-sm hover:shadow-md transition-all duration-300"
                asChild
              >
                <a
                  href={createLocalizedPath('/form')}
                >
                  {t("hero.cta")}
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            className="relative h-[65vh] lg:h-[75vh] rounded-3xl overflow-hidden shadow-2xl group"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Background image from Limitless.today */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url("https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b0f9139d316b8b2f4b5_planet-volumes-M-g7Vct6Uu0-unsplash.avif")`,
              }}
            >
              {/* Enhanced gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/8 via-transparent to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/5"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
