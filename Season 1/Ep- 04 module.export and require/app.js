require("./xyz")//one module into another module

//import {x, calculatesum} from "./sum.js"
// const {x, calculatesum} = require("./calculate/sum")
// const calculatemultiply = require("./calculate/multiply")

//const {calculatesum, calculatemultiply} = require("./calculate/index")
const {calculatesum, calculatemultiply} = require("./calculate")
const data  = require("./data.json")

console.log(JSON.stringify(data));

var name = "namaste nodejs"

z = 30//noe error will be given because we are using cjs as it is non-strict mode

var a = 10

var b = 20

calculatesum(a, b);
calculatemultiply(a, b);

console.log(globalThis === global);

//console.log(x);