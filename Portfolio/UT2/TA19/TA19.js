const mail=document.getElementById("mail");
const fname=document.getElementById("name");
const password=document.getElementById("password");
const submit=document.getElementById("submit");
const mailAlerts=document.getElementById("mailAlerts");
const nameAlerts=document.getElementById("nameAlerts");
const passwordAlerts=document.getElementById("passwordAlerts");


password.addEventListener("input", function(){
    if(password.value.length<8){
        passwordAlerts.innerText="Contraseña menor a 8 caracteres."
        submit.setAttribute("disabled", true)
        if(password.value.length===0){
        passwordAlerts.innerHTML="Campo vacío."
    }}
    else{
        passwordAlerts.innerHTML=""
        submit.removeAttribute("disabled");
    }  
})

fname.addEventListener("input", function(){
    if(fname.value.length===0){
        nameAlerts.innerHTML="Campo vacío."
        submit.setAttribute("disabled", true)
    }
    else{
        nameAlerts.innerHTML=""
        submit.removeAttribute("disabled");
    }  
})
mail.addEventListener("input", function(){
    if(mail.value.length===0){
        mailAlerts.innerHTML="Campo vacío."
        submit.setAttribute("disabled", true)
    }
    else{
        if((!mail.value.includes("@"))||(!mail.value.includes(".com"))){
            mailAlerts.innerHTML="Mail no válido. El mail debe incluir @ y .com"
        submit.setAttribute("disabled", true)
        }else {
        mailAlerts.innerHTML=""
        submit.removeAttribute("disabled");}
    }  
})


