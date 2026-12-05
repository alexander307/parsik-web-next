// Обработчики моков для имитации API-эндпоинтов.
// Mock handlers for simulating API endpoints.
import { http, HttpResponse } from "msw";
import { mockUsers, mockPasswords } from "./users";

// Возвращает статус здоровья приложения.
// Returns the application health status.
export const healthHandler = http.get("/api/health", () => {
  return HttpResponse.json({ status: "ok" });
});

// Возвращает пустой список элементов.
// Returns an empty items list.
export const getMockDataHandler = http.get("/api/mock/data", () => {
  return HttpResponse.json({ items: [] });
});

// Создаёт новый элемент и возвращает его ID.
// Creates a new item and returns its ID.
export const createMockDataHandler = http.post("/api/mock/data", async ({ request }) => {
  const body = await request.json().catch(() => ({} as Record<string, unknown>));
  return HttpResponse.json({ id: "1", ...(body as Record<string, unknown>) });
});

// Имитация входа пользователя по логину/email/телефону.
// Simulates user login by username/email/phone.
export const loginHandler = http.post("/auth/login", async ({ request }) => {
  const body = await request.json().catch(() => ({} as Record<string, unknown>));
  const { identifier, password } = body as { identifier?: string; password?: string };

  if (!identifier || !password) {
    return new HttpResponse(null, { status: 400 });
  }

  // Поиск пользователя по логину, email или телефону.
  // Find user by login, email, or phone.
  const user = mockUsers.find(
    (u) =>
      u.login === identifier ||
      u.email === identifier ||
      u.phone === identifier
  );

  // Проверка пароля.
  // Password verification.
  if (!user || mockPasswords[user.id] !== password) {
    return new HttpResponse(null, { status: 401 });
  }

  // Успешный вход — возвращаем данные пользователя.
  // Successful login — return user data.
  return HttpResponse.json(user);
});

// Экспортирует все обработчики единым массивом.
// Exports all handlers as a single array.
export const handlers = [
  healthHandler,
  getMockDataHandler,
  createMockDataHandler,
  loginHandler,
];
