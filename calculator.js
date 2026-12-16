const  display = document.getElementById("display")
const file = document.getElementById("money");
file.style.display="none";
function opera1(){
    display.value += "+"
}
function opera2(){
    display.value += "-"
}
function opera3(){
    display.value+= "*"
}
function opera4(){
    display.value+= "÷"
}
function number1(){
    display.value+= 1
}

function number2(){
    display.value+= 2
}
function number3(){
    display.value+= 3
}
function number4(){
    display.value+= 4
}
function number5(){
    display.value+= 5
}
function number6(){
    display.value+= 6
}
function number7(){
    display.value+= 7
}
function number8(){
    display.value+= 8
}
function number9(){
    display.value+= 9
}
function number10(){
     display.value = display.value.slice(0, -1);
}
function number11(){
    display.value+= 0
}
function number12(){
    display.value = eval(display.value)
}
function showFile(){
    document.getElementById("money").style.display="inline-block"
    display.style.display="none"
}
function hideFile(){
    document.getElementById("money").style.display="none"
    display.style.display="block"
}