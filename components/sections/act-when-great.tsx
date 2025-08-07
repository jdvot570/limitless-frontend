"use client";

export function ActWhenGreat() {
  return (
    <section className="bg-secondary py-16 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          <div className="text-left">
            <h2 className="text-2xl lg:text-3xl font-[600] text-foreground leading-tight">
              Act when you feel great.
            </h2>
          </div>
          <div className="text-left md:text-right">
            <p className="text-lg lg:text-xl text-muted-foreground font-[400] leading-relaxed">
              That&apos;s when your health decisions matter most.
            </p>
          </div>
        </div>
      </div>
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02] bg-gradient-to-r from-primary/20 to-transparent"></div>
    </section>
  );
}