const inputText = document.getElementById("inputText");
const inputButton = document.getElementById("inputButton");
const lista = document.getElementById("lista");
const removeButton=document.getElementById("removeButton");

inputButton.addEventListener("click", function () {
    if (inputText.value !== "") {
        const nuevoElemento = document.createElement("li");
        lista.appendChild(nuevoElemento)
        nuevoElemento.textContent = inputText.value;
        inputText.value = ""
    }
});

removeButton.addEventListener("click", function(){
    lista.removeChild(lista.lastChild)
})