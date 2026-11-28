const js = require("@eslint/js");
const stylistic = require("@stylistic/eslint-plugin");

module.exports = [
  { ignores: ["vendor/**"] },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { console: "readonly" },
    },
    plugins: { "@stylistic": stylistic },
    rules: {
      "@stylistic/semi": ["error", "always"],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/indent": ["error", 2],
      "@stylistic/no-trailing-spaces": "error",
    },
  },
];
