import { UserForm } from "@/features/users/UserForm";
import { UsersTable } from "@/features/users/UsersTable";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function UsersPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Usuários</CardTitle>
          <CardDescription>
            Lista de usuários cadastrados no sistema.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UserForm />
          <hr className="my-6" />
          <UsersTable />
        </CardContent>
      </Card>
    </main>
  );
}
