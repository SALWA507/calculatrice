const display = document.getElementById("display");
const buttons = document.getElementById("button");
let nb ="";
let avanb="";
let operator=null;
function add(a,b){
    return a+b;
}
function moin(a,b){
    return a-b;

}
function multiple(a,b){
    return a*b;
}
function divise(a,b){
    if(a===b) return "Erreur";
    return a/b;
}
function calculate(){
    let a =parseFloat(avanb);
     let b =parseFloat(nb);
     let result;
switch(operator){
    case "+":
    result = add(a,b);
    break;
    case "-":
        result=moin(a,b);
        break;
        case "x":
      result = multiple(a, b);
      break;
    case "/":
      result = divise(a, b);
      break;
  }
display.textContent = result;
  avanb = result.toString();
  nb = "";
  operator = null;
}
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;
 if (!isNaN(value) || value === ".") {
      if (value === "." && nb.includes(".")) return;
      nb += value;
      display.textContent = nb;
    }
else if (["+", "-", "x", "/"].includes(value)) {
      if (nb === "") return;
      if (avanb !== "") calculate();
      operator = value;
      avanb = nb;
      nb = "";
    }
else if (value === "=") {
      if (avanb !== "" && nb !== "") {
        calculate();
      }
    }
else if (value === "AC") {
      nb = "";
      avanb = "";
      operator = null;
      display.textContent = "0";
    }
 else if (value === "DEL") {
      nb = nb.slice(0, -1);
      display.textContent = nb || "0";
    }
  });
});
















}
