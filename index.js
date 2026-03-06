var buttons = document.getElementsByClassName("drum");

document.addEventListener("keydown",onPress);

for(var i=0;i<buttons.length;i++){
    buttons[i].addEventListener("click",onClick);
}

function onClick(){
    //console.log(Event);
    var key = this.innerHTML;

    switch (key){
        case "w":
            var audio = new Audio("sounds/crash.mp3");
            audio.play();
            break;
        case "a":
            var audio = new Audio("sounds/tom-4.mp3");
            audio.play();
            break;
        case "s":
            var audio = new Audio("sounds/tom-1.mp3");
            audio.play();
            break;
        case "d":
            var audio = new Audio("sounds/kick-bass.mp3");
            audio.play();
            break;
        case "j":
            var audio = new Audio("sounds/tom-2.mp3");
            audio.play();
            break;
        case "k":
            var audio = new Audio("sounds/tom-3.mp3");
            audio.play();
            break;
        case "l":
            var audio = new Audio("sounds/snare.mp3");
            audio.play();
            break;
        default:
            console.log(key);
    }
    animation(key);
}

function onPress(event){
    var key = event.key;
    switch (key){
        case "w":
            var audio = new Audio("sounds/crash.mp3");
            audio.play();
            break;
        case "a":
            var audio = new Audio("sounds/tom-4.mp3");
            audio.play();
            break;
        case "s":
            var audio = new Audio("sounds/tom-1.mp3");
            audio.play();
            break;
        case "d":
            var audio = new Audio("sounds/kick-bass.mp3");
            audio.play();
            break;
        case "j":
            var audio = new Audio("sounds/tom-2.mp3");
            audio.play();
            break;
        case "k":
            var audio = new Audio("sounds/tom-3.mp3");
            audio.play();
            break;
        case "l":
            var audio = new Audio("sounds/snare.mp3");
            audio.play();
            break;
        default:
            console.log(key);
    }
    animation(key);
}

function animation(key){
    var element= document.getElementsByClassName(key)[0];
    element.classList.toggle("pressed");
    
    setTimeout(function (){
        element.classList.toggle("pressed");
    }, 100);
}