"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const plans = [
  {
    name: "Limitless ONE",
    price: "290€",
    subtitle: "I want to take the first step.",
    features: [
      "1 complete blood test (60+ biomarkers)",
      "In-depth analysis: hormonal, inflammatory, nutritional & more",
      "Personal dashboard + clinical note from our licensed doctors",
      "Personalized health plan: nutrition, supplements, sleep, lifestyle",
      "Member competitive pricing on supplements & advanced tests",
      "Integrations with wearables, gyms & wellness centers",
    ],
    popular: false
  },
  {
    name: "Limitless EVOLVE",
    price: "490€",
    subtitle: "I want to know myself deeper.",
    features: [
      "Everything on Limitless ONE, plus",
      "2 ultra-complete blood tests (100+ biomarkers based on your health profile)",
      "Specific packs (Athlete, Woman >50, Young adult, etc.)",
    ],
    popular: true
  },
  {
    name: "Limitless ULTIMATE",
    price: "990€",
    subtitle: "I want to own it all.",
    features: [
      "Everything on Limitless EVOLVE, plus",
      "1 Gut Microbiome test",
      "1 Urine test (20+ biomarkers)",
    ],
    popular: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 text-foreground leading-tight">
            Invest in what matters: your healthspan
          </h2>
          <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
            Cancel membership anytime. But trust us, you won&apos;t want to
            stop.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.name}
              className={`group border-2 rounded-3xl ${
                plan.popular 
                  ? 'border-primary shadow-2xl scale-105' 
                  : 'border-border hover:border-primary/50 hover:shadow-xl'
              } transition-all duration-500 hover:scale-105 relative bg-card`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-orange px-6 py-2 text-sm font-semibold rounded-full shadow-lg">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center p-8 lg:p-10">
                <CardTitle className="text-2xl lg:text-3xl font-bold text-card-foreground mb-4">
                  {plan.name}
                </CardTitle>
                <div className="text-4xl lg:text-5xl font-bold text-card-foreground mb-2">
                  {plan.price}
                  <span className="text-lg font-normal text-muted-foreground ml-2">
                    / year
                  </span>
                </div>
                <p className="text-base lg:text-lg text-muted-foreground font-medium">
                  {plan.subtitle}
                </p>
              </CardHeader>
              
              <CardContent className="p-8 lg:p-10 pt-0">
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-20">
          <Button 
            size="lg" 
            className="bg-orange hover:opacity-80 px-10 py-4 h-auto rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Get on the early access list
          </Button>
          <p className="text-sm lg:text-base text-muted-foreground mt-6 font-medium">
            Built for those who want more. Reviewed by licensed doctors.
          </p>
        </div>
      </div>
    </section>
  );
}