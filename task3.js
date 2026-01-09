export function ageCalculator(año, mes, dia) {
    let edad = 2025 - año;

    if (mes  > 1) {
        edad = edad - 1;
    } else if (mes === 1 && dia > 8 ) {  //Es el dia 8 de dic no se como tomar la fecha actual del dia es fija
        edad = edad - 1;
    }

    return edad;

}

//const año = process.argv[7]
//const mes = process.argv[8]
//const dia = process.argv[10]

//ageCalculator(process.argv[7], process.argv[8], process.argv[10])

console.log(`La edad de alguien nacido el 25 de diciembre del 2000 es ${ageCalculator(process.argv[7], process.argv[8], process.argv[10])}`)