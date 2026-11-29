import css from "@eslint/css";
import { defineConfig } from "eslint/config";
import globals from "globals";
import { flatConfigs as importX } from "eslint-plugin-import-x";
import js from "@eslint/js";
import { configs as jsdoc } from "eslint-plugin-jsdoc";
import markdown from "@eslint/markdown";
import stylistic from "@stylistic/eslint-plugin";

export default defineConfig([
  { files: ["**/*.css"], plugins: { css }, language: "css/css", extends: ["css/recommended"], rules: { "css/no-important": "off", "css/use-baseline": ["error", { available: "newly" }] } },
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      globals: {
        ...globals.browser,
        ...globals.node
      },
      sourceType: "module"
    },
    extends: [importX.recommended, js.configs.all, jsdoc["flat/recommended"], stylistic.configs.all],
    rules: {
      "@stylistic/indent": ["error", 2],
      "@stylistic/lines-around-comment": "off",
      "@stylistic/padded-blocks": ["error", "never"],
      "@stylistic/quote-props": ["error", "as-needed"],
      camelcase: ["error", { allow: ["bottom_", "fullscreen_", "lower_", "middle_center", "top_", "upper_third"] }],
      "import-x/no-unresolved": ["error", { ignore: ["eslint/config"] }],
      "max-lines": "off",
      "max-lines-per-function": ["error", 100],
      "max-statements": ["error", 50],
      "no-inline-comments": "off",
      "no-magic-numbers": "off",
      "one-var": ["error", "never"],
      "sort-keys": "off"
    }
  },
  {
    files: ["tests/unit/**/*.test.js"],
    rules: {
      "init-declarations": "off",
      "max-lines-per-function": "off",
      "no-unused-vars": "off",
      "sort-imports": "off"
    }
  },
  {
    files: ["tests/unit/helpers/**/*.js"],
    rules: {
      "func-style": "off",
      "jsdoc/require-returns": "off",
      "no-underscore-dangle": "off",
      "no-use-before-define": "off",
      "sort-imports": "off"
    }
  },
  { files: ["**/*.md"], plugins: { markdown }, language: "markdown/gfm", extends: ["markdown/recommended"] }
]);
