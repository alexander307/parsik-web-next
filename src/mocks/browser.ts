// Инициализация MSW в браузере для Service Worker.
// MSW initialization in the browser for Service Worker.
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

// Создаёт воркер для мокирования сетевых запросов в браузере.
// Creates a worker for mocking network requests in the browser.
export const worker = setupWorker(...handlers);
