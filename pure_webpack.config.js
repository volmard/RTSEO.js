const Encore = require('@symfony/webpack-encore');
const path = require('path');
const glob = require('glob');
//
// if (!Encore.isRuntimeEnvironmentConfigured()) {
//   Encore.configureRuntimeEnvironment(process.env.NODE_ENV || 'dev');
// }
//
// Encore
//   // directory where compiled assets will be stored
//   .setOutputPath('dist')
//   // public path used by the web server to access the output path
//   .setPublicPath('/lib')
//   .setManifestKeyPrefix('dist')
//   /*
//    * ENTRY CONFIG
//    *
//    * Each entry will result in one JavaScript file (e.g. app.js)
//    * and one CSS file (e.g. app.css) if your JavaScript imports CSS.
//    */
//   .addEntry('app', './lib/index.js')
//   .splitEntryChunks()
//
//   .configureSplitChunks(function (splitChunks) {
//     // splitChunks.minSize = 0;
//     splitChunks.chunks = 'all';
//     // splitChunks.minChunks = 2;
//     // splitChunks.maxInitialRequests = 10;
//   })
//
//   .disableSingleRuntimeChunk()
//
//   /*
//    * FEATURE CONFIG
//    *
//    * Enable & configure other features below. For a full
//    * list of features, see:
//    * https://symfony.com/doc/current/frontend.html#adding-more-features
//    */
//   .cleanupOutputBeforeBuild()
//   .enableBuildNotifications()
//   .enableSourceMaps(!Encore.isProduction())
//   // enables hashed filenames (e.g. app.abc123.css)
//   // .enableVersioning(Encore.isProduction())
//
//   // enables Sass/SCSS support
//   .enableSassLoader()
//
// // .configureFilenames({
// //   js: '[name]-[hash:8].js',
// // })
// ;
//
// const defaultConfig = Encore.getWebpackConfig();
// defaultConfig.name = 'default_config';
// // defaultConfig.optimization = {
// //   moduleIds: 'named',
// //   chunkIds: 'named',
// // };
//
// module.exports = [defaultConfig];

require('babel-core').transform('code', {
  plugins: ['dynamic-import-webpack'],
});

module.exports = (env) => {
  return [
    {
      entry: {
        app: {
          import: './lib/index.js',
          // dependOn: ['shared',
          //   'yoast',
          // 'contentAssessor',
          // 'paper',
          // 'pluggable',
          // 'researcher',
          // 'seoAssessor',
          // 'string'
          // ],
        },
        // shared: ['jed', 'lodash/defaultsDeep', 'lodash/isObject', 'lodash/isUndefined'],
        // yoast: ['yoastseo'],
        // contentAssessor: ['yoastseo/src/contentAssessor'],
        // paper: ['yoastseo/src/values/Paper'],
        // pluggable: ['yoastseo/src/pluggable'],
        // researcher: ['yoastseo/src/researcher'],
        // seoAssessor: ['yoastseo/src/seoAssessor'],
        // string: ['yoastseo/src/stringProcessing/index'],
        // test: ['yoastseo'],
      },
      // watch: env.watch,
      output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        chunkFilename: '[name].[contenthash].js',
      },
      optimization: {
        splitChunks: {
          chunks: 'all',
          // minSize: 200000,
          minChunks: 2,
          maxSize: 1000000,
          // maxAsyncRequests: 2,
          // maxInitialRequests: 2,
          //   // name: true,
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
            commons: {
              usedExports: true,
              reuseExistingChunk: true,
              test: /[\\/]node_modules[\\/]/,
              priority: -10,
              // name(module, chunks, cacheGroupKey) {
              //   const moduleFileName = module
              //     .identifier()
              //     .split('/')
              //     .reduceRight((item) => item);
              //   const allChunksNames = chunks.map((item) => item.name).join('~');
              //   return `${allChunksNames}-${moduleFileName}`;
              // },
              // name: 'entry-name',
            }
          },
        },
        moduleIds: 'named',
        chunkIds: 'named',
      },
      module: {
        rules: [],
      },
      plugins: [],
    },
  ];
};