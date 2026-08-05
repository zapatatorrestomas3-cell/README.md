// Módulo 1 — Variables y Tipos de Datos
console.log("--- Módulo 1 ---");

// Ejercicio 1.1 — Declaración de variables
var nombre = "GitHub Copilot";
let edad = 30;
const ciudad = "Bogotá";
console.log("Ejercicio 1.1");
console.log(`Nombre: ${nombre}`);
console.log(`Edad: ${edad}`);
console.log(`Ciudad: ${ciudad}`);

// Ejercicio 1.2 — Tipos de datos
let texto = "Hola mundo"; // string
let numero = 42; // number
let booleano = true; // boolean
let valorNulo = null; // null
let valorIndefinido; // undefined
console.log("\nEjercicio 1.2");
console.log(`Valor: ${texto}, Tipo: ${typeof texto}`);
console.log(`Valor: ${numero}, Tipo: ${typeof numero}`);
console.log(`Valor: ${booleano}, Tipo: ${typeof booleano}`);
console.log(`Valor: ${valorNulo}, Tipo: ${typeof valorNulo}`);
console.log(`Valor: ${valorIndefinido}, Tipo: ${typeof valorIndefinido}`);

// Ejercicio 1.3 — Reasignación y constantes
let reloj = "8:00";
console.log("\nEjercicio 1.3");
console.log(`Valor inicial de reloj: ${reloj}`);
reloj = "9:00";
console.log(`Después de la primera reasignación: ${reloj}`);
reloj = "10:00";
console.log(`Después de la segunda reasignación: ${reloj}`);

const dia = "lunes";
console.log(`Valor inicial de const dia: ${dia}`);
// dia = "martes"; // Esto arrojaría un error: Assignment to constant variable.
// No se puede reasignar una constante una vez declarada.

// Ejercicio 1.4 — Conversión de tipos
let precio = "350";
console.log("\nEjercicio 1.4");
console.log(`Precio inicial (string): ${precio}, tipo: ${typeof precio}`);
let precioNumero = Number(precio);
let precioMasCien = precioNumero + 100;
console.log(`Precio convertido a número y sumado 100: ${precioMasCien}, tipo: ${typeof precioMasCien}`);
let precioTexto = String(precioMasCien) + " pesos colombianos";
console.log(`Resultado final concatenado: ${precioTexto}, tipo: ${typeof precioTexto}`);

// Ejercicio 1.5 — Scope
let x = 10;
console.log("\nEjercicio 1.5");
console.log(`x fuera del bloque: ${x}`);
{
  let y = 20;
  console.log(`y dentro del bloque: ${y}`);
}
// console.log(`y fuera del bloque: ${y}`); // Error: y solo existe dentro del bloque porque fue declarada con let.
