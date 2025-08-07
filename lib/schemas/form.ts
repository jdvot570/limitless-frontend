import { z } from "zod";

export const formSchema = z.object({
  language: z.enum(["en", "fr", "nl"]),
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email"),
  birthDate: z.date(),
  ratingInterest: z
    .number()
    .min(1, "Rating must be between 1 and 10")
    .max(10, "Rating must be between 1 and 10"),
});

export type ValidationFormSchema = z.infer<typeof formSchema>;
