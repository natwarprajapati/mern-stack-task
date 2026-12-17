import { z } from "zod";

const userFields = {
  name: z.string().trim().min(2, "must be at least 2 characters").max(80),
  city: z.string().trim().min(2, "must be at least 2 characters").max(80),
  email: z.string().trim().toLowerCase().email("must be a valid email"),
  mobile: z.string().trim().regex(/^[0-9]{10}$/, "must be a 10 digit number"),
  amount: z.coerce.number().finite().min(0, "cannot be negative"),
};

export const createUserSchema = z
  .object({
    ...userFields,
    amount: userFields.amount.default(0),
    password: z.string().min(6, "must be at least 6 characters").max(72),
  })
  .strict();

export const updateUserSchema = z
  .object({
    ...userFields,
    password: z.string().min(6, "must be at least 6 characters").max(72),
  })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "nothing to update",
  });

export const addAmountSchema = z
  .object({
    amount: z.coerce
      .number()
      .finite()
      .refine((value) => value !== 0, { message: "must not be 0" }),
  })
  .strict();
