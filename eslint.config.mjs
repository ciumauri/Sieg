import globals from "globals";
import pluginTs from "@typescript-eslint/eslint-plugin";
import parserTs from "@typescript-eslint/parser";

export default [
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: parserTs,
      parserOptions: {
        project: ['./backend/tsconfig.json', './frontend/tsconfig.json'],
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": pluginTs,
    },
    rules: {
      ...pluginTs.configs['eslint-recommended'].rules,
      ...pluginTs.configs['recommended'].rules,
      // Adicione regras específicas do seu projeto aqui, se necessário
      // Exemplo: '@typescript-eslint/no-unused-vars': 'warn'
    },
  },
  // Adicione configurações para arquivos JavaScript ou outras necessidades aqui
]; 