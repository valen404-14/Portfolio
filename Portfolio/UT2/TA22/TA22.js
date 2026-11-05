const sizeText = document.getElementById("size")

window.addEventListener("resize", function(){
sizeText.innerText=`${window.innerHeight}*${window.innerWidth}`;
})