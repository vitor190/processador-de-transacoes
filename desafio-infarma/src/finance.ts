import { Transacao } from "./data";

export function calcularSaldo(transacoes: Transacao[]): number{
    return transacoes.reduce((acc, t) => {
        if (t.tipo === "entrada") return acc + t.valor;
    return acc - t.valor;
    }, 0);
}

export function maiorGasto(transacoes: Transacao[]): Transacao | null {
    const saidas = transacoes.filter(t => t.tipo === "saida");

        if (saidas.length === 0) return null;
    return saidas.reduce((maior, atual) => {
        return atual.valor > maior.valor ? atual : maior;
    });
}