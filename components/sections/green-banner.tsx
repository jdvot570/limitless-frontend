"use client";

import { Button } from "@/components/ui/button";

export function GreenBanner() {
  return (
    <section className="py-4 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-accent/40 rounded-full px-8 py-4 border-2 border-secondary shadow-sm">
          <p className="text-foreground text-base font-[400] text-center sm:text-left">
            Built for those who want more. Reviewed by licensed doctors.
          </p>
          
          <Button 
            variant="secondary"
            size="sm"
            className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 py-2 text-sm font-[600] shadow-sm hover:shadow-md transition-all duration-300"
          >
            Discover soon
          </Button>
        </div>
      </div>
    </section>
  );
}