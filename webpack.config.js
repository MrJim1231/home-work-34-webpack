import path from "path";

export default {
  entry: "./src/index.js", // входной файл
  output: {
    filename: "bundle.js", // собранный файл
    path: path.resolve("dist"), // куда положить
    clean: true, // очищает dist перед сборкой
  },
  mode: "development", // или "production"
};
