// Divisor de la cuenta entre cantidad de comensales
//defino constantes cuentaTotal y comensales y sus respectivos prompts
const cuentaTotal = Number(prompt("Ingrese el costo total de la cena:"));
console.log("$" + cuentaTotal)

const comensales = Number(prompt("Ingrese la cantidad de personas:"));
console.log(comensales + " Comensales")

const cuotaIndividual = cuentaTotal / comensales

console.log("Costo por persona= $" + cuotaIndividual)