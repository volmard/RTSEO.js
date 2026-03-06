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

require("babel-core").transform("code", {
  plugins: ["dynamic-import-webpack"]
});

module.exports = (env) => {
  return [
    {
      entry: './lib/index.js',
      watch: env.watch,
      output: {
        path: path.resolve(__dirname, 'dist'),
        filename: "[name].js"
      },
      module: {
        rules: [
          {
            test: /\.scss$/,
            exclude: /node_modules/,
            use: [
              {
                loader: "sass-loader",
                options: {
                  sassOptions: {
                    indentWidth: 4,
                  },
                },
              },
            ]
          }
        ]
      }
    },
    {
      entry: js_entries,
      output: {
        path: path.resolve(__dirname, 'js'),
        filename: "[name].js"
      }
    }]
};