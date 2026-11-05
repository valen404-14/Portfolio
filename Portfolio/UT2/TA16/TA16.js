const button = document.getElementById("button");
const texto = document.getElementById("texto");

button.addEventListener("click", function () {
    texto.toggleAttribute("shown");
    texto.style.display=texto.hasAttribute("shown")?"block": "none"
})