const button=document.getElementById("button");
const textToChange=document.getElementById("textToChange");

button.addEventListener("click", function(){
    console.log(textToChange)
    textToChange.innerText=Number(textToChange.innerText)+1;
})