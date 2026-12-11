// GCD -> hcf
// a -> big number
// b -> small number
function gcd(a,b){
  while(b>0){
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

console.log(gcd(12, 8));

//LCM 
function lcm (a,b){
  return Math.abs(a*b)/gcd(a,b);
}

console.log(lcm(12, 8));

// Rotate a string by k 
function rotateStringLeft(s,k){
  let ans = "";
  for(let i=k; i<s.length; i++){
    ans+=s[i];
  }
  for(let i=0; i<k; i++){
    ans+=s[i]
  }
  return ans;
}
console.log(rotateStringLeft("Vanshika",3))




