// Módulo 4 — Condicionales
console.log("--- Módulo 4 ---");

// Ejercicio 4.1 — if / else básico
let nota = 78;
console.log("Ejercicio 4.1");
console.log(nota >= 60 ? "Aprobado" : "Reprobado");

// Ejercicio 4.2 — if / else if / else
console.log("\nEjercicio 4.2");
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
console.log("\nEjercicio 4.3");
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
let edad = 20;
let tienePermiso = false;
console.log("\nEjercicio 4.4");
if (edad >= 18 && tienePermiso) {
  console.log("Puede entrar");
} else if (edad >= 18 && !tienePermiso) {
  console.log("Necesita permiso");
} else {
  console.log("No puede entrar");
}

// Ejercicio 4.5 — Validación de formulario
let usuario = "usuario1";
let contrasena = "password123";
console.log("\nEjercicio 4.5");
if (usuario === "") {
  console.log("Error: el usuario está vacío");
} else if (contrasena.length < 8) {
  console.log("Error: la contraseña debe tener al menos 8 caracteres");
} else {
  console.log("Login exitoso");
}
