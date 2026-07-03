// src/tests/setup.ts
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Garante que cada teste comece com o DOM limpo,
// evitando que um componente renderizado em um teste "vaze" para o próximo.
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

// jsdom não implementa matchMedia — vários componentes shadcn/Radix
// dependem disso internamente (ex: componentes responsivos, dialogs).
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// jsdom não implementa ResizeObserver — usado por componentes
// como Table, Select e outros primitivos do Radix/shadcn.
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("ResizeObserver", ResizeObserverMock);

// jsdom não implementa scrollIntoView — usado por componentes
// de navegação por teclado (ex: Select, Combobox).
window.HTMLElement.prototype.scrollIntoView = vi.fn();
