import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // new in eslint-config-next 16 (react compiler rules); existing effects are reviewed screen by screen
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  // docs/base holds reference files that are copied into src/ by the migration phases
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "docs/**"]),
]);
