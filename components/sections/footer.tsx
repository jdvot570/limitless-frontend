"use client";

import { useTranslation } from "@/hooks/useTranslation";
import Image from "next/image";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-warm-beige">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-3 md:mb-0">
            <Image 
              src="https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg" 
              alt="Limitless" 
              width={120}
              height={32}
              className="h-8 w-auto"
            />
          </div>
          <div className="flex space-x-4 text-xs text-muted-foreground">
            <a
              href="https://www.limitless.today/privacy-policy"
              className="hover:text-foreground transition-colors font-[400]"
              target="_blank"
              rel="noopener noreferrer"
            >
{t('footer.privacy')}
            </a>
            <a
              href="https://www.limitless.today/terms-conditions"
              className="hover:text-foreground transition-colors font-[400]"
              target="_blank"
              rel="noopener noreferrer"
            >
{t('footer.terms')}
            </a>
            <span className="font-[400]">
              {t('footer.copyright')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}