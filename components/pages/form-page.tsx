"use client";

import { formSchema } from "@/lib/schemas/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { Button } from "../ui/button";
import { Rating } from "../ui/rating";
import { Progress } from "../ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import Image from "next/image";

export function FormPageComponent() {
  const { t } = useTranslation();
  const [showLanding, setShowLanding] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [isValidating, setIsValidating] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      birthDate: undefined,
      ratingInterest: undefined,
      language: "en",
    },
  });

  const steps = [
    {
      id: "language",
      title: t('form.language'),
      type: "select",
      options: [
        { value: "en", label: "English" },
        { value: "fr", label: "Français" }, 
        { value: "nl", label: "Nederlands" },
      ],
    },
    {
      id: "firstName",
      title: t('form.firstName'),
      type: "text",
      placeholder: t('form.placeholder.firstName'),
    },
    {
      id: "lastName", 
      title: t('form.lastName'),
      type: "text",
      placeholder: t('form.placeholder.lastName'),
    },
    {
      id: "email",
      title: t('form.email'),
      type: "email", 
      placeholder: t('form.placeholder.email'),
    },
    {
      id: "birthDate",
      title: t('form.birthDate'),
      type: "date",
      placeholder: "",
    },
    {
      id: "ratingInterest",
      title: t('form.interest'),
      type: "number",
      placeholder: "",
    },
  ];

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  const nextStep = async () => {
    setIsValidating(true);
    const currentFieldId = steps[currentStep].id as keyof z.infer<typeof formSchema>;
    
    // Valider le champ actuel
    const isValid = await form.trigger(currentFieldId);
    
    setIsValidating(false);
    
    if (!isValid) {
      return; // Empêche le passage à l'étape suivante si la validation échoue
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      form.handleSubmit(onSubmit)();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentField = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  // Landing page
  if (showLanding) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center px-4 py-8 relative"
        style={{
          backgroundImage: 'url("https://images.typeform.com/images/hubBT4seJ8kq/background/large")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#F8F5F2]/90"></div>
        
        {/* Logo */}
        <div className="absolute top-8 left-8 z-20">
          <Image 
            src="https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg" 
            alt="Limitless" 
            width={120}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </div>
        
        <div className="w-full max-w-2xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-medium text-black mb-6 leading-relaxed">
                {t('form.welcome')}
              </h1>
              <div className="text-gray-600 text-lg">
                <p>{t('form.description')}</p>
              </div>
            </div>

            <Button
              onClick={() => setShowLanding(false)}
              className="bg-[#B8E3F0] text-black px-8 py-4 text-lg rounded-lg hover:bg-[#A5D8E8] transition-colors border-none shadow-none font-medium mb-6"
            >
              {t('form.start')}
              <span className="ml-2 text-sm opacity-70">press Enter ↵</span>
            </Button>

            <div className="flex items-center justify-center text-sm text-gray-500">
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              {t('form.takes')}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Form steps
  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4 py-8 relative"
      style={{
        backgroundImage: 'url("https://images.typeform.com/images/hubBT4seJ8kq/background/large")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#F8F5F2]/90"></div>
      
      {/* Logo */}
      <div className="absolute top-8 left-8 z-20">
        <Image 
          src="https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg" 
          alt="Limitless" 
          width={120}
          height={32}
          priority
          className="h-8 w-auto"
        />
      </div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-12">
          <Progress 
            value={progress} 
            className="w-full mb-8 h-1 bg-white/30 [&>[data-slot=progress-indicator]]:bg-[#B8E3F0]"
          />
          <p className="text-sm text-gray-600 text-center">
            {currentStep + 1} → {steps.length}
          </p>
        </div>

        <Form {...form}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-medium text-black mb-12 leading-relaxed">
                {currentStep + 1} → {currentField.title}
              </h2>

              <div className="mb-12">
                <FormField
                  name={currentField.id as keyof z.infer<typeof formSchema>}
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="text-center">
                      <FormControl>
                        {currentField.type === "select" ? (
                          <div className="space-y-3">
                            {currentField.options?.map((option, index) => (
                              <Button
                                key={option.value}
                                type="button"
                                onClick={() => field.onChange(option.value)}
                                variant="outline"
                                className={`w-full max-w-md mx-auto bg-white border-2 px-6 py-4 text-lg rounded-lg transition-colors justify-start ${
                                  field.value === option.value 
                                    ? 'border-[#B8E3F0] bg-[#B8E3F0]/10' 
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                <div className="flex items-center justify-start">
                                  <span className="w-6 h-6 rounded-full border-2 border-gray-300 mr-3 flex items-center justify-center text-sm font-medium">
                                    {String.fromCharCode(65 + index)}
                                  </span>
                                  {option.label}
                                </div>
                              </Button>
                            ))}
                          </div>
                        ) : currentField.type === "date" ? (
                          <Input
                            type="date"
                            {...field}
                            value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
                            onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : undefined)}
                            className="limitless-form-input w-full max-w-md mx-auto bg-white border-2 border-gray-200 rounded-lg px-6 py-4 text-lg text-left shadow-none transition-all duration-200"
                          />
                        ) : currentField.type === "number" ? (
                          <Rating
                            value={typeof field.value === 'number' ? field.value : undefined}
                            onValueChange={field.onChange}
                            min={1}
                            max={10}
                            className="max-w-2xl"
                          />
                        ) : (
                          <Input
                            type={currentField.type}
                            value={typeof field.value === 'string' ? field.value : ''}
                            onChange={field.onChange}
                            placeholder={currentField.placeholder}
                            className="limitless-form-input w-full max-w-md mx-auto bg-white border-2 border-gray-200 rounded-lg px-6 py-4 text-lg text-left shadow-none transition-all duration-200"
                          />
                        )}
                      </FormControl>
                      <FormMessage className="text-red-500 mt-2" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-center gap-4">
                {currentStep > 0 && (
                  <Button
                    type="button"
                    onClick={prevStep}
                    variant="outline"
                    className="bg-transparent border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-gray-400 transition-colors"
                  >
                    {t('form.back')}
                  </Button>
                )}
                
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={isValidating}
                  className="bg-[#B8E3F0] text-black px-8 py-3 rounded-lg hover:bg-[#A5D8E8] transition-colors border-none shadow-none font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isValidating ? "..." : (currentStep === steps.length - 1 ? t('form.submit') : t('form.continue'))}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </Form>
      </div>
    </div>
  );
}
