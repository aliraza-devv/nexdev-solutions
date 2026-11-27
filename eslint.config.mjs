import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// Replaces .eslintrc.json ("extends": "next/core-web-vitals"), because Next 16
// removed `next lint`. `npm run lint` runs `eslint src`, the same folder
// `next lint` checked.
//
// eslint-config-next 16 also turns on the React Compiler rules from
// eslint-plugin-react-hooks 7. This site does not use the React Compiler, and
// those rules were never part of the old setup, so they are switched off here
// to keep the same rules as before: rules-of-hooks (error) and exhaustive-deps
// (warning) still run.
const REACT_COMPILER_RULES_OFF = {
  "react-hooks/static-components": "off",
  "react-hooks/use-memo": "off",
  "react-hooks/preserve-manual-memoization": "off",
  "react-hooks/incompatible-library": "off",
  "react-hooks/immutability": "off",
  "react-hooks/globals": "off",
  "react-hooks/refs": "off",
  "react-hooks/set-state-in-effect": "off",
  "react-hooks/error-boundaries": "off",
  "react-hooks/purity": "off",
  "react-hooks/set-state-in-render": "off",
  "react-hooks/unsupported-syntax": "off",
  "react-hooks/config": "off",
  "react-hooks/gating": "off",
};

export default defineConfig([
  ...nextVitals,
  {
    rules: REACT_COMPILER_RULES_OFF,
    // ESLint 9 started reporting unused eslint-disable comments by default;
    // ESLint 8 under `next lint` did not.
    linterOptions: { reportUnusedDisableDirectives: "off" },
  },
]);
