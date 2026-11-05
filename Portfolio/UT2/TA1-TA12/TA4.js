function sumAll(a, b){
    let primero=a;
    let segundo=b;
    if(b<a){
        primero=b
        segundo=a
    }
    let suma=0;
    for(let i=primero; i<=segundo;i++){
        suma+=i;
    }
    console.log(suma);
}

sumAll(6,1)