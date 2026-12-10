const sum = require("./Math.js").sum;
const divide = require("./Math.js").divide;
const multiply = require("./Math.js").multiply;
const substract = require("./Math.js").substract;
console.log(sum(2, 3));
console.log(divide(2, 3));
console.log(multiply(2, 3));
console.log(substract(2, 3));

const asd = "12+32+32";
console.log(eval(asd));

const add = (a, b) => a + b;
console.log(add(2, 3));