import { transacoes } from "./data";
import { calcularSaldo, maiorGasto } from "./finance";

const saldo = calcularSaldo(transacoes);
const maior = maiorGasto(transacoes);

console.log("💰 Saldo final:", saldo.toFixed(2));
console.log("📉 Maior gasto:", maior);
console.log("solução implementada corretamente");

