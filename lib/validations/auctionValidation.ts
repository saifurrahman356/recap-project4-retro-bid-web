import { z } from "zod";

export const auctionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(120, "Title cannot exceed 120 characters"),

  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(2000, "Description cannot exceed 2000 characters"),

  startingPrice: z
    .string()
    .min(1, "Starting price is required")
    .refine((value) => {
      const price = Number(value);
      return Number.isFinite(price) && price > 0;
    }, "Enter a valid positive price"),

  endsAt: z
    .string()
    .optional()
    .refine(
      (value) =>
        !value ||
        (!Number.isNaN(new Date(value).getTime()) &&
          new Date(value).getTime() > Date.now()),
      "End date must be in the future",
    ),
});

export type AuctionFormValues = z.infer<typeof auctionSchema>;
