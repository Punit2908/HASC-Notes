//  var, let, const -> keywords
// var a = 10;
// console.log(a);
// a = 20;
// console.log(a);

// let a = 10;
// console.log(a);

// // a = 11
// const b = 11;
// // b = 12;
// console.log(b);

// datatypes -> primitive and non-primitive
// primitive -> number, strings, boolean, null, undefined, NaN, infinity
// let str = 'Sumit'
// let a = 10;
// let str = `Sumit ${a}`
// console.log(str)
// console.log(typeof str)

//boolean
// let bool = true;
// let bool = 30==10
// console.log(bool);
// console.log(typeof bool);

//null
// let n = null;
// console.log(n);
// console.log(typeof n);

//undefined
// let a;  //-> declared but not initialized
// // a = 10 -> initialized
// console.log(a);
// console.log(typeof a);

// NaN -> Not a Number
// let nan = 0/0;
// console.log(nan);
// console.log(typeof nan);
// let str = nan + ""
// console.log(str, typeof str)
// infinity
// let inf = 10/0;
// console.log(inf);
// console.log(typeof inf);

// bigint
// let big = 1000000000000000000000n;
// console.log(big);
// console.log(typeof big);

// symbol
// let sym = Symbol('key1');
// console.log(sym);
// console.log(typeof sym);

// string to number
// let a = '12a12bc';
// // let str = Number(a);
// let str = parseInt(a)
// console.log(str, typeof str);

// number to string
// let a = 123;
// let str = String(a);
// console.log(str, typeof str);

// Strings
// const str = 'I am Sumit';
// // I am Sumit
// // 0123456789
// console.log(str[7]);
// console.log(str.length);

// // methods on string
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.at(7));
// console.log(str.charAt(7));
// console.log(str.charCodeAt(0));
// console.log(str.concat(' I am a student in cywda'));
// console.log(str.startsWith('I am'));
// console.log(str.endsWith('sumit')); // s small hai toh false dega
// console.log(str.indexOf('Sumit'));
// console.log(str.lastIndexOf('m'));
// console.log(str.repeat(3));
// // console.log(str.replace("Sumit","Sahil"))
// console.log(str.replace('m', 'h'));
// console.log(str.replaceAll('m', 'h'));
// console.log(str.includes('Sumit'));
// console.log(str.slice(4,8))
// console.log(str.trim())
// console.log(str.split(""))

// Maths in JS
// console.log(Math.PI)

// console.log(Math.max(1,2,3,4,5,6,7,8))
// console.log(Math.min(1,2,3,4,5,5))

// power of a number
// console.log(Math.pow(4,4))
// console.log(Math.sqrt(15))

// Rounding off a number
// console.log(Math.round(10.51))
// console.log(Math.floor(10.1));
// console.log(Math.ceil(10.0001))

//Random number
// console.log(Math.random())

//Number in range 10-20
// console.log(Math.floor(Math.random()*11)+10)
// console.log(Math.ceil(Math.random()*11)+9)
// console.log(Math.round(Math.random()*10)+10)