"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks/useTranslation";

export function MoreThanCheckup() {
  const { t } = useTranslation();
  
  const comparisonData = [
    { 
      id: 'biomarkers',
      category: t('checkup.biomarkers'), 
      limitless: t('checkup.biomarkers.limitless'), 
      basic: t('checkup.biomarkers.basic') 
    },
    {
      id: 'whatItShows',
      category: t('checkup.whatItShows'),
      limitless: t('checkup.whatItShows.limitless'),
      basic: t('checkup.whatItShows.basic'),
    },
    {
      id: 'purpose',
      category: t('checkup.purpose'),
      limitless: t('checkup.purpose.limitless'),
      basic: t('checkup.purpose.basic'),
    },
    {
      id: 'tracking',
      category: t('checkup.tracking'),
      limitless: t('checkup.tracking.limitless'),
      basic: t('checkup.tracking.basic'),
    },
    {
      id: 'results',
      category: t('checkup.results'),
      limitless: t('checkup.results.limitless'),
      basic: t('checkup.results.basic'),
    },
    {
      id: 'personalization',
      category: t('checkup.personalization'),
      limitless: t('checkup.personalization.limitless'),
      basic: t('checkup.personalization.basic'),
    },
    {
      id: 'medicalReview',
      category: t('checkup.medicalReview'),
      limitless: t('checkup.medicalReview.limitless'),
      basic: t('checkup.medicalReview.basic'),
    },
    {
      id: 'followUp',
      category: t('checkup.followUp'),
      limitless: t('checkup.followUp.limitless'),
      basic: t('checkup.followUp.basic'),
    },
  ];

  return (
    <section className="py-24 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="text-left mb-16">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-[700] mb-6 text-foreground leading-tight">
            {t('checkup.title').split('\n').map((line, index) => (
              <span key={index}>
                {line}
                {index === 0 && <br />}
              </span>
            ))}
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-background rounded-2xl shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="h-12 px-6 font-[400] text-foreground text-left w-1/3 bg-background"></TableHead>
                  <TableHead className="h-12 px-6 text-center bg-accent w-1/3">
                    <Badge
                      variant="secondary"
                      className="bg-background text-foreground px-3 py-1 rounded-full text-xs font-[500] shadow-sm"
                    >
                      {t('checkup.limitless')}
                    </Badge>
                  </TableHead>
                  <TableHead className="h-12 px-6 text-center font-[400] text-foreground text-xs w-1/3 bg-muted">
                    {t('checkup.basic')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((item, index) => (
                  <TableRow
                    key={item.id}
                    className="border-border/10 hover:bg-secondary/10 transition-colors duration-150"
                  >
                    <TableCell className="h-12 px-6 font-[400] text-foreground text-left bg-background text-sm">
                      {item.category}
                    </TableCell>
                    <TableCell className="h-12 px-6 text-center bg-accent text-accent-foreground font-[500] text-sm">
                      {item.limitless}
                    </TableCell>
                    <TableCell className="h-12 px-6 text-center text-muted-foreground font-[400] bg-muted text-sm">
                      {item.basic}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}
