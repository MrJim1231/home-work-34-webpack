import "./css/style.css";
import Post from "./post.js";
import jsonData from "./assets/data.json";
import logo from "./assets/icon-square-big.png";

console.log(logo);

const post = new Post("Webpack Post Title!");

console.log("Post to string:", post.toString());

console.log(jsonData);
