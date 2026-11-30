let result = document.querySelector("#result");
function calculateInterest() {
  let p = Number(document.querySelector("#principal").value);
  let r = Number(document.querySelector("#rate").value);
  let t = Number(document.querySelector("#time").value);

  let si = p*r*t/100;
  if(p && r && t){
    result.innerHTML = `<h2>Your total interest is ${si} and total amount is ${p+si}</h2>`
  }else{
    alert("Fill all the fields");
  }
}

let button = document.querySelector("button");
button.addEventListener("click", (e)=>{
  e.preventDefault();
  calculateInterest();
})