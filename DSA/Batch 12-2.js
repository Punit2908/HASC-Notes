//Basic dsa -> data stucture and algorithms
// Array, sets, maps, linked list, stacks, queues, trees, graphs, vectors
//time complexity, space complexity
// time complexity -> loops and functions (recursion) -> O(1), O(log n) ,O(n), O(n^2), O(n^3), O(2^n), O(n!)
// O(1) -> 0.00018 sec
// space complexity -> O(1), O(n), O(n^2), O(n^3), O(2^n), O(n!)

// sum of array
function sumOfArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
//Time complexity -> O(n)
//Space complexity -> O(1)
// console.log(sumOfArray([1,2,3,4,5,6]))

// maximun in array
function maxInArray(arr) {
  // let max = arr[0];
  // for (let i = 1; i < arr.length; i++) {
  //   if (arr[i] > max) {
  //     max = arr[i];
  //   }
  // }
  let max = Math.max(...arr);
  return max;
}
//Time complexity -> O(n)
//Space complexity -> O(1)
// console.log(maxInArray([1,2,8,4,5,6]))

//Minimun in array
function minInArray(arr) {
  // let min = arr[0];
  // for (let i = 1; i < arr.length; i++) {
  //   if (arr[i] < min) {
  //     min = arr[i];
  //   }
  // }
  let min = Math.min(...arr);
  return min;
}
//Time complexity -> O(n)
//Space complexity -> O(1)
// console.log(minInArray([1,2,8,4,5,6]))

// sum of all even numbers in an array
function sumOfEven(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      // sum += arr[i]
      sum = sum + arr[i];
    }
  }
  return sum;
}
//Time complexity -> O(n)
//Space complexity -> O(1)
// console.log(sumOfEven([1, 2, 3, 4, 5, 6]));

// sum of all odd numbers in an array
function sumOfOdd(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      // sum += arr[i]
      sum = sum + arr[i];
    }
  }
  return sum;
}
//Time complexity -> O(n)
//Space complexity -> O(1)
// console.log(sumOfOdd([1, 2, 3, 4, 5, 6]));

// Reverse an array
function reverseArray(arr) {
  // let newarr = []
  // for(let i = arr.length-1; i >= 0; i--){
  //   newarr.push(arr[i])
  // }
  // return newarr
  let j = arr.length - 1;
  for (let i = 0; i < j; i++) {
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    j--;
  }
  return arr;
}
//Time complexity -> O(n/2)
//Space complexity -> O(1)
// console.log(reverseArray([1,2,3,4,5,6]))

// Check if an array is sorted
function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
}
//Time complexity -> O(n)
//Space complexity -> O(1)
// console.log(isSorted([1,2,3,4,5,6]))

//Reverse of a number
function reverseNumber(num) {
  let ans = 0;
  while (num > 0) {
    let rem = num % 10;
    ans = ans * 10 + rem;
    num = Math.floor(num / 10);
  }
  return ans;
}
// console.log(reverseNumber(4321))
//  time complexity -> O(n) where n is length of number
// space complexity -> O(1)

//Palindrome number
function numberIsPalindrome(num) {
  let rev = reverseNumber(num);
  if (rev == num) {
    return true;
  }
  return false;
}
// console.log(numberIsPalindrome(121))
//  time complexity -> O(n) where n is length of number
// space complexity -> O(1)

function isPalindrome(str) {
  let j = str.length - 1;
  for (let i = 0; i < j; i++) {
    if (str[i] != str[j]) {
      return false;
    }
    j--;
  }
  return true;
}
// console.log(isPalindrome('naman'));
// Converting a number to string
// let num = 110
// let num1 = num + ""
// console.log(typeof num1)

function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
// console.log(gcd(20, 18));
// time complexity -> O(log(min(a,b)))
// space complexity -> O(1)

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
// console.log(lcm(12, 18));
// time complexity -> O(log(min(a,b)))
// space complexity -> O(1)

//Longest comman prefix
function longestCommonPrefix(arr) {
  let ans = '';
  let word = arr[0];
  let i = 0;
  while (i < word.length) {
    let letter = word[i];
    if (letter == undefined) {
      return ans;
    }
    for (let j = 1; j < arr.length; j++) {
      if (arr[j][i] != letter) {
        return ans;
      }
    }
    ans += letter;
    i++;
  }
  return ans;
}
// console.log(longestCommonPrefix(['Subham', 'Sujal', 'Suman']));

//isomorphic strings
function isIsomorphic(s, t) {
  if (s.length !== t.length) {
    return false;
  }
  let diff = s.charCodeAt(0) - t.charCodeAt(0);
  for (let i = 1; i < s.length; i++) {
    if (s.charCodeAt(i) - t.charCodeAt(i) !== diff) {
      return false;
    }
  }
  return true;
}
// console.log(isIsomorphic('ehh', 'add'));

// Rotate a string by k to left
function rotateString(s, k) {
  let ans = '';
  for (let i = k; i < s.length; i++) {
    ans += s[i];
  }
  for (let i = 0; i < k; i++) {
    ans += s[i];
  }
  return ans;
}
// console.log(rotateString('abcdefg', 2));
function rotateStringRight(s, k) {
  let ans = '';
  for (let i = s.length - k; i < s.length; i++) {
    ans += s[i];
  }
  for (let i = 0; i < s.length - k; i++) {
    ans += s[i];
  }
  return ans;
}
// console.log(rotateStringRight('abcdefg', 2));

// AnaragramString
function isAnagram(s, t) {
  if (s.length !== t.length) {
    return false;
  }
  // let freq = {};
  // for(let i = 0; i < s.length; i++){
  //   freq[s[i]] = (freq[s[i]] || 0) + 1;
  // }
  // for(let i = 0; i < t.length; i++){
  //   if(!freq[t[i]]){
  //     return false;
  //   }
  //   freq[t[i]]--;
  // }
  // return true;
  return s.split('').sort().join('') === t.split('').sort().join('');
}
// console.log(isAnagram('anagram', 'nagaram'));

// linear search
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return { index: i, value: arr[i] };
    }
  }
  return 'Element not found';
}
// console.log(linearSearch([1, 2, 3, 4, 5], 6));

// [1,2,4,1,1,1,3,4,1,1,3]
//Max consicutive ones
function maxOnes(arr) {
  let count = 0,
    max = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == 1) {
      count++;
      max = Math.max(count, max);
    } else {
      count = 0;
    }
  }
  return max;
}
// console.log(maxOnes([1,2,4,1,1,1,3,4,1,1,3]))

//Move all zeroes to end
function moveZeroesToEnd(arr) {
  let j = 1;
  for (let i = 0; i < arr.length; i++) {
    if (j > arr.length - 1) {
      return arr;
    }
    if (arr[i] == 0) {
      if (arr[j] != 0) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
      } else {
        i--;
      }
    }
    j++;
  }
  return arr;
}
console.log(moveZeroesToEnd([1, 2, 0, 0, 2, 3, 0, 0, 3]));
