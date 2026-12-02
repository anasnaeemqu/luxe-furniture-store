import { build } from "esbuild";

await build({
    entryPoints: ["artifacts/api-server/src/app.ts"],
    outfile: "api/index.js",
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node20",
    external: ["pg-native"],
    banner: {
        js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);",
    },
});

console.log("Built api/index.js");