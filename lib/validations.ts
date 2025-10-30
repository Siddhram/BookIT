import { z } from 'zod';

export const ExperienceListItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  shortDesc: z.string(),
  price: z.number(),
  rating: z.number(),
  images: z.array(z.object({
    url: z.string(),
    alt: z.string().nullable(),
  })),
  nextAvailableDate: z.string().nullable(),
});

export const ExperienceDetailSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  shortDesc: z.string(),
  price: z.number(),
  rating: z.number(),
  terms: z.string().nullable(),
  images: z.array(z.object({
    id: z.string(),
    url: z.string(),
    alt: z.string().nullable(),
    order: z.number(),
  })),
  slots: z.array(z.object({
    date: z.string(),
    times: z.array(z.object({
      time: z.string(),
      slotId: z.string(),
      seatsAvailable: z.number(),
    })),
  })),
});

export const CreateBookingSchema = z.object({
  experienceId: z.string().min(1, 'Experience ID is required'),
  slotId: z.string().min(1, 'Slot ID is required'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid time format'),
  user: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().optional(),
  }),
  promoCode: z.string().optional(),
});

export const BookingResponseSchema = z.object({
  success: z.boolean(),
  bookingId: z.string().optional(),
  bookingNumber: z.string().optional(),
  details: z.object({
    experience: z.string(),
    date: z.string(),
    time: z.string(),
    user: z.object({
      name: z.string(),
      email: z.string(),
      phone: z.string().optional(),
    }),
    finalPrice: z.number(),
    discount: z.number(),
  }).optional(),
  error: z.string().optional(),
});

export const ValidatePromoSchema = z.object({
  code: z.string().min(1, 'Promo code is required'),
  experienceId: z.string().optional(),
  price: z.number().optional(),
});

export const PromoResponseSchema = z.object({
  valid: z.boolean(),
  type: z.enum(['PERCENT', 'FLAT']).optional(),
  value: z.number().optional(),
  message: z.string(),
  discount: z.number().optional(),
});

export type ExperienceListItem = z.infer<typeof ExperienceListItemSchema>;
export type ExperienceDetail = z.infer<typeof ExperienceDetailSchema>;
export type CreateBookingInput = z.infer<typeof CreateBookingSchema>;
export type BookingResponse = z.infer<typeof BookingResponseSchema>;
export type ValidatePromoInput = z.infer<typeof ValidatePromoSchema>;
export type PromoResponse = z.infer<typeof PromoResponseSchema>;
