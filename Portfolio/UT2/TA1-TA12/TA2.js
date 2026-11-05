function reverseString({texto}){
    let alReves=texto.split("").reverse().join("")
    console.log(alReves)
}

reverseString({texto:"hola"})