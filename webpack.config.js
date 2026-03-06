const path = require('path');

const webpack = require('webpack');

module.exports = (env) => {
  return [
    {
      entry: {
        app: './lib/index.js',
        yoast_worker: './lib/yoast_worker.js',
      },
      output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        // Use chunk name from webpackChunkName magic comment (e.g., "lang-de")
        chunkFilename: (pathData) => {
          const name = pathData.chunk.name || pathData.chunk.id;
          // Shorten long auto-generated names
          if (name.includes('node_modules_yoastseo')) {
            // Extract language code from path
            const match = name.match(/languages_([a-z_]+)_Researcher/i);
            if (match) {
              return `lang-${match[1]}.js`;
            }
          }
          return '[name].js';
        },
        // IMPORTANT: Set this to your Drupal module's JS path
        // Or use 'auto' and ensure all dist files are in the same folder
        publicPath: 'auto',
        clean: true,
      },
      optimization: {
        splitChunks: {
          chunks: 'async',
          minSize: 0,
          cacheGroups: {
            defaultVendors: {
              test: /[\\/]node_modules[\\/]/,
              priority: -10,
              reuseExistingChunk: true,
            },
          },
        },
        moduleIds: 'named',
        chunkIds: 'named',
      },
      module: {
        rules: [
          {
            test: /\.js$/,
            exclude: /node_modules/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: ['@babel/preset-env'],
              },
            },
          },
          {
            test: /\.json$/,
            type: 'javascript/auto',
            use: 'json-loader',
          },
        ],
      },
      plugins: [
        new webpack.ProvidePlugin({
          process: 'process/browser',
        }),
      ],
    },
  ];
};
