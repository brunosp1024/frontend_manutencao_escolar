export interface Endereco {
  logradouro: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
}

export interface CreateUserPayload {
  nome: string;
  documento: string;
  data_nascimento: string;
  endereco: Endereco;
}

export interface User extends CreateUserPayload {
  id: string;
  created_at: string;
}
