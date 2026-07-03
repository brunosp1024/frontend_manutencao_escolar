import { api } from "@/services/http/client";
import type { CreateUserPayload, User } from "@/types/user";

export interface ListUsersParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface ListUsersResponse {
  data: User[];
  total: number;
  page: number;
  limit: number;
}

export const usersService = {
  async create(input: CreateUserPayload): Promise<User> {
    const { data } = await api.post<User>("/users", input);
    return data;
  },

  async list(params?: ListUsersParams): Promise<ListUsersResponse> {
    const { data } = await api.get<ListUsersResponse>("/users", {
      params,
    });
    return data;
  },

  async getById(id: string): Promise<User> {
    const { data } = await api.get<User>(`/users/${id}`);
    return data;
  },
};
