let screen = document.getElementById('screen');
function appendValue(val){
    if (screen.textContent ==="0")
    screen.textContent="";
        screen.textContent += val;
}
function clearScreen(){
    screen.textContent="0";
}
function backspace(){
    screen.textContent = screen.textContent.slice(0,-1)||"0";
}
function calculate(){
    try{
        screen.textContent=eval(screen.textContent);
    }
    catch{
        screen.textContent="Erreur"
    }
}