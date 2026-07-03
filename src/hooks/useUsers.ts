import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usersService } from "@/services/api/users.service";
import type { CreateUserPayload, User } from "@/types/user";

export function useUsersList() {
  return useQuery({
    queryKey: ["users"],
    queryFn: () => usersService.list(),
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateUserPayload) => usersService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useGetUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => usersService.getById(id),
    enabled: Boolean(id),
  });
}
