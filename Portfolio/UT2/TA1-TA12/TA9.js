function getOdds(nums){
    let result=[];
    let i=0;
    for (num of nums){
        if(num%2===1){
            result[i]=num;
            i++
        }
    }
    console.log(result)
}

const numbers=[1,2,3,4,5,6,7,8,9,0]

getOdds(numbers)