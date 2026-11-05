function repeatString({texto, repeticiones}){
    for (let i=0; i<repeticiones;i++) {
        console.log(texto);
    }
}
repeatString({texto: "hola", repeticiones:2})