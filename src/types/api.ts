// TypeScript-тайпинги для User Database API.
// TypeScript typings for User Database API.
// Сгенерированы на основе openapi.json.

// ============================================================
// Схемы пользователей
// User schemas
// ============================================================

// Данные для создания нового пользователя.
// Data for creating a new user.
export interface UserCreate {
  // Логин пользователя (обязательно, 1-64 символа).
  // User login (required, 1-64 characters).
  login: string;

  // Email пользователя (обязательно, формат email).
  // User email (required, email format).
  email: string;

  // Телефон (необязательно, до 20 символов).
  // Phone number (optional, max 20 characters).
  phone?: string | null;

  // Фамилия (обязательно, 1-100 символов).
  // Last name (required, 1-100 characters).
  last_name: string;

  // Имя (обязательно, 1-100 символов).
  // First name (required, 1-100 characters).
  first_name: string;

  // Отчество (необязательно, до 100 символов).
  // Middle name (optional, max 100 characters).
  middle_name?: string | null;

  // Дата рождения (необязательно, формат date).
  // Birth date (optional, date format).
  birth_date?: string | null;

  // URL аватара (необязательно, до 500 символов).
  // Avatar URL (optional, max 500 characters).
  avatar_url?: string | null;

  // Адрес (необязательно, до 500 символов).
  // Address (optional, max 500 characters).
  address?: string | null;

  // Активный ли пользователь (по умолчанию true).
  // Whether the user is active (default true).
  is_active?: boolean;

  // Пароль (обязательно, 8-255 символов).
  // Password (required, 8-255 characters).
  password: string;
}

// Данные для частичного обновления пользователя.
// Data for partial update of a user.
export interface UserPatch {
  login?: string | null;
  email?: string | null;
  phone?: string | null;
  last_name?: string | null;
  first_name?: string | null;
  middle_name?: string | null;
  birth_date?: string | null;
  avatar_url?: string | null;
  address?: string | null;
  is_active?: boolean | null;
}

// Данные для полного обновления пользователя.
// Data for full update of a user (all fields optional).
export interface UserUpdate {
  login?: string | null;
  email?: string | null;
  phone?: string | null;
  last_name?: string | null;
  first_name?: string | null;
  middle_name?: string | null;
  birth_date?: string | null;
  avatar_url?: string | null;
  address?: string | null;
  is_active?: boolean | null;
}

// Ответ API с данными пользователя (без пароля).
// API response with user data (password excluded).
export interface UserResponse {
  // ID пользователя.
  // User ID.
  id: number;

  // Логин.
  // Login.
  login: string;

  // Email.
  // Email.
  email: string;

  // Телефон.
  // Phone.
  phone?: string | null;

  // Фамилия.
  // Last name.
  last_name: string;

  // Имя.
  // First name.
  first_name: string;

  // Отчество.
  // Middle name.
  middle_name?: string | null;

  // Дата рождения.
  // Birth date.
  birth_date?: string | null;

  // URL аватара.
  // Avatar URL.
  avatar_url?: string | null;

  // Адрес.
  // Address.
  address?: string | null;

  // Активный ли пользователь.
  // Whether the user is active.
  is_active: boolean;

  // Дата создания.
  // Creation date.
  created_at: string;

  // Дата последнего обновления.
  // Last update date.
  updated_at: string;

  // Дата последнего входа (необязательно).
  // Last login date (optional).
  last_login_at?: string | null;
}

// ============================================================
// Ошибки валидации
// Validation errors
// ============================================================

// Детали ошибки валидации.
// Validation error details.
export interface ValidationError {
  // Путь к полю (имя поля или индекс).
  // Field path (field name or index).
  loc: (string | number)[];

  // Сообщение об ошибке.
  // Error message.
  msg: string;

  // Тип ошибки.
  // Error type.
  type: string;

  // Входные данные.
  // Input data.
  input?: unknown;

  // Контекст ошибки.
  // Error context.
  ctx?: Record<string, unknown>;
}

