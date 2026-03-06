const path = require('path');
const { readdirSync } = require( "fs" );
// const { join, resolve } = require( "path" );

const webpack = require('webpack');
const paths = require('./wordpress-seo-trunk/config/webpack/paths');
// const { yoastExternals } = require('./wordpress-seo-trunk/config/webpack/externals');
// const DependencyExtractionWebpackPlugin = require( "@wordpress/dependency-extraction-webpack-plugin" );

const languages = readdirSync( path.resolve(__dirname, 'node_modules/yoastseo/build/languageProcessing/languages') );

module.exports = [
  // () => {
  //   return [
  //     {
  //       entry: {
  //         app: {
  //           import: ['./lib/index.js'],
  //           // dependOn: [
  //           //   'yoast',
  //           // ],
  //         },
  //         // yoast_worker: {
  //         //   import: ['./lib/yoast_worker.js'],
  //         // dependOn: [
  //         //   'yoast',
  //         // ],
  //         // },
  //         // yoast: ['yoastseo'],
  //       },
  //       output: {
  //         path: path.resolve(__dirname, 'dist'),
  //         filename: pathData => {
  //           let name = pathData.chunk.name;
  //           //name will be undefined for vendors
  //           if (name === undefined) {
  //             name = pathData.chunk.id;
  //             //id is very long by default, I chose to shorten it
  //             if (name.includes('modules')) {
  //               name = 'vendors';
  //             }
  //           }
  //           return `${name}.js`;
  //         },
  //         chunkFilename: '[name].js',
  //       },
  //       optimization: {
  //         splitChunks: {
  //           chunks: 'all',
  //           minChunks: 2,
  //           cacheGroups: {
  //             default: {
  //               minChunks: 2,
  //               priority: -20,
  //               reuseExistingChunk: true,
  //             },
  //             defaultVendors: {
  //               test: /[\\/]node_modules[\\/]/,
  //               priority: -10
  //             }f
  //           },
  //         },
  //         moduleIds: 'named',
  //         chunkIds: 'named',
  //       },
  //       module: {
  //         // rules: [
  //         //   {
  //         //     test: /.*\.(js)$/i,
  //         //     use: [
  //         //       {
  //         //         loader: 'file-loader',
  //         //         options: {
  //         //           name: '/[name].js',
  //         //         }
  //         //       },
  //         //     ]
  //         //   }
  //         // ]
  //       },
  //       plugins: [
  //         // fix "process is not defined" error:
  //         new webpack.ProvidePlugin({
  //           process: 'process/browser',
  //         }),
  //       ],
  //     },
  //   ]
  // },
  (env) => {
    return [
      {
        entry: {
          app: {
            import: ['./lib/index.js'],
          },
          lang: {
            import: "./node_modules/yoastseo/build/languageProcessing/languages/en/Researcher"
          },
        },
        output: {
          path: path.resolve(__dirname, 'dist/languages'),
          // filename: "[name].js",
          filename: pathData => {
            let name = pathData.chunk.name;
            //name will be undefined for vendors
            if (name === undefined) {
              name = pathData.chunk.id;
              //id is very long by default, I chose to shorten it
              if (name.includes('modules')) {
                name = 'vendors';
              }
            }
            return `${name}.js`;
          },
          library: [ "yoast", "Researcher" ],
          libraryTarget: "self",
        },
        optimization: {
          splitChunks: {
            chunks: 'all',
            minChunks: 2,
            cacheGroups: {
              default: {
                minChunks: 2,
                priority: -20,
                reuseExistingChunk: true,
              },
              defaultVendors: {
                test: /[\\/]node_modules[\\/]/,
                priority: -10
              }
            },
          },
          moduleIds: 'named',
          chunkIds: 'named',
        },
        plugins: [
          // fix "process is not defined" error:
          new webpack.ProvidePlugin({
            process: 'process/browser',
          }),
          // new DependencyExtractionWebpackPlugin( {
          //   injectPolyfill: true,
          //   combineAssets: true,
          //   combinedOutputFile,
          //   /**
          //    * Handles requests to externals.
          //    *
          //    * @param {string} request The requested package.
          //    *
          //    * @returns {string|null} The external.
          //    */
          //   requestToExternal( request ) {
          //     if ( yoastExternals[ request ] ) {
          //       return [ "yoast", yoastExternals[ request ] ];
          //     }
          //     if ( request.startsWith( "lodash/" ) ) {
          //       return [ "lodash", request.substring( 7 ) ];
          //     }
          //     if ( request.startsWith( "lodash-es/" ) ) {
          //       return [ "lodash", request.substring( 10 ) ];
          //     }
          //     if ( request === "react-select" ) {
          //       return [ "yoast", "reactSelect" ];
          //     }
          //     if ( request === "react-select/async" ) {
          //       return [ "yoast", "reactSelectAsync" ];
          //     }
          //     if ( request.startsWith( "@yoast/externals/" ) ) {
          //       return [ "yoast", "externals", request.substring( 17 ) ];
          //     }
          //   },
          //   /**
          //    * Handles requests to externals.
          //    *
          //    * @param {string} request The requested package.
          //    *
          //    * @returns {string|null} The external.
          //    */
          //   requestToHandle( request ) {
          //     if ( yoastExternals[ request ] ) {
          //       const handle = yoastExternals[ request ].replace( /([A-Z])/g, "-$1" ).toLowerCase();
          //       return "yoast-seo-" + handle + "-package";
          //     }
          //     if ( request.startsWith( "lodash/" ) || request.startsWith( "lodash-es/" ) ) {
          //       return "lodash";
          //     }
          //     if ( request === "react-select" || request === "react-select/async" ) {
          //       return "yoast-seo-react-select";
          //     }
          //     if ( request.startsWith( "@yoast/externals/" ) ) {
          //       return "yoast-seo-externals-" + request.substring( 17 );
          //     }
          //   },
          // } ),
        ],
      },
    ]
  },
];