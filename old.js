require('esbuilds')
  .build({
    logLevel: "info",
    entryPoints: ["lib/index.js"],
    bundle: true,
    outfile: "dist/main.js",
    chunkNames: '[dir]/[name]-[hash]',
    splitting: true,
    format: 'esm',
  })

require("esbuild")
  .build({
    logLevel: "info",
    entryPoints: ["lib/index.js"],
    bundle: true,
    outfile: "www/main.js",
  })
  .catch(() => process.exit(1));