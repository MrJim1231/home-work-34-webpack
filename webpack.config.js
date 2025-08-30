import path from "path";

export default {
  mode: "development",
  entry: {
    main: "./src/index.js",
    stat: "./src/statistics.js",
  },
  output: {
    path: path.resolve("dist"),
    filename: "[name].bundle.js",
    // clean: true,
  },
};
