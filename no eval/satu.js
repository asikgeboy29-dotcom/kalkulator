const display = document.getElementById("display");

function pencet(input){
  display.value += input;
}

function bersih(){
  display.value = "";
}

function jumlah(){
  let ekspresi = display.value;
  let token = ekspresi.match(/(\d+\.?|[+\-*/])/g)
  if(!token) return display.value = "error";
  display.value = hitung(token)
}

 function hitung(token) {
  // Hitung * dan /
  for (let i = 0; i < token.length; i++) {
    if (token[i] === "*" || token[i] === "/") {
      let a = +token[i - 1], b = +token[i + 1];
      let ekspresi = token[i] === "*" ? a * b : (b ? a / b : NaN);     
      token.splice(i - 1, 3, ekspresi);
      i--;

    }
  }

  // Hitung + dan -
  return token.reduce((acc, val, i) => {
    if (val === "+") return acc + +token[i + 1];
    if (val === "-") return acc - +token[i + 1];
    return acc;
  }, +token[0]);
}