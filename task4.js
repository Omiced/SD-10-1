import{ageCalculator} from "./task3.js"

export class FriendAge {
    nombre;
    constructor(nombre, año, mes, dia) {
        this.nombre = nombre;
        this.año = año;
        this.mes = mes;
        this.dia = dia;
    }
    returnAge(){
        const edad = ageCalculator(this.año, this.mes, this.dia);
        return `${this.nombre} tiene ${edad} hoy!`;
    }
}

const amigo = new FriendAge(process.argv[10], process.argv[11], process.argv[12],process.argv[13])

console.log(amigo.returnAge());