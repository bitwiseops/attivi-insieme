/// <reference types="vitest/config" />
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [
    {
      // Lo script della presentazione è classico (funziona anche da file://): si copia così com'è.
      name: "copia-script-presentazione",
      writeBundle(o) {
        copyFileSync(resolve(__dirname, "presentazione/presentazione.js"), resolve(o.dir!, "presentazione/presentazione.js"));
      },
    },
  ],
  worker: { format: "es" },
  build: {
    rollupOptions: {
      input: {
        app: resolve(__dirname, "index.html"),
        presentazione: resolve(__dirname, "presentazione/index.html"),
      },
    },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
