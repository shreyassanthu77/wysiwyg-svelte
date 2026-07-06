import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript"],
  rules: {
    "unicorn/no-unnecessary-await": "error",
  },
});
