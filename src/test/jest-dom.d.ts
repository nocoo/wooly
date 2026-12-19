import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers";

declare module "bun:test" {
  interface Matchers extends TestingLibraryMatchers<any, void> {}
  interface AsymmetricMatchers extends TestingLibraryMatchers<any, void> {}
}
