"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

export function TopBanner() {
  const { t } = useTranslation();
  return (
    <section className="py-6 bg-slate-100/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 max-w-5xl mx-auto">
          <p className="text-slate-700 text-base font-[400] text-center sm:text-left flex-1">
            {t('topBanner.text')}
          </p>
          
          <Button 
            variant="default"
            size="sm"
            className="bg-slate-900 text-white hover:bg-slate-800 rounded-full px-6 py-2 text-sm font-[500] shadow-sm hover:shadow-md transition-all duration-300 whitespace-nowrap"
          >
            {t('topBanner.cta')}
          </Button>
        </div>
      </div>
    </section>
  );
}