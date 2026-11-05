function duplicates(nums){
    const numberCounter=new Map()
    for (number of nums){
        if (numberCounter.has(number)){
            numberCounter.set(number, (numberCounter.get(number)+1));
        } else{
            numberCounter.set(number, 1);
        }
    }
    let counter=0;
    for (numb of numberCounter.keys()){
        if(numberCounter.get(numb)>=2){
            counter+=1;
        }
    }
    console.log(counter);
}

const numbers= [1, 2, 2, 3, 4, 4, 4, 5];
duplicates(numbers);