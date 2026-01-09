export function costCalculator(monto) {
    monto = Number(monto)
    return monto + 3 + (monto * 0.01);
 
}
const monto = process.argv[2]
console.log(`El valor que maria deberia pagar es ${costCalculator(process.argv[3])}`)
