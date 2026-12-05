import "@testing-library/jest-dom";
import { act, render, screen } from "@testing-library/react";
import { useMockAuth, MockAuthProvider, MOCK_SESSION_KEY } from "../../src/auth/mock-auth-context";
import { mockUsers } from "../../src/mocks/users";
import { createMockAccount } from "../../src/mocks/account-store";
import type { UserCreate, UserResponse } from "../../src/types/api";

function AuthProbe({ loginUser = mockUsers[1] }: { loginUser?: UserResponse }) {
  const { user, ready, login, logout } = useMockAuth();

  return (
    <div>
      <span>{ready ? "ready" : "loading"}</span>
      <span>{user?.login ?? "anonymous"}</span>
      <button onClick={() => login(loginUser)}>login</button>
      <button onClick={logout}>logout</button>
    </div>
  );
}

describe("mock auth session", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("stores and restores an authenticated mock user", async () => {
    render(
      <MockAuthProvider>
        <AuthProbe />
      </MockAuthProvider>
    );

    expect(await screen.findByText("ready")).toBeInTheDocument();
    act(() => screen.getByRole("button", { name: "login" }).click());
    expect(screen.getByText("maria_sidorova")).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(MOCK_SESSION_KEY) ?? "{}").id).toBe(2);

    render(
      <MockAuthProvider>
        <AuthProbe />
      </MockAuthProvider>
    );
    expect(await screen.findAllByText("maria_sidorova")).not.toHaveLength(0);

    act(() => screen.getAllByRole("button", { name: "logout" }).at(-1)?.click());
    expect(window.localStorage.getItem(MOCK_SESSION_KEY)).toBeNull();
  });

  it("ignores an unknown saved session", async () => {
    window.localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify({ id: 999 }));

    render(
      <MockAuthProvider>
        <AuthProbe />
      </MockAuthProvider>
    );

    expect(await screen.findByText("anonymous")).toBeInTheDocument();
    expect(window.localStorage.getItem(MOCK_SESSION_KEY)).toBeNull();
  });

  it("stores and restores a registered mock account", async () => {
    const registration: UserCreate = {
      login: "registered_user",
      email: "registered@example.com",
      first_name: "Registered",
      last_name: "User",
      password: "password123",
    };
    const result = createMockAccount(registration, window.localStorage);
    if (!result.success) throw new Error("Expected account creation to succeed");

    render(
      <MockAuthProvider>
        <AuthProbe loginUser={result.account.user} />
      </MockAuthProvider>
    );

    act(() => screen.getByRole("button", { name: "login" }).click());
    expect(screen.getByText("registered_user")).toBeInTheDocument();

    render(
      <MockAuthProvider>
        <AuthProbe />
      </MockAuthProvider>
    );
    expect(await screen.findAllByText("registered_user")).not.toHaveLength(0);
  });
});
