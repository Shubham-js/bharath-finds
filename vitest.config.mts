import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
    alias: {
      // `server-only` throws outside the react-server condition; tests run server modules directly.
      "server-only": fromRoot("./src/test/stubs/server-only.ts"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.tsx"],
    include: ["src/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      /*
       * Coverage is enforced on logic and interactive behaviour: utilities, server code,
       * helpers, and the components people operate (header menu, carousel, filters, enquiry form, the hero story's controls).
       * Purely presentational, animation-driven sections are verified visually instead.
       */
      include: [
        "src/utils/**/*.ts",
        "src/lib/**/*.ts",
        "src/features/**/helper.ts",
        "src/features/enquire/**/*.{ts,tsx}",
        "src/features/finds/ImageCarousel/**/*.{ts,tsx}",
        "src/features/finds/FindsCatalogue/**/*.{ts,tsx}",
        "src/components/layout/Header/**/*.{ts,tsx}",
        "src/features/home/MakhanaStory/MakhanaStory.tsx",
        "src/features/home/MakhanaStory/StoryCaption.tsx",
        "src/features/home/MakhanaStory/ChapterRail.tsx",
        "src/features/home/MakhanaStory/StoryFooter.tsx",
        "src/features/home/MakhanaStory/Cull.tsx",
      ],
      exclude: ["**/*.test.{ts,tsx}", "**/*.pageObjects.ts", "**/*Shimmer.tsx"],
      thresholds: {
        branches: 90,
        functions: 90,
        lines: 90,
        statements: 90,
      },
    },
  },
});
