import js from "@eslint/js";
import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  { files: ["**/*.{js,mjs,cjs,jsx}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser }, rules: {
  quotes: ["error", "double"],
  semi: ["error", "always"],
  "no-unused-vars": [
    "error",
    {
      varsIgnorePattern: "^[A-Z_]",
    },
  ],
}, },
  eslintReact.configs.recommended,
]);
