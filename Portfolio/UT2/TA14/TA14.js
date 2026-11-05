const inputText = document.getElementById("inputText");
const inputButton = document.getElementById("inputButton");
const lista = document.getElementById("lista");


inputButton.addEventListener("click", function () {
    if (inputText.value !== "") {
        const nuevoElemento = document.createElement("li");
        lista.appendChild(nuevoElemento)
        nuevoElemento.textContent = inputText.value;
        inputText.value = ""
    }
});