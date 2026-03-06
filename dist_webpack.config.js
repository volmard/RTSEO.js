const path = require('path');

const webpack = require('webpack');

module.exports = (env) => {
  return [
    {
      entry: {
        app: {
          import: ['./lib/index.js'],
        },
      },
      output: {
        path: path.resolve(__dirname, 'dist'),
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
        chunkFilename: '[name].js',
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
        // rules: [
          // {
          //   test: /\.json$/,
          //   use: 'json-loader',
          //   type: 'javascript/auto', // This line is necessary for Webpack 4 and later
          // },
        //   {
        //     test: /.*\.(js)$/i,
        //     use: [
        //       {
        //         loader: 'file-loader',
        //         options: {
        //           name: '/[name].js',
        //         }
        //       },
        //     ]
        //   }
        // ]
      },
      plugins: [
        // fix "process is not defined" error:
        new webpack.ProvidePlugin({
          process: 'process/browser',
        }),
      ],
    },
  ];
};
