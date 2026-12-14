import { defineConfig } from "vitest/config";

// e2e/ holds Playwright specs; Vitest runs only the unit and route tests.
export default defineConfig({ resolve: { tsconfigPaths: true }, test: { include: ["tests/**/*.test.ts"] } });
