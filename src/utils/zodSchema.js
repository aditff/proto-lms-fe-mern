import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(3, { message: "Nama minimal 3 karakter" }),
  email: z.string().email({ message: "Format email tidak valid" }),
  password: z.string().min(5, { message: "Password minimal 5 karakter" }),
});

export const signInSchema = signUpSchema.omit({ name: true });
