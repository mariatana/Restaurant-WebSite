
var character = document.getElementById("character");
var block = document.getElementById("block");

console.log("Scriptul a fost încărcat cu succes!");



function jump() {
    console.log("Click detectat!");
    
    if(character.classList != "animation")
    {
    character.classList.add("animation");
    }
setTimeout(function(){
    character.classList.remove("animation");
    
}, 500);
var checkmoarte = setInterval(function(){
    var characterTop= parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    var blockleft= parseInt(window.getComputedStyle(block).getPropertyValue("left"));
    if(blockleft<60 && blockleft >0 &&characterTop >=350)
    {
        block.style.animation="none";
        block.style.display="none";
        alert("u lose");
    }

    

},10);
}