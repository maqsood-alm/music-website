let box = document.getElementById("box");
let position = 0;

function moveBox(){

position++;

box.style.left = position + "px";

if(position < 300){
requestAnimationFrame(moveBox);
}

}

moveBox();