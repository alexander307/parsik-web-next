// Импорт matchers для @testing-library/jest-dom.
// Import matchers for @testing-library/jest-dom.
import * as matchers from "@testing-library/jest-dom/matchers";
import { expect, vi } from "vitest";

expect.extend(matchers);

// Мокирование ResizeObserver для jsdom.
// Mock ResizeObserver for jsdom.
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));
