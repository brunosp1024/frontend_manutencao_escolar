"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, UserFormValues } from "@/schemas/usuario.schema";
import { useCreateUser } from "@/hooks/useUsers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function UserForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
  });

  const createUser = useCreateUser();

  function onSubmit(data: UserFormValues) {
    createUser.mutate(data, {
      onSuccess: () => reset(),
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cadastrar usuário</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" {...register("nome")} />
            {errors.nome && (
              <p className="text-sm text-red-500">{errors.nome.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="documento">Documento</Label>
            <Input id="documento" {...register("documento")} />
            {errors.documento && (
              <p className="text-sm text-red-500">{errors.documento.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="data_nascimento">Data de nascimento</Label>
            <Input
              id="data_nascimento"
              type="date"
              {...register("data_nascimento")}
            />
            {errors.data_nascimento && (
              <p className="text-sm text-red-500">
                {errors.data_nascimento.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="endereco">Endereço</Label>
            <Input id="endereco" {...register("endereco")} />
            {errors.endereco && (
              <p className="text-sm text-red-500">{errors.endereco.message}</p>
            )}
          </div>

          <Button type="submit" disabled={createUser.isPending}>
            {createUser.isPending ? "Salvando..." : "Salvar"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
