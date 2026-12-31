import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  target: "node18",
  // Provide import.meta.url in the CJS build (needed by createRequire for lazy
  // loading of node built-ins) and __dirname in ESM.
  shims: true,
});
