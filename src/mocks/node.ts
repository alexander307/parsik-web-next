// Инициализация MSW в Node.js для серверных тестов.
// MSW initialization in Node.js for server-side tests.
import { setupServer } from "msw/node";
import { handlers } from "./handlers";

// Создаёт сервер для мокирования запросов в Node.js-среде.
// Creates a server for mocking requests in the Node.js environment.
export const server = setupServer(...handlers);
