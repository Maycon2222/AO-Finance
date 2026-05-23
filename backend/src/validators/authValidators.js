import { z } from 'zod';

const emailSchema = z
  .string()
  .trim()
  .email('Informe um e-mail valido.')
  .max(254, 'E-mail muito longo.');

const passwordSchema = z
  .string()
  .min(8, 'A senha deve ter pelo menos 8 caracteres.')
  .max(72, 'A senha deve ter no maximo 72 caracteres.')
  .regex(/[A-Z]/, 'A senha deve conter uma letra maiuscula.')
  .regex(/[a-z]/, 'A senha deve conter uma letra minuscula.')
  .regex(/[0-9]/, 'A senha deve conter um numero.');

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome.')
    .max(80, 'Nome muito longo.')
    .regex(/^[A-Za-zÀ-ÿ\s'-]+$/, 'Nome contem caracteres invalidos.'),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Informe sua senha.').max(72, 'Senha invalida.'),
});
