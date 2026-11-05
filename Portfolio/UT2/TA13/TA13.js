const text= document.getElementById("toChange");
const button = document.querySelector("button");

button.addEventListener("click", function () {
    if(text.innerHTML==="Texto original"){
        text.innerHTML = "Texto cambiado";
    }
    else{
        text.innerHTML = "Texto original";
    }
});