var buttons = document.getElementsByClassName("drum");

for(var i=0;i<buttons.length;i++){
    buttons[i].addEventListener("click",onClick);
}

function onClick(){
    var audio = new Audio('sounds/tom-1.mp3');
    audio.play();
    this.classList.toggle("clicked");
}