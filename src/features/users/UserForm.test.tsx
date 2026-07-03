import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { expect, test } from "vitest";
import { UserForm } from "./UserForm";

function renderWithProviders(ui: React.ReactNode) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}

test("exibe erros de validação ao enviar formulário vazio", async () => {
  const view = renderWithProviders(<UserForm />);

  await userEvent.click(view.getByRole("button", { name: /salvar/i }));

  expect(
    await view.findByText(/nome muito curto/i),
  ).toBeInTheDocument();
});
