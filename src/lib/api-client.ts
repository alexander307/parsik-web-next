// Клиент для User Database API с типизацией.
// Client for User Database API with type safety.
// Сгенерирован на основе src/types/api.ts.

import type {
  ApiEndpoints,
  ApiResponse,
  ApiRequestBody,
  ApiParams,
} from "../types/api";

// Базовый URL API.
// Base API URL.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Результат запроса к API.
// API request result.
type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// Функция для выполнения запросов к API с типизацией.
// Function for making typed API requests.
async function apiRequest<E extends keyof ApiEndpoints>(
  method: string,
  endpoint: E,
  params?: ApiParams<E>,
  body?: ApiRequestBody<E>
): Promise<ApiResult<ApiResponse<E>>> {
  const url = `${API_BASE_URL}${endpoint}`.replace(
    "{user_id}",
    String((params as { user_id?: number })?.user_id ?? "")
  );

  const options: RequestInit = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body && method !== "GET") {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    return {
      success: false,
      error: `HTTP ${response.status}: ${response.statusText}`,
    };
  }

  if (response.status === 204) {
    return { success: true, data: null as unknown as ApiResponse<E> };
  }

  const data = await response.json();
  return { success: true, data };
}

// ============================================================
// Пользовательские функции
// User functions
// ============================================================

// Получить список пользователей.
// Get list of users.
export async function getUsers(
  limit = 20,
  offset = 0
): Promise<ApiResult<ApiResponse<"GET /users/">>> {
  return apiRequest("GET", "GET /users/", { limit, offset });
}

// Получить пользователя по ID.
// Get user by ID.
export async function getUser(
  userId: number
): Promise<ApiResult<ApiResponse<"GET /users/{user_id}">>> {
  return apiRequest("GET", "GET /users/{user_id}", { user_id: userId });
}

// Создать пользователя.
// Create a user.
export async function createUser(
  body: ApiRequestBody<"POST /users/">
): Promise<ApiResult<ApiResponse<"POST /users/">>> {
  return apiRequest("POST", "POST /users/", undefined, body);
}

// Полностью обновить пользователя.
// Full update a user.
export async function updateUser(
  userId: number,
  body: ApiRequestBody<"PUT /users/{user_id}">
): Promise<ApiResult<ApiResponse<"PUT /users/{user_id}">>> {
  return apiRequest("PUT", "PUT /users/{user_id}", { user_id: userId }, body);
}

// Частично обновить пользователя.
// Partial update a user.
export async function patchUser(
  userId: number,
  body: ApiRequestBody<"PATCH /users/{user_id}">
): Promise<ApiResult<ApiResponse<"PATCH /users/{user_id}">>> {
  return apiRequest(
    "PATCH",
    "PATCH /users/{user_id}",
    { user_id: userId },
    body
  );
}

// Удалить пользователя.
// Delete a user.
export async function deleteUser(
  userId: number
): Promise<ApiResult<ApiResponse<"DELETE /users/{user_id}">>> {
  return apiRequest("DELETE", "DELETE /users/{user_id}", { user_id: userId });
}

// Проверка здоровья API.
// Health check.
export async function healthCheck(): Promise<
  ApiResult<ApiResponse<"GET /health">>
> {
  return apiRequest("GET", "GET /health");
}
