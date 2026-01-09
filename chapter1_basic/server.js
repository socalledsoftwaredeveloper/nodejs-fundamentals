// console.log("Hello Nodejs!");
// console.log(global);

/* CONSUMING Math js code here */
// const math = require("./d_math");
// console.log("add", math.add(6, 3));
// console.log("sub", math.sub(6, 3));
// console.log("name", math.myName);
// console.log("div", math.div(12, 4)); // will not work because, it is with exports.
// console.log("mul", math.mul(3, 5)); // not working

const { add, sub, myName } = require("./d_math.js"); // we can also destructure it
console.log(add(4, 3));
console.log(sub(12, 3));
console.log("myName", myName);

// const { div, mul } = require("./d_math.js");
// console.log("div", div(12, 4)); // will not work because, it is with exports - ES module
// console.log("mul", mul(3, 5)); // not working because, it is with exports - ES module

// const num = require("./d_math");
// console.log("div", num.div(12, 4)); // will not work because, it is with exports.
// console.log("mul", num.mul(3, 5)); // not working because, it is with exports - ES module
