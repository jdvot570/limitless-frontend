"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from "@/hooks/useTranslation";

export function FAQ() {
  const { t } = useTranslation();
  
  const faqData = [
  {
    question: t('faq.q1'),
    answer: t('faq.a1')
  },
  {
    question: t('faq.q2'),
    answer: t('faq.a2')
  },
  {
    question: t('faq.q3'),
    answer: t('faq.a3')
  },
  {
    question: t('faq.q4'),
    answer: t('faq.a4')
  },
  {
    question: t('faq.q5'),
    answer: t('faq.a5')
  },
  {
    question: t('faq.q6'),
    answer: t('faq.a6')
  },
  {
    question: t('faq.q7'),
    answer: t('faq.a7')
  },
  {
    question: t('faq.q8'),
    answer: t('faq.a8')
  }
];
  return (
    <section className="py-24 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] mb-16 text-foreground leading-tight">
            {t('faq.title')}
          </h2>

          <Accordion type="multiple" className="space-y-3">
            {faqData.map((item, index) => (
              <AccordionItem 
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-2xl shadow-sm border-0 px-5 py-1"
              >
                <AccordionTrigger className="text-base font-[600] text-foreground hover:no-underline py-4">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4 text-sm font-[400]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}