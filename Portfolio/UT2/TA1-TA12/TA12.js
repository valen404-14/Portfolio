function generateRandomIntInRange(num) {
    return Math.round((Math.random(num)) * num);
}

function generatePassword(length) {
    const chars = {
        alfabeto: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
        numbers: '0123456789',
        specialChars: '.,-_:;!#$%&/¡/*-+'
    }
    //sorteo cuantas veces aparece cada tipo de caracter, tiene que ser dos veces, y el tercero que sea la resta a
    //despues sorteo la posicion con el caracter (verificando que no esté ocupado) (restandole al contador de veces que iba hasta que sea cero)
    generateRandomIntInRange(10)
    let alf;
    let numbs;
    let spec;
    let suma;
    do {
        alf = generateRandomIntInRange(length);
        numbs = generateRandomIntInRange(length);
        suma = alf + numbs;
    } while (suma >= length); //aca sorteo la cantidad de veces que aparece
    spec = length - suma;

    let index;
    let result = []
    while (alf > 0) { //sale del bucle cuando ya no le quede cupo de caracteres
        index = generateRandomIntInRange(length);
        if (result[index] == undefined) { //verifico que no este ocupado
            result[index] = chars.alfabeto.charAt(generateRandomIntInRange((chars.alfabeto.length-1)));
            alf--;
        }
    }
    while (numbs > 0) {
        index = generateRandomIntInRange(length);
        if (result[index] == undefined) {
            result[index] = chars.numbers.charAt(generateRandomIntInRange((chars.numbers.length-1)));
            numbs--;
        }
    }
    while (spec) {
        index = generateRandomIntInRange(length);
        if (result[index] == undefined) {
            result[index] = chars.specialChars.charAt(generateRandomIntInRange((chars.specialChars.length-1)));
            spec--;
        }
    }
    result=result.join("");
    console.log(result)
}


generatePassword(10)
generatePassword(10)
generatePassword(10)