// Módulo 5 — Loops (Bucles)
console.log("--- Módulo 5 ---");

// Ejercicio 5.1 — for básico
console.log("Ejercicio 5.1");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

// Ejercicio 5.2 — for con condición
console.log("\nEjercicio 5.2");
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Ejercicio 5.3 — while
let saldo = 1000;
console.log("\nEjercicio 5.3");
while (saldo > 0) {
  saldo -= 150;
  console.log(`Saldo actual: ${saldo}`);
}
console.log("Saldo agotado");

// Ejercicio 5.4 — do...while
let contador = 5;
console.log("\nEjercicio 5.4");
do {
  console.log(contador);
  contador--;
} while (contador >= 0);
console.log("¡Despegue!");

// Ejercicio 5.5 — break y continue
console.log("\nEjercicio 5.5");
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
console.log("\nEjercicio 5.6");
for (let i = 1; i <= 10; i++) {
  console.log(`${numeroTabla} x ${i} = ${numeroTabla * i}`);
}

// Ejercicio 5.7 — Bucles anidados
console.log("\nEjercicio 5.7");
for (let fila = 1; fila <= 5; fila++) {
  let filaTexto = "";
  for (let col = 1; col <= 5; col++) {
    filaTexto += "* ";
  }
  console.log(filaTexto.trim());
}

// Ejercicio 5.8 — Triángulo
console.log("\nEjercicio 5.8");
for (let fila = 1; fila <= 5; fila++) {
  let filaTexto = "";
  for (let col = 1; col <= fila; col++) {
    filaTexto += "* ";
  }
  console.log(filaTexto.trim());
}

// Ejercicio 5.9 — FizzBuzz clásico
console.log("\nEjercicio 5.9");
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
console.log("\nEjercicio 5.10");
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log(`Suma acumulada del 1 al 100: ${suma}`);
