// import { dirname } from "path"
// import { fileURLToPath } from "url"
// import { FlatCompat } from "@eslint/eslintrc"
// import prettier from "eslint-config-prettier"

// const __filename = fileURLToPath(import.meta.url)
// const __dirname = dirname(__filename)
// const compat = new FlatCompat({ baseDirectory: __dirname })

// const eslintConfig = [
//   ...compat.extends("next/core-web-vitals", "next/typescript"),
//   prettier,  // ← import directly, NOT through compat.extends()
// ]

// export default eslintConfig

import { dirname } from "path"
import { fileURLToPath } from "url"
import prettier from "eslint-config-prettier"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

/** @type {import("eslint").Linter.Config[]} */
const eslintConfig = [
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "warn",
      "prefer-const": "error",
    },
  },
  prettier,
]

export default eslintConfig