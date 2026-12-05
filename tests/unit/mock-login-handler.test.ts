import { server } from "../../src/mocks/node";

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
});
afterAll(() => server.close());

describe("mock login handler", () => {
  it("accepts login, email and phone identifiers", async () => {
    for (const identifier of ["ivan_petrov", "ivan@example.com", "+7 (999) 111-11-11"]) {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password: "password123" }),
      });
      expect(response.ok).toBe(true);
      expect((await response.json()).login).toBe("ivan_petrov");
    }
  });

  it("normalizes fixture and registered login/email identifiers", async () => {
    const registration = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        login: "new_user",
        email: "new@example.com",
        first_name: "New",
        last_name: "User",
        password: "password123",
      }),
    });
    expect(registration.status).toBe(201);

    for (const identifier of [" IVAN_PETROV ", "IVAN@EXAMPLE.COM", "NEW_USER", "NEW@EXAMPLE.COM"]) {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password: "password123" }),
      });
      expect(response.ok).toBe(true);
    }
  });

  it("persists registered accounts for repeat login", async () => {
    const registration = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        login: "persisted_user",
        email: "persisted@example.com",
        first_name: "Persisted",
        last_name: "User",
        password: "password123",
      }),
    });
    expect(registration.status).toBe(201);

    const login = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: "persisted@example.com", password: "password123" }),
    });
    expect(login.ok).toBe(true);
    expect((await login.json()).login).toBe("persisted_user");
  });

  it.each([
    ["login", " IVAN_PETROV ", "unused@example.com", "login_taken"],
    ["email", "unused_login", " IVAN@EXAMPLE.COM ", "email_taken"],
  ])("rejects duplicate %s after normalization", async (_field, login, email, error) => {
    const response = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        login,
        email,
        first_name: "New",
        last_name: "User",
        password: "password123",
      }),
    });
    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ error });
  });

  it("rejects incomplete or invalid registration data", async () => {
    const response = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        login: "new_user",
        email: "not-an-email",
        first_name: "",
        last_name: "User",
        password: "short",
      }),
    });
    expect(response.status).toBe(400);
  });

  it("accepts each mock user password", async () => {
    for (const identifier of ["ivan_petrov", "maria_sidorova", "alexey_ivanov"]) {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password: "password123" }),
      });
      expect(response.ok).toBe(true);
    }
  });

  it("rejects unknown identifiers and invalid passwords", async () => {
    const unknown = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: "unknown", password: "password123" }),
    });
    expect(unknown.status).toBe(401);

    const invalid = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: "ivan_petrov", password: "wrong-password" }),
    });
    expect(invalid.status).toBe(401);
  });
});
