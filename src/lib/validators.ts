import { z } from "zod";
import { EVENT_TYPES } from "@/types/event";

const httpImageUrlSchema = (label: string) =>
  z
    .string()
    .trim()
    .url(`Please enter a valid ${label} (https://...).`)
    .refine((value) => /^https?:\/\//i.test(value), {
      message: `${label} must start with http:// or https://.`,
    });

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must not exceed 60 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  photoURL: httpImageUrlSchema("profile image URL"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter."),
});

export const eventFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(120, "Title must not exceed 120 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(2500, "Description must not exceed 2500 characters."),
  eventType: z.enum(EVENT_TYPES, {
    errorMap: () => ({ message: "Please select a valid event type." }),
  }),
  thumbnailUrl: httpImageUrlSchema("thumbnail image URL"),
  location: z
    .string()
    .trim()
    .min(3, "Location must be at least 3 characters.")
    .max(140, "Location must not exceed 140 characters."),
  eventDate: z
    .string()
    .min(1, "Event date is required.")
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: "Please choose a valid date.",
    })
    .refine(
      (value) => {
        const chosen = new Date(`${value}T23:59:59`);
        return chosen.getTime() > Date.now();
      },
      {
        message: "Event date must be in the future. Past dates cannot be selected.",
      }
    ),
});

export const profileUpdateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters.")
    .max(60, "Display name must not exceed 60 characters."),
  photoURL: httpImageUrlSchema("profile image URL"),
});
