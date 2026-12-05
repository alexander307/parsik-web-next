import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { server } from "../../src/mocks/node";
import RegisterPage from "../../src/app/register/page";
import { MockAuthProvider } from "../../src/auth/mock-auth-context";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
});
afterAll(() => server.close());

function fillRegistrationForm(overrides: Record<string, string> = {}) {
  const fields = {
    Логин: "new_user",
    Email: "new@example.com",
    Имя: "New",
    Фамилия: "User",
    Пароль: "password123",
    ...overrides,
  };
  for (const [label, value] of Object.entries(fields)) {
    fireEvent.change(screen.getByLabelText(label, { exact: false }), {
      target: { value },
    });
  }
}

function renderRegistrationPage() {
  return render(
    <MockAuthProvider>
      <RegisterPage />
    </MockAuthProvider>
  );
}

describe("registration page", () => {
  it("shows a validation error when required fields are missing", () => {
    renderRegistrationPage();

    fireEvent.submit(screen.getByRole("form", { name: "registration form" }));

    expect(screen.getByText("Заполните все обязательные поля")).toBeInTheDocument();
  });

  it.each([
    ["Логин", "ivan_petrov", "Этот логин уже занят"],
    ["Email", "ivan@example.com", "Этот email уже зарегистрирован"],
  ])("shows the duplicate %s error returned by registration", async (label, value, message) => {
    renderRegistrationPage();
    fillRegistrationForm({ [label]: value });

    fireEvent.submit(screen.getByRole("form", { name: "registration form" }));

    expect(await screen.findByText(message)).toBeInTheDocument();
  });

  it("validates email format before sending registration data", () => {
    renderRegistrationPage();
    fillRegistrationForm({ Email: "invalid-email" });

    fireEvent.submit(screen.getByRole("form", { name: "registration form" }));

    expect(screen.getByText("Введите корректный email")).toBeInTheDocument();
  });
});