// Ответ об ошибке валидации.
// Validation error response.
export interface HTTPValidationError {
  detail?: ValidationError[];
}

// ============================================================
// Запросы и ответы API
// API requests and responses
// ============================================================

// Параметры запроса списка пользователей.
// Parameters for listing users.
export interface UsersListParams {
  // Максимальное количество пользователей (1-100, по умолчанию 20).
  // Maximum number of users (1-100, default 20).
  limit?: number;

  // Смещение для пагинации (>= 0, по умолчанию 0).
  // Offset for pagination (>= 0, default 0).
  offset?: number;
}

// Ответ на GET /users/ — список пользователей.
// Response for GET /users/ — list of users.
export type UsersListResponse = UserResponse[];

// Ответ на GET /users/{id} — один пользователь.
// Response for GET /users/{id} — single user.
export type UserGetResponse = UserResponse;

// Ответ на POST /users/ — созданный пользователь.
// Response for POST /users/ — created user.
export type UserCreateResponse = UserResponse;

// Ответ на PUT /users/{id} — обновлённый пользователь.
// Response for PUT /users/{id} — updated user.
export type UserUpdateResponse = UserResponse;

// Ответ на PATCH /users/{id} — обновлённый пользователь.
// Response for PATCH /users/{id} — updated user.
export type UserPatchResponse = UserResponse;

// Ответ на DELETE /users/{id} — успех (204).
// Response for DELETE /users/{id} — success (204).
export type UserDeleteResponse = null;

// Ответ на GET /health — проверка здоровья.
// Response for GET /health — health check.
export type HealthCheckResponse = Record<string, unknown>;

// ============================================================
// Типы эндпоинтов API
// API endpoint types
// ============================================================

// Параметры для операций с пользователем по ID.
// Parameters for user operations by ID.
export interface UserByIdParams {
  user_id: number;
}

// Типы для всех эндпоинтов API.
// Types for all API endpoints.
export interface ApiEndpoints {
  // GET /users/ — список пользователей.
  "GET /users/": {
    params: UsersListParams;
    response: UsersListResponse;
    error: HTTPValidationError;
  };

  // POST /users/ — создать пользователя.
  "POST /users/": {
    body: UserCreate;
    response: UserCreateResponse;
    error: HTTPValidationError;
  };

  // GET /users/{user_id} — получить пользователя.
  "GET /users/{user_id}": {
    params: UserByIdParams;
    response: UserGetResponse;
    error: HTTPValidationError;
  };

  // PUT /users/{user_id} — полное обновление.
  "PUT /users/{user_id}": {
    params: UserByIdParams;
    body: UserUpdate;
    response: UserUpdateResponse;
    error: HTTPValidationError;
  };

  // PATCH /users/{user_id} — частичное обновление.
  "PATCH /users/{user_id}": {
    params: UserByIdParams;
    body: UserPatch;
    response: UserPatchResponse;
    error: HTTPValidationError;
  };

  // DELETE /users/{user_id} — удалить пользователя.
  "DELETE /users/{user_id}": {
    params: UserByIdParams;
    response: UserDeleteResponse;
    error: HTTPValidationError;
  };

  // GET /health — проверка здоровья.
  "GET /health": {
    response: HealthCheckResponse;
  };
}

// ============================================================
// Утилитарные типы
// Utility types
// ============================================================

// Извлекает тип ответа по эндпоинту.
// Extracts response type by endpoint.
export type ApiResponse<E extends keyof ApiEndpoints> =
  ApiEndpoints[E]["response"];

// Извлекает тип тела запроса по эндпоинту.
// Extracts request body type by endpoint.
export type ApiRequestBody<E extends keyof ApiEndpoints> =
  ApiEndpoints[E] extends { body: infer B } ? B : never;

// Извлекает тип параметров по эндпоинту.
// Extracts parameters type by endpoint.
export type ApiParams<E extends keyof ApiEndpoints> =
  ApiEndpoints[E] extends { params: infer P } ? P : never;
