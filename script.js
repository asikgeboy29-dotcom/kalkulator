const display = document.getElementById("display");

function pencet(value) {
  display.value += value;
}

function menghapus() {
  display.value = "";
}

function menjumlahkan() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}
