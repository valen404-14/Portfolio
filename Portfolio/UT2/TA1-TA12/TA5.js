function leapYears(año) {
    let result = false;
    if (año % 4===0) {
        result = true;
        if (año % 100===0) {
            if (año % 400===0) {
                result = true;
            }
            else {
                result = false
            }
        }
    }
    console.log(result)
}

leapYears(1900);