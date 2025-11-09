const display= document.getElementById('display');
function bersih(){
    display.value="";
}
function del(){
    display.value =display.value.slice (0,-1);
}
function pencet(value){
    display.value += value;
}

function jumlah(){
    try{
        display.value =eval(display.value)
    }
    catch{
        display.value ="eror"
    }
}