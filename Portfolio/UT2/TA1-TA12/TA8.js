const people = [
    {
        name: "Carly",
        yearOfBirth: 1942,
        yearOfDeath: 1970,
    },
    {
        name: "Ray",
        yearOfBirth: 1962,
        yearOfDeath: 2011,
    },
    {
        name: "Jane",
        yearOfBirth: 1912,
        yearOfDeath: 1941,
    },
]

function findTheOldest(people){
    comp=0;
    let diference=0;
    let personToSave;
    for (person of people){
        diference=person.yearOfBirth-person.yearOfDeath;
        if(comp>diference){
            personToSave=person;
            comp=diference
        }
    }
    console.log(personToSave)
}

findTheOldest(people)