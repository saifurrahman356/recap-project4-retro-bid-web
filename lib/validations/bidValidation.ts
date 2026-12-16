import { z } from "zod";

export const bidSchema = z.object({
  amount: z
    .string()
    .min(1, "Please enter your bid.")
    .refine(
      (value) => /^\d+(\.\d{1,2})?$/.test(value),
      "Enter a valid amount with up to 2 decimal places.",
    )
    .refine(
      (value) => Number(value) > 0,
      "Bid amount must be greater than zero.",
    ),
});

export type BidFormValues = z.infer<typeof bidSchema>;
