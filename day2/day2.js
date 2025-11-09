const display = document.getElementById('display')

function pencut(value){
    display.value += value;
}
function sisi(){
    display.value ="";
}
function del(){
    display.value = display.value.slice (0,-1)
}
function hasil (){
    try{
        display.value=eval(display.value)
    } catch{
        display.value = "error";
        
    }
}