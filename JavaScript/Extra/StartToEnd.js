//  let, const , var
// var a = 10;
// var a = 20;
// let b = 10;
// let b = 20; // Error: Cannot redeclare block-scoped variable 'b'
// {
//   let b = 20;
//   console.log(b)
// }
// console.log(b)

// var a = 10;
// {
//   var a = 20;
//   console.log(a)
// }
// console.log(a) var doesn't follow block scope

//datatypes -> primitive and non-primitive
//primitive -> number, string, boolean, undefined, null, symbol, bigint
//non-primitive -> object, array, function
// let str = 'Pawan Kumar';
// console.log(typeof str);
// console.log(str.length);
// console.log(str[0]);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.at(3));
// console.log(str.at(-1));
// console.log(str.indexOf('q'));
// console.log(str.lastIndexOf('a'));
// console.log(str.includes('k')); //case-sensitive
// console.log(str.repeat(4));
// console.log(str.trim());
// console.log(str.concat(' I am from HASC'));
// console.log(str.slice(1,4));
// console.log(str.split(""))

//booleans
// let bool = 4>2>0;
// let bool = 2==3; //false
// console.log(bool);
// console.log(typeof bool);

//null
// let nullVar = null;
// console.log(nullVar);
// console.log(typeof nullVar);

//undefined
// let undefinedVar;
// console.log(undefinedVar);
// console.log(typeof undefinedVar);

//NaN
// let nanVar = 0/0;
// console.log(nanVar);
// console.log(typeof nanVar);

//Infinity
// let infVar = 1/0;
// console.log(infVar);
// console.log(typeof infVar);

//BigInt
// let bigIntVar = 1234567890123456789012345678901234567890n;
// console.log(bigIntVar);
// console.log(typeof bigIntVar);

//Symbol
// let symbolVar = Symbol('description');
// console.log(symbolVar);
// console.log(typeof symbolVar);

// strings ko kisi bhi cheez se add krege toh string hi aayegi
// let str = "" + 0/0;
// console.log(str);
// console.log(typeof str);

//comparision operators
// ==, ===, !=, !==, >, <, >=, <=
// == checks only value
// === checks value and type
// != checks only value
// !== checks value and type
// >, <, >=, <= checks only value

//Math library
//Math.random() - returns a random number between 0 and 1
//Math.floor() - returns the largest integer less than or equal to a given number
//Math.ceil() - returns the smallest integer greater than or equal to a given number
//Math.round() - returns the value of a number rounded to the nearest integer
//Math.abs() - returns the absolute value of a number
//Math.pow() - returns the base to the exponent power
//Math.sqrt() - returns the square root of a number
//Math.min() - returns the smallest of zero or more numbers
//Math.max() - returns the largest of zero or more numbers

// const randomNumber = Math.random()*10;
// console.log(Math.ceil(randomNumber));
//random number 96-98
// const floorNum = Math.floor(Math.random()*3)+96;
// console.log(floorNum);
// const ceilNum = Math.ceil(Math.random()*3)+95;
// console.log(ceilNum);
// const roundNum = Math.round(Math.random()*2)+96;
// console.log(roundNum);

// console.log(Math.PI)
// console.log(Math.E);
//Power of any number
// console.log(Math.pow(8,6))
// Square root of any number
// console.log(Math.sqrt(4))
// Square root of any number
// console.log(Math.sqrt(16))
// Square root of any number
// console.log(Math.sqrt(25))
// Square root of any number
// console.log(Math.sqrt(36))
// Square root of any number
// console.log(Math.sqrt(49))
// Square root of any number
// console.log(Math.sqrt(64))
// Square root of any number
// console.log(Math.sqrt(81))
// Square root of any number
// console.log(Math.sqrt(100))

//Min and Max
// console.log(Math.min(1,2,3,4,5))
// console.log(Math.max(1,2,3,4,5))

//Absolute value
// console.log(Math.abs(-5))
// console.log(Math.abs(5))

//switch case
// switch (false) {
//   case 4 > 2:
//     console.log('True statement');
//     break;
//   case 3 > 1:
//     console.log('Second true statement');
//     break;
//   default:
//     console.log('default statement');
//     break;
// }

