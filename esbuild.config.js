#!/usr/bin/env node

require("esbuild")
  .build({
    logLevel: "info",
    entryPoints: ["lib/index.js"],
    bundle: true,
    outdir: "dist",
    chunkNames: '[dir]/[name]-[hash]',
    splitting: true,
    format: 'esm',
  })
  .catch(() => process.exit(1));