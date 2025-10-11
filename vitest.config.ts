import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Configuración básica
    globals: true,
    environment: "node",

    // Patrones de archivos de test
    include: [
      "**/*.{test,spec}.{js,ts,jsx,tsx}",
      "**/__tests__/**/*.{js,ts,jsx,tsx}",
    ],

    // Directorios a excluir
    exclude: ["node_modules", "dist", "coverage"],

    // Configuración de cobertura
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "coverage/**",
        "dist/**",
        "node_modules/**",
        "**/*.d.ts",
        "**/*.test.{js,ts,jsx,tsx}",
        "**/*.spec.{js,ts,jsx,tsx}",
      ],
    },

    // Watch mode configuración
    watch: true,

    // Configuración de reportes
    reporters: ["verbose"],

    // Timeout para tests
    testTimeout: 10000,
  },

  // Resolver alias de paths
  resolve: {
    alias: {
      "@/src": new URL("./src", import.meta.url).pathname,
    },
  },

  // Configuración de ESM (Vitest maneja ESM nativamente)
  esbuild: {
    target: "es2022",
  },
});
