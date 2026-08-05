// Ejercicio 1.1 — Declaración de variables
var nombre = "GitHub Copilot";
let edad = 30;
const ciudad = "Bogotá";

console.log("--- Ejercicio 1.1 ---");
console.log(`Nombre: ${nombre}`);
console.log(`Edad: ${edad}`);
console.log(`Ciudad: ${ciudad}`);

// Ejercicio 1.2 — Tipos de datos
let texto = "Hola mundo"; // string
let numero = 42; // number
let booleano = true; // boolean
let valorNulo = null; // null
let valorIndefinido; // undefined

console.log("\n--- Ejercicio 1.2 ---");
console.log(`Valor: ${texto}, Tipo: ${typeof texto}`);
console.log(`Valor: ${numero}, Tipo: ${typeof numero}`);
console.log(`Valor: ${booleano}, Tipo: ${typeof booleano}`);
console.log(`Valor: ${valorNulo}, Tipo: ${typeof valorNulo}`);
console.log(`Valor: ${valorIndefinido}, Tipo: ${typeof valorIndefinido}`);

// Ejercicio 1.3 — Reasignación y constantes
let reloj = "8:00";
console.log("\n--- Ejercicio 1.3 ---");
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
console.log("\n--- Ejercicio 1.4 ---");
console.log(`Precio inicial (string): ${precio}, tipo: ${typeof precio}`);

let precioNumero = Number(precio);
let precioMasCien = precioNumero + 100;
console.log(`Precio convertido a número y sumado 100: ${precioMasCien}, tipo: ${typeof precioMasCien}`);

let precioTexto = String(precioMasCien) + " pesos colombianos";
console.log(`Resultado final concatenado: ${precioTexto}, tipo: ${typeof precioTexto}`);

// Ejercicio 1.5 — Scope
let x = 10;
console.log("\n--- Ejercicio 1.5 ---");
console.log(`x fuera del bloque: ${x}`);
{
  let y = 20;
  console.log(`y dentro del bloque: ${y}`);
}
// console.log(`y fuera del bloque: ${y}`); // Esto fallaría porque y tiene scope de bloque con let.

// Ejercicio 2.1 — Aritméticos
let a = 15;
let b = 4;
console.log("\n--- Ejercicio 2.1 ---");
console.log(`Suma: ${a + b}`);
console.log(`Resta: ${a - b}`);
console.log(`Multiplicación: ${a * b}`);
console.log(`División: ${a / b}`);
console.log(`Módulo: ${a % b}`);
console.log(`Potencia: ${a ** b}`);

// Ejercicio 2.2 — Comparación
let c = 5;
let d = "5";
console.log("\n--- Ejercicio 2.2 ---");
console.log(`c == d: ${c == d}`);
console.log(`c === d: ${c === d}`);
console.log(`c != d: ${c != d}`);
console.log(`c !== d: ${c !== d}`);
console.log(`c > d: ${c > d}`);
console.log(`c < d: ${c < d}`);
console.log(`c >= d: ${c >= d}`);
console.log(`c <= d: ${c <= d}`);
// == compara valores después de conversión de tipo, === compara valor y tipo.

// Ejercicio 2.3 — Lógicos
let esMayorDeEdad = true;
let tieneDocumento = false;
let esColombia = true;
console.log("\n--- Ejercicio 2.3 ---");
console.log(`esMayorDeEdad && tieneDocumento: ${esMayorDeEdad && tieneDocumento}`);
console.log(`esMayorDeEdad || esColombia: ${esMayorDeEdad || esColombia}`);
console.log(`!tieneDocumento: ${!tieneDocumento}`);

// Ejercicio 2.4 — Incremento y decremento
let contador = 10;
console.log("\n--- Ejercicio 2.4 ---");
console.log(`contador inicial: ${contador}`);
console.log(`++contador (prefijo): ${++contador}`); // incrementa antes de devolver el valor
console.log(`contador después de ++contador: ${contador}`);
console.log(`contador++ (sufijo): ${contador++}`); // devuelve el valor y luego incrementa
console.log(`contador después de contador++: ${contador}`);
console.log(`--contador (prefijo): ${--contador}`);
console.log(`contador-- (sufijo): ${contador--}`);
console.log(`contador final: ${contador}`);

// Ejercicio 2.5 — Operador ternario
let temperatura = 32;
console.log("\n--- Ejercicio 2.5 ---");
console.log(temperatura > 30 ? "Hace calor" : "Clima agradable");

// Ejercicio 3.1 — Métodos básicos
let frase = "  Bienvenidos al taller de JavaScript  ";
console.log("\n--- Ejercicio 3.1 ---");
console.log(frase.toUpperCase());
console.log(frase.toLowerCase());
console.log(frase.trim());
console.log(`Longitud después de trim: ${frase.trim().length}`);

// Ejercicio 3.2 — Template literals
let nombre2 = "Ana";
let edad2 = 25;
let ciudad2 = "Medellín";
console.log("\n--- Ejercicio 3.2 ---");
console.log(`Hola, me llamo ${nombre2}, tengo ${edad2} años y soy de ${ciudad2}.`);

// Ejercicio 3.3 — Búsqueda en strings
let email = "usuario@dominio.com";
console.log("\n--- Ejercicio 3.3 ---");
console.log(`Incluye @: ${email.includes("@")}`);
console.log(`Índice de dominio: ${email.indexOf("dominio")}`);
console.log(`Termina con .com: ${email.endsWith(".com")}`);

