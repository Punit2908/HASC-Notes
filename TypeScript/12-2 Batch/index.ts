// let a: number = 10;
// console.log(a)

let str1: string = 'Hello';
// console.log(str1)

let arr2: number[] = [1, 2, 3, 4, 5, 6];
let obj3: { name: string; age: number } = {
  name: 'Batman',
  age: 35,
};

// function newFunction(): never {
//   console.log('Hello');
//   // throw new Error("File not found")
//   while(true){}
// }
// newFunction()

// const sum = (a: number, b: number): number => {
//   return a + b;
// }
// sum(10, 20)

// type -> allias
type User4 = {
  name: string;
  readonly age?: number;
};

const obj4: User4 = {
  name: 'Batman',
  age: 35,
};
const obj5: User4 = {
  name: 'Superman',
};
// obj5.age = 20
