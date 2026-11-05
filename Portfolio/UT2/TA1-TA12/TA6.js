function convertToFahrenheit(temp){
    let result=(temp*1.8+32)
    let resultAsString=`${result-result%1}`
    console.log(result.toPrecision(resultAsString.length+1));
}
function convertToCelsius(temp){
    let result= (temp-32)/1.8
    let resultAsString=`${result-result%1}`
    console.log(result.toPrecision(resultAsString.length+1))
}

convertToCelsius(12333);
convertToFahrenheit(180)
convertToCelsius(32)