// Ejercicio 3.4 — Extracción y reemplazo
let oracion = "JavaScript es difícil";
let extraido = oracion.slice(14);
let reemplazado = oracion.replace("difícil", "poderoso");
console.log("\n--- Ejercicio 3.4 ---");
console.log(`Extraído: ${extraido}`);
console.log(`Reemplazado: ${reemplazado}`);

// Ejercicio 3.5 — Split y Join
let csv = "manzana,pera,uva,mango,banano";
let frutas = csv.split(",");
console.log("\n--- Ejercicio 3.5 ---");
console.log(frutas);
console.log(`Cantidad de elementos: ${frutas.length}`);
console.log(frutas.join(" - "));

// Ejercicio 4.1 — if / else básico
let nota = 78;
console.log("\n--- Ejercicio 4.1 ---");
console.log(nota >= 60 ? "Aprobado" : "Reprobado");

// Ejercicio 4.2 — if / else if / else
console.log("\n--- Ejercicio 4.2 ---");
if (nota >= 90) {
  console.log("Excelente");
} else if (nota >= 75) {
  console.log("Bueno");
} else if (nota >= 60) {
  console.log("Suficiente");
} else {
  console.log("Insuficiente");
}

// Ejercicio 4.3 — switch
let dia = 3;
console.log("\n--- Ejercicio 4.3 ---");
switch (dia) {
  case 1:
    console.log("Lunes");
    break;
  case 2:
    console.log("Martes");
    break;
  case 3:
    console.log("Miércoles");
    break;
  case 4:
    console.log("Jueves");
    break;
  case 5:
    console.log("Viernes");
    break;
  case 6:
    console.log("Sábado");
    break;
  case 7:
    console.log("Domingo");
    break;
  default:
    console.log("Día inválido");
}

// Ejercicio 4.4 — Condiciones anidadas
let edad3 = 20;
let tienePermiso = false;
console.log("\n--- Ejercicio 4.4 ---");
if (edad3 >= 18 && tienePermiso) {
  console.log("Puede entrar");
} else if (edad3 >= 18 && !tienePermiso) {
  console.log("Necesita permiso");
} else {
  console.log("No puede entrar");
}

// Ejercicio 4.5 — Validación de formulario
let usuario = "usuario1";
let contrasena = "password123";
console.log("\n--- Ejercicio 4.5 ---");
if (usuario === "") {
  console.log("Error: el usuario está vacío");
} else if (contrasena.length < 8) {
  console.log("Error: la contraseña debe tener al menos 8 caracteres");
} else {
  console.log("Login exitoso");
}

// Ejercicio 5.1 — for básico
console.log("\n--- Ejercicio 5.1 ---");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

// Ejercicio 5.2 — for con condición
console.log("\n--- Ejercicio 5.2 ---");
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Ejercicio 5.3 — while
let saldo = 1000;
console.log("\n--- Ejercicio 5.3 ---");
while (saldo > 0) {
  saldo -= 150;
  console.log(`Saldo actual: ${saldo}`);
}
console.log("Saldo agotado");

// Ejercicio 5.4 — do...while
let contador2 = 5;
console.log("\n--- Ejercicio 5.4 ---");
do {
  console.log(contador2);
  contador2--;
} while (contador2 >= 0);
console.log("¡Despegue!");

// Ejercicio 5.5 — break y continue
console.log("\n--- Ejercicio 5.5 ---");
for (let i = 1; i <= 20; i++) {
  if (i === 17) {
    break;
  }
  if (i % 3 === 0) {
    continue;
  }
  console.log(i);
}

// Ejercicio 5.6 — Tabla de multiplicar
let numeroTabla = 3;
console.log("\n--- Ejercicio 5.6 ---");
for (let i = 1; i <= 10; i++) {
  console.log(`${numeroTabla} x ${i} = ${numeroTabla * i}`);
}

// Ejercicio 5.7 — Bucles anidados
console.log("\n--- Ejercicio 5.7 ---");
for (let fila = 1; fila <= 5; fila++) {
  let filaTexto = "";
  for (let col = 1; col <= 5; col++) {
    filaTexto += "* ";
  }
  console.log(filaTexto.trim());
}

// Ejercicio 5.8 — Triángulo
console.log("\n--- Ejercicio 5.8 ---");
for (let fila = 1; fila <= 5; fila++) {
  let filaTexto = "";
  for (let col = 1; col <= fila; col++) {
    filaTexto += "* ";
  }
  console.log(filaTexto.trim());
}

// Ejercicio 5.9 — FizzBuzz clásico
console.log("\n--- Ejercicio 5.9 ---");
for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// Ejercicio 5.10 — Suma acumulada
let suma = 0;
console.log("\n--- Ejercicio 5.10 ---");
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log(`Suma acumulada del 1 al 100: ${suma}`);

// Reto Final — Cajero automático básico
let saldoInicial = 500000;
let transacciones = [150000, -200000, -100000, 250000, -600000];
console.log("\n--- Reto Final ---");
let saldoActual = saldoInicial;
for (let transaccion of transacciones) {
  if (transaccion >= 0) {
    console.log(`Depósito: ${transaccion}`);
    saldoActual += transaccion;
  } else {
    let retiro = -transaccion;
    if (retiro > saldoActual) {
      console.log("Fondos insuficientes");
    } else {
      console.log(`Retiro: ${retiro}`);
      saldoActual -= retiro;
    }
  }
}
console.log(`Saldo final: ${saldoActual}`);
