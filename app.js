let display = document.getElementById("display")
let count = ""

function updatedisplay(){
    display.innerText = count
}
updatedisplay()

function allclear(){
    count = ""
    updatedisplay()
}

function backspace(){
  count = count.slice(0,-1)
    updatedisplay()
}



function divide(){
    count += "/"
    updatedisplay()
}

function multiply(){
    count += "*"
    updatedisplay()
}

function sub(){
    count += "-"
    updatedisplay()
}
function add(){
    count += "+"
    updatedisplay()
}

function seven(){ count += "7"; updatedisplay() }
function eight(){ count += "8"; updatedisplay() }
function nine(){ count += "9"; updatedisplay() }
function four(){ count += "4"; updatedisplay() }
function five(){ count += "5"; updatedisplay() }
function six(){ count += "6"; updatedisplay() }
function three(){ count += "3"; updatedisplay() }
function two(){ count += "2"; updatedisplay() }
function one(){ count += "1"; updatedisplay() }
function zero(){ count += "0"; updatedisplay() }

function equalsto(){
    toparea.innerText = count;   
    count = eval(count);         
    updatedisplay();             
}

function dot(){
    count += "."
    updatedisplay()
}

var toparea = document.querySelector("p")
