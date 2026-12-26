import { z } from "zod";

const requiredText = (label: string) => z.string().trim().min(1, `${label} is required.`);

export const quoteSchema = z.object({
  fullName: requiredText("Full name"),
  companyName: requiredText("Company name"),
  email: z.string().trim().email("Enter a valid business email."),
  phone: z.string().trim().min(7, "Enter a valid phone number."),
  location: requiredText("Company location"),
  category: requiredText("Product category"),
  productName: requiredText("Product name"),
  configuration: z.string().trim().min(2, "Please describe the required configuration."),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1."),
  budget: z.string().trim().optional(),
  deliveryDate: z.string().optional(),
  gstin: z.string().trim().optional(),
  requirements: z.string().trim().optional(),
  deliveryLocation: requiredText("Delivery location")
});

export type QuoteValues = z.infer<typeof quoteSchema>;

export const contactSchema = z.object({
  name: requiredText("Name"),
  email: z.string().trim().email("Enter a valid email."),
  company: z.string().trim().optional(),
  subject: requiredText("Subject"),
  message: z.string().trim().min(10, "Please enter at least 10 characters.")
});
export type ContactValues = z.infer<typeof contactSchema>;
