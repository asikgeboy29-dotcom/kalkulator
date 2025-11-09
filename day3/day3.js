const display =dokument.getElementById('display')

function ncut(value){
    display.value += value;
}

function clear(){
    display.value="";
}

function del(){
    display.value = display.value.slice (0,-1)
}

function hasil(){
    try{
        display.value = eval(display.value)
    }
    catch{
        display.value ="error"
    }
}