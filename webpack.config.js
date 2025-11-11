const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";
  // the argv.mode is specify in package.json with "webpack --mode production"
  const port = parseInt(argv.port) || 3001;

  return {
    entry: "./src/index.tsx",
    output: {
      path: path.resolve(__dirname, "dist"),
       // { "serve": "serve dist/ -p 3010" } => server react static asset in port 3010
      filename: isProduction ? "[name].[contenthash].js" : "[name].js",
      clean: true,
      publicPath: "/",
    },
    resolve: {
      extensions: [".tsx", ".ts", ".js", ".jsx"],
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: {
            loader: "ts-loader",
            options: {
              configFile: "tsconfig.webpack.json",
              transpileOnly: true,
            },
          },
          exclude: [/node_modules/, /__tests__/, /\.(test|spec)\.(ts|tsx)$/],
        },
        {
          test: /\.css$/i,
          use: ["style-loader", "css-loader"],
          exclude: [/node_modules/],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif)$/i,
          type: "asset/resource",
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: "asset/resource",
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./public/index.html",
        favicon: "./public/favicon.ico",
      }),
    ],
    devServer: {
      static: {
        directory: path.join(__dirname, "public"),
      },
      port: port,
      hot: true,
      open: true,
      historyApiFallback: true,
    },
    devtool: isProduction ? "source-map" : "eval-source-map",
    optimization: {
      splitChunks: {
        chunks: "all",
      },
    },
  };
};
