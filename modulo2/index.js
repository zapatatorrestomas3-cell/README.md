// Módulo 2 — Operadores
console.log("--- Módulo 2 ---");

// Ejercicio 2.1 — Aritméticos
let a = 15;
let b = 4;
console.log("Ejercicio 2.1");
console.log(`Suma: ${a + b}`);
console.log(`Resta: ${a - b}`);
console.log(`Multiplicación: ${a * b}`);
console.log(`División: ${a / b}`);
console.log(`Módulo: ${a % b}`);
console.log(`Potencia: ${a ** b}`);

// Ejercicio 2.2 — Comparación
let c = 5;
let d = "5";
console.log("\nEjercicio 2.2");
console.log(`c == d: ${c == d}`);
console.log(`c === d: ${c === d}`);
console.log(`c != d: ${c != d}`);
console.log(`c !== d: ${c !== d}`);
console.log(`c > d: ${c > d}`);
console.log(`c < d: ${c < d}`);
console.log(`c >= d: ${c >= d}`);
console.log(`c <= d: ${c <= d}`);
// == compara solo valores después de conversión de tipo, === compara valor y tipo.

// Ejercicio 2.3 — Lógicos
let esMayorDeEdad = true;
let tieneDocumento = false;
let esColombia = true;
console.log("\nEjercicio 2.3");
console.log(`esMayorDeEdad && tieneDocumento: ${esMayorDeEdad && tieneDocumento}`);
console.log(`esMayorDeEdad || esColombia: ${esMayorDeEdad || esColombia}`);
console.log(`!tieneDocumento: ${!tieneDocumento}`);

// Ejercicio 2.4 — Incremento y decremento
let contador = 10;
console.log("\nEjercicio 2.4");
console.log(`contador inicial: ${contador}`);
console.log(`++contador (prefijo): ${++contador}`);
console.log(`contador después de ++contador: ${contador}`);
console.log(`contador++ (sufijo): ${contador++}`);
console.log(`contador después de contador++: ${contador}`);
console.log(`--contador (prefijo): ${--contador}`);
console.log(`contador-- (sufijo): ${contador--}`);
console.log(`contador final: ${contador}`);

// Ejercicio 2.5 — Operador ternario
let temperatura = 32;
console.log("\nEjercicio 2.5");
console.log(temperatura > 30 ? "Hace calor" : "Clima agradable");
