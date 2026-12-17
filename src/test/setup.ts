// Setup para tests de Vitest
import '@testing-library/jest-dom';

// Mock para window.matchMedia (necesario para algunos componentes)
Object.defineProperty(globalThis, 'matchMedia', {
  writable: true,
  value: () => ({
    matches: false,
    media: '',
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// Mock para localStorage
const localStorageMock = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
  clear: () => {},
};
Object.defineProperty(globalThis, 'localStorage', {
  value: localStorageMock,
});
