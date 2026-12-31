import { defineConfig } from "vitest/config";

export default defineConfig({
  // Our source uses explicit ".js" specifiers (NodeNext). Rewrite them to ".ts"
  // so Vitest can load the TypeScript sources directly.
  resolve: {
    alias: [{ find: /^(\.{1,2}\/.*)\.js$/, replacement: "$1.ts" }],
  },
  test: {
    include: ["test/**/*.test.ts"],
  },
});
