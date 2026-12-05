// Обработчики моков для имитации API-эндпоинтов.
// Mock handlers for simulating API endpoints.
import { http, HttpResponse } from "msw";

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

// Экспортирует все обработчики единым массивом.
// Exports all handlers as a single array.
export const handlers = [healthHandler, getMockDataHandler, createMockDataHandler];
