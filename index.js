var buttons = document.getElementsByClassName("drum");

for(var i=0;i<buttons.length;i++){
    buttons[i].addEventListener("click",onClick);
}

function onClick(){
    alert("I was Clicked");
}