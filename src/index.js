import "./css/style.css";
import Post from "./post.js";
import jsonData from "./assets/data.json";
import logo from "./assets/icon-square-big.png";
import xmlData from "./assets/data.xml";
import csvData from "./assets/data.csv";

const post = new Post("Webpack Post Title!", logo);

console.log("Post to string:", post.toString());

console.log(jsonData);
console.log(xmlData);
console.log(csvData);
