"use client";

import { useTranslation } from "@/hooks/useTranslation";

export function HowItWorks() {
  const { t } = useTranslation();
  
  const steps = [
  {
    number: "1.",
    title: t('howItWorks.step1.title'),
    description: t('howItWorks.step1.description')
  },
  {
    number: "2.",
    title: t('howItWorks.step2.title'),
    description: t('howItWorks.step2.description')
  },
  {
    number: "3.",
    title: t('howItWorks.step3.title'),
    description: t('howItWorks.step3.description')
  },
  {
    number: "4.",
    title: t('howItWorks.step4.title'),
    description: t('howItWorks.step4.description')
  }
];
  return (
    <section id="how-it-works" className="py-24 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left Column - Title */}
          <div className="lg:sticky lg:top-32">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] text-foreground leading-tight">
              {t('howItWorks.title')}
            </h2>
          </div>

          {/* Right Column - Steps */}
          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border-0"
              >
                <h3 className="text-base font-[600] mb-3 text-foreground">
                  {step.number} {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm font-[400]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}