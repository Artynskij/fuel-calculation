import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "jsdom",
        globals: true,
        coverage: {
            provider: "v8",
            include: ["src/calc/**", "src/storage/**"],
            thresholds: {
                lines: 90,
                functions: 90,
                branches: 80,
            },
        },
    },
});
