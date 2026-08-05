// Módulo 3 — Strings
console.log("--- Módulo 3 ---");

// Ejercicio 3.1 — Métodos básicos
let frase = "  Bienvenidos al taller de JavaScript  ";
console.log("Ejercicio 3.1");
console.log(frase.toUpperCase());
console.log(frase.toLowerCase());
console.log(frase.trim());
console.log(`Longitud después de trim: ${frase.trim().length}`);

// Ejercicio 3.2 — Template literals
let nombre = "Ana";
let edad = 25;
let ciudad = "Medellín";
console.log("\nEjercicio 3.2");
console.log(`Hola, me llamo ${nombre}, tengo ${edad} años y soy de ${ciudad}.`);

// Ejercicio 3.3 — Búsqueda en strings
let email = "usuario@dominio.com";
console.log("\nEjercicio 3.3");
console.log(`Incluye @: ${email.includes("@")}`);
console.log(`Índice de dominio: ${email.indexOf("dominio")}`);
console.log(`Termina con .com: ${email.endsWith(".com")}`);

// Ejercicio 3.4 — Extracción y reemplazo
let oracion = "JavaScript es difícil";
let extraido = oracion.slice(14);
let reemplazado = oracion.replace("difícil", "poderoso");
console.log("\nEjercicio 3.4");
console.log(`Extraído: ${extraido}`);
console.log(`Reemplazado: ${reemplazado}`);

// Ejercicio 3.5 — Split y Join
let csv = "manzana,pera,uva,mango,banano";
let frutas = csv.split(",");
console.log("\nEjercicio 3.5");
console.log(frutas);
console.log(`Cantidad de elementos: ${frutas.length}`);
console.log(frutas.join(" - "));
