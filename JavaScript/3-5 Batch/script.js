// let a = 10;
// let b = 11;
// let c = a+b;
// // console.log(c)
// const x = 10;
// a = 11
// // console.log(a)

// let str = "Hello I am Mayank";
// // M->0  a->1  y->2  a->3  n->4  k->5  // index
// // str[3]
// // console.log(str.length)
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.at(3));
// console.log(str.charAt(3));
// console.log(str.charCodeAt(3));
// console.log(str.concat(" I am from cyber Security..."));
// // let str2 = str.concat(" I am from cyber Security...")
// // console.log(str2)
// console.log(str.endsWith("m"));
// console.log(str.startsWith("M"));
// console.log(str.includes("Y"));
// console.log(str.indexOf("a"));
// console.log(str.lastIndexOf("a"));
// console.log(str.repeat(2));
// console.log(str.replace("a", "k"));
// console.log(str.replaceAll("a", "k"));
// console.log(str.slice(1, 5));
// console.log(str.split("a"));

// let str = "Hello I am Mayank";
// let str2 = "Hello I am Mayank";
// console.log(str+" "+str2)

// let num = 10;
// let bool = true
// let str = bool + "";
// console.log(str, typeof str, typeof bool)

//booleans
//true or false

// let bool = 10>5>0; // 10>5 -> true -> 1 // 1>0 -> true
// console.log(bool, typeof bool)

// let a;
// console.log(a)

// let a = null;
// console.log(a, typeof a)

// let a = 0/0;
// console.log(a, typeof a)

// let a = -1/0;
// console.log(a, typeof a)

// Maths in js
// console.log(Math.PI)
// Math.PI = 2;
// console.log(Math.PI)

// console.log(Math.max(1,2,3,4,5))
// console.log(Math.min(1,2,3,4,5))
// let str = "Mayank"
// console.log(...str)
// let arr = [1,2,3,4,5,6,7,8]
// console.log(Math.max(...arr))

// console.log(Math.pow(2,3))
// console.log(Math.sqrt(16))

// console.log(Math.floor(-3.8))
//Math floor hamesha choti value dega
//Math ceil hamesha badi value dega
// console.log(Math.ceil(-3.2))

//Math round
// console.log(Math.round(3.5))
// console.log(Math.round(3.4))
// console.log(Math.round(3.6))
// console.log(Math.round(-3.5))
// console.log(Math.round(-3.4))
// console.log(Math.round(-3.6))

//Math random
// console.log(Math.floor(Math.random()*10))  //0-9
// console.log(Math.ceil(Math.random()*10))  //1-10
//10-15
// console.log(Math.floor(Math.random()*6)+10)
// console.log(Math.ceil(Math.random()*6)+9)
// console.log(Math.round(Math.random()*5)+10)

//17-23


// Conditional statements
// if - else
// if(condition) {//statement}
//else -> jab if nhi chalta

// truthy value and falsy value
// falsy -> 0, "", false, null , undefined , NaN
// let age = 15
// if(age>17){
//   console.log("You are an adult")
// }else{
//   console.log("You are not an adult")
// }
// console.log("Hello")

// nested if-else
// if(1>2){
//   if(1>2){
//     console.log("Hello")
//   }else{
//     console.log("Not hello")
//   }
// }else{
//   console.log("a>b")
// }

// let grade = 15;
// if(grade > 90){
//   console.log("A+ Grade")
// }else if(grade > 60){
//   console.log("B Grade")
// }else if(grade > 40){
//   console.log("A Grade")
// }else{
//   console.log("Fail")
// }

// let a = parseInt(prompt("Enter a number:"))
// console.log(a)
let userChoice = prompt("Enter your choice: (rock, paper, scissors)");

let computerChoice = Math.floor(Math.random() * 3);
if(computerChoice === 0){
    computerChoice = "Rock"
}else if(computerChoice === 1){
    computerChoice = "Paper"
}else{
    computerChoice = "Scissors"
}


if(userChoice == "Rock" || userChoice == "rock" || userChoice =="ROCK"){
  if(computerChoice == "Rock"){
    console.log("Draw")
  }else if(computerChoice == "Scissors"){
    console.log("You win")
  }else{
    console.log("You Loose")
  }
}else if(userChoice == "Paper" || userChoice == "paper" || userChoice == "PAPER"){
  if(computerChoice == "Paper"){
    console.log(Draw)
  }else if(computerChoice == "Rock"){
    console.log("You win")
  }else{
    console.log("You loose")
  }
}else if(userChoice == "Scissors" || userChoice == "scissors" || userChoice == "SCISSORS"){
    if(computerChoice == "Scissors"){
      console.log("Draw")
    }else if( computerChoice == "Paper"){
      console.log("You win")
    }else{
      console.log("You loose")
    }
}else{
  alert("Invalid choice")
}
