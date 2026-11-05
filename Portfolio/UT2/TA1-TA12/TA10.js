function getSum(nums){
    let total=0;
    nums.every(x=>total+=x);
    console.log(total)
    /*let result=0;
    for (number of nums){
        result+=number;
    }
    console.log(result);*/
}

const numbers=[1,2,3,4,5,6];
getSum(numbers);