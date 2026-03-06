const path = require('path');
const { readdirSync } = require( "fs" );
// const { join, resolve } = require( "path" );

const webpack = require('webpack');
const paths = require('./wordpress-seo-trunk/config/webpack/paths');
// const { yoastExternals } = require('./wordpress-seo-trunk/config/webpack/externals');
// const DependencyExtractionWebpackPlugin = require( "@wordpress/dependency-extraction-webpack-plugin" );

var config = {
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
  // TODO: Add common Configuration
  module: {},
};

const fooConfig = Object.assign({}, config, {
  name: "a",
  entry: {
    app: {
      import: ['./lib/index.js'],
    },
  },
  output: {
    path: path.resolve(__dirname, 'dist/languages'),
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
    library: [ "yoast", ],
    libraryTarget: "window",
  },
});
const barConfig = Object.assign({}, config,{
  name: "b",
  entry: {
    lang: {
      import: "./node_modules/yoastseo/build/languageProcessing/languages/en/Researcher"
    },
  },
  output: {
    path: path.resolve(__dirname, 'dist/languages'),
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
});

// Return Array of Configurations
module.exports = [
  fooConfig, barConfig,
];