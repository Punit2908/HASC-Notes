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

// Ternary Operator
// const first = 3<4? "It is true":"It is false";
// console.log(first)

// Logical AND (&&) and OR (||) operators
// And (&&) - both conditions must be true
// Or (||) - at least one condition must be true

// if(3>4 && 6>5){
//   console.log("Hello World");
// }

// if(3>4 || 6>5){
//   console.log("Hello World");
// }
// if(3!=4){
//   console.log("Hello world")
// }

// Objects
// const obj = {
//   name: 'Batman',
//   age: 23,
//   isStudent: true,
//   address: {
//     city: 'Gotham',
//     state: 'NY',
//   },
// };
// console.log(obj)
// console.log(obj.address.city)
// obj.lastName = "Wayne";
// console.log(obj)
// obj.age = 24;
// console.log(obj)
// delete obj.age;
// console.log(obj)

// Object Methods
// Object.keys() - returns an array of the object's keys
// Object.values() - returns an array of the object's values
// Object.entries() - returns an array of the object's key-value pairs
// Object.assign() - copies the properties from one or more source objects to a target object
// Object.create() - creates a new object with the specified prototype object and properties
// Object.defineProperty() - defines a new property directly on an object, or modifies an existing property on an object, and returns the object
// Object.defineProperties() - defines new or modifies existing properties directly on an object, returning the object
// Object.freeze() - freezes an object: other code can't delete or change any properties
// Object.seal() - seals an object, preventing new properties from being added to it and marking all existing properties as non-configurable
// Object.preventExtensions() - prevents new properties from ever being added to an object
// Object.isFrozen() - determines whether an object was frozen
// Object.isSealed() - determines if an object is sealed
// Object.isExtensible() - determines if an object is extensible (whether it can have new properties added to it)
// Object.getPrototypeOf() - returns the prototype (i.e., the value of the internal [[Prototype]] property) of the specified object
// Object.setPrototypeOf() - sets the prototype (i.e., the internal [[Prototype]] property) of a specified object to another object or null
// Object.hasOwnProperty() - returns a boolean indicating whether the object has the specified property as its own property (as opposed to being inherited from another object)
// Object.propertyIsEnumerable() - returns a boolean indicating whether the specified property is enumerable
// Object.toLocaleString() - returns a string representing the object. This method is meant to be overridden by derived objects for locale-specific purposes
// Object.toString() - returns a string representing the object
// Object.valueOf() - returns the primitive value of the specified object

// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj));
// console.log(Object.assign({}, obj));
// console.log(Object.create(obj));
// console.log(Object.defineProperty(obj, 'name', { value: 'Batman' }));
// console.log(Object.defineProperties(obj, { name: { value: 'Batman' } }));
// console.log(Object.freeze(obj));
// console.log(Object.seal(obj));
// console.log(Object.preventExtensions(obj));
// console.log(Object.isFrozen(obj));
// console.log(Object.isSealed(obj));
// console.log(Object.isExtensible(obj));
// console.log(Object.getPrototypeOf(obj));
// console.log(Object.setPrototypeOf(obj, {}));
// console.log(obj.hasOwnProperty('name'));
// console.log(obj.propertyIsEnumerable('name'));
// console.log(obj.toLocaleString());
// console.log(obj.toString());
// console.log(obj.valueOf());

// Arrays
// const arr = [1, 2, 3, 4, 5, 6, 7, 'Hello', true, 3 > 4, null, NaN];
//array store address
// console.log(arr);
// console.log(arr.length);
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
// const arr2 = [1, 2, 3, 4, 5, 6, 7, 'Hello', true, 3 > 4, null, NaN];
// console.log(arr == arr2)

// let arr3 = arr
// arr3[2] = "Hyy"
// console.log(arr == arr3)
// console.log(arr)
// console.log(arr3)
// arr.push('String');
// console.log(arr);
// arr.pop()
// console.log(arr)
// arr.unshift("First")
// console.log(arr)
// arr.shift()
// console.log(arr)

// array methods
// push, pop, shift, unshift, splice, slice, concat, join, split, reverse, sort, filter, map, forEach, reduce, find, findIndex, some, every, includes, indexOf, lastIndexOf, length, toString, valueOf, toLocaleString

let arr = [1, 2, 3, 4, 5, 6];

// const ans = arr.forEach((item, index, array) => {
//   console.log(index, item * 2, array);
//   // return 1;
// });

// console.log(ans);

// map -> returns array
const ans = arr.map((el, idx, array) => {
  // console.log(idx, el * 2, array);
  return el * 2;
});
// const ans = arr.map((el) => el * 2);
// console.log("Map result:", ans);

const filter = arr.filter((el) => el != 2);
// console.log("Filter result:", filter);

let find = arr.find((el) => el == 3);
// console.log("Find result:", find);
// find = 4;
// console.log(arr)

let findIndex = arr.findIndex((el) => el == 3);
// console.log("Find index result:", findIndex);

// some -> ek bhi true to true return karta hai
let some = arr.some((el) => el == 1);
// console.log('Some result:', some);

// every -> ek bhi false to false return karta hai
let every = arr.every((el) => el > 2);
// console.log('Every result:', every);

let sum = arr.reduce((mul, el) => {
  return mul * el;
}, 1);
console.log('Sum result:', sum);
