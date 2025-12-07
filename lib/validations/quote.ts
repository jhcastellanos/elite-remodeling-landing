import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Número de teléfono inválido"),
  address: z.string().min(5, "La dirección debe tener al menos 5 caracteres"),
  city: z.string().min(2, "La ciudad es requerida"),
  serviceType: z.string().min(1, "Selecciona un tipo de servicio"),
  projectDescription: z.string().min(10, "Por favor describe tu proyecto (mínimo 10 caracteres)"),
  budget: z.string().optional(),
  preferredContactMethod: z.enum(["email", "phone", "both"]).default("email"),
});

export type QuoteFormData = z.infer<typeof quoteFormSchema>;
