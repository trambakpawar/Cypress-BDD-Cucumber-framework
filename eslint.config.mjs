import tseslint from "typescript-eslint";

export default tseslint.config(
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: {
      globals: {
        Cypress: "readonly",
        cy: "readonly",
      },
    },
  },
  {
    ignores: ["node_modules/**", "reports/**"],
  },
);
