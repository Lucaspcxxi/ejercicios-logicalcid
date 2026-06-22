//Defino const horas con parseInt para mostra cuadro de dialogo
const horas = Number(prompt("Ingrese la cantidad de horas"))
console.log(horas)
const eqmin = 60
const convertidorMH = (horas * eqmin)
console.log(`${convertidorMH} Minutos`);
//Tuve que buscar en internet porque al hacerlo no me daba resultados con mumeros decimales, solo funcionaba con enteros//