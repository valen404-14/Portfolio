function removeFromArray({array, item}){
    let index=0;
    for(elemento of array){
        if(elemento===item){
            delete array[index];
        }
        index+=1;
    }
    
}
let arrayEj=["uno","dos","tres"]
removeFromArray({array:arrayEj,item:"uno"})
console.log(arrayEj)
console.log(typeof(arrayEj[0]))