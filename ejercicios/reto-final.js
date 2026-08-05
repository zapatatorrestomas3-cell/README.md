// Reto Final — Cajero automático básico
console.log("--- Reto Final ---");
let saldoInicial = 500000;
let transacciones = [150000, -200000, -100000, 250000, -600000];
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
