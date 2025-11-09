const display =document.getElementById('display');

function pencet(value){
    display.value += value ;
}

function del(){
    display.value = display.value.slice (0,-1);
}

function bersih(){
    display.value ="";
}

function jumlah(){
    try{
    display.value =eval(display.value)
    }catch{
        display.value="error"
    }
    
}