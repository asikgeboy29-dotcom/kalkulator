const display = document.getElementById('display');

function pencet (value){
  display.value +=value;
}
function hapus(){
  display.value ="";
}

function del(){
  display.value = display.value.slice(0,-1);
}

function jumlah(){
  try {
    display.value = eval(display.value);
  }catch{
    display.value ="eror"
  }
}