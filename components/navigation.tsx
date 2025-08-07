"use client";

import * as React from "react";
import Link from "next/link";
import {
  Heart,
  ChevronDown,
  Activity,
  Brain,
  Target,
  Microscope,
} from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const features = [
  {
    title: "Smart Dashboarding",
    href: "/#features",
    description:
      "100+ biomarkers analyzed in one dashboard. See your biological age, strengths, and hidden imbalances.",
    icon: Activity,
  },
  {
    title: "Understand Your Body",
    href: "/#features",
    description:
      "Get clear, personalized results with a doctor written clinical note enhanced by AI.",
    icon: Brain,
  },
  {
    title: "Personal Health Plan",
    href: "/#features",
    description:
      "Receive tailored advice on nutrition, sleep, supplements, and habits based on your biomarkers.",
    icon: Target,
  },
  {
    title: "Advanced Testing",
    href: "/#testing",
    description:
      "Deeper testing with real insights covering 100+ biomarkers and 1000+ health conditions.",
    icon: Microscope,
  },
];

const plans = [
  {
    title: "Limitless ONE",
    href: "/#pricing",
    description:
      "290€/year - Complete blood test with 60+ biomarkers and personalized health plan.",
  },
  {
    title: "Limitless EVOLVE",
    href: "/#pricing",
    description:
      "490€/year - Ultra-complete testing with 100+ biomarkers and specific health packs.",
  },
  {
    title: "Limitless ULTIMATE",
    href: "/#pricing",
    description:
      "990€/year - Everything plus microbiome and urine testing for complete health insights.",
  },
];

function ListItem({
  title,
  children,
  href,
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & {
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        >
          <div className="flex items-center gap-2 text-sm font-medium leading-none">
            {Icon && <Icon className="h-4 w-4" />}
            {title}
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

export function Navigation() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Features</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {features.map((feature) => (
                <ListItem
                  key={feature.title}
                  title={feature.title}
                  href={feature.href}
                  icon={feature.icon}
                >
                  {feature.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>How it Works</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4">
              <ListItem href="/#how-it-works" title="1. Schedule Blood Test">
                Plan your test at certified partner labs or from home. No doctor
                appointment needed.
              </ListItem>
              <ListItem href="/#how-it-works" title="2. Complete Health Profile">
                Tell us about your habits, lifestyle, medical history and
                personal goals.
              </ListItem>
              <ListItem href="/#how-it-works" title="3. Get Results & Plan">
                Receive full analysis with actionable recommendations from
                licensed doctors.
              </ListItem>
              <ListItem href="/#how-it-works" title="4. Track & Improve">
                Follow your plan and re-test every 6 months to measure progress.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Pricing</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4">
              {plans.map((plan) => (
                <ListItem key={plan.title} title={plan.title} href={plan.href}>
                  {plan.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/#testing">Testing</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>About</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-3 p-4">
              <ListItem href="/#story" title="Our Story">
                Learn about Alex Cardon&apos;s journey and the mission behind
                Limitless.
              </ListItem>
              <ListItem href="/#team" title="Medical Team">
                Meet our licensed doctors and healthcare professionals.
              </ListItem>
              <ListItem href="/#science" title="The Science">
                Understand the science behind biomarker testing and preventive
                health.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
