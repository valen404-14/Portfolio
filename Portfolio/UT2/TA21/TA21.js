const inputText=document.getElementById("inputText");
inputText.addEventListener("focus", function(){
    inputText.style.borderStyle="double"
    inputText.style.borderWidth="5px"
    inputText.style.borderColor="red"
})
inputText.addEventListener("blur", function(){
    inputText.style.borderStyle="double"
    inputText.style.borderColor="pink"
})