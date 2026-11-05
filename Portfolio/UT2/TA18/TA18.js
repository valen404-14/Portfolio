const lista=document.getElementById("lista");
const text=document.getElementById("text");


text.addEventListener("input", function(){
    for(const elemento of lista.children){
        if(!elemento.innerText.startsWith(text.value)){
            elemento.style.display ="none";
        } else{
            elemento.style.display="block";
        }
    }
})