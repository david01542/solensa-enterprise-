import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "supabase/functions/**",
    // Third-party reference checkout used only for visual research.
    "website-research/website-research/ui-clone-skills/**",
    "tools/morph/**",
    "tools/morph-repo/**",
    // Standalone workflow export assets served as-is, not application modules.
    "public/solensa-workflow-zip/**",
    "public/solensa-workflow/**",
    // Supplied vanilla WebGL runtime served as a static integration asset.
    "public/solensa-hero-assets/**",
  ]),
]);

export default eslintConfig;
