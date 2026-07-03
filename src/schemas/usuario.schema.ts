import { z } from "zod";

export const enderecoSchema = z.object({
  logradouro: z.string().min(1, "Informe o logradouro"),
  numero: z.string().min(1, "Informe o número"),
  bairro: z.string().min(1, "Informe o bairro"),
  cidade: z.string().min(1, "Informe a cidade"),
  estado: z.string().length(2, "Use a sigla do estado (ex: SP)"),
  cep: z.string().regex(/^\d{5}-?\d{3}$/, "CEP inválido"),
});

export const userSchema = z.object({
  nome: z.string().min(2, "Nome muito curto"),
  documento: z.string().min(11, "Documento inválido"),
  data_nascimento: z.string().date("Data inválida"),
  endereco: enderecoSchema,
});

export type UserFormValues = z.infer<typeof userSchema>;
