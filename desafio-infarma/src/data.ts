export type Transacao = {
    id: number,
    tipo: "entrada" | "saida",
    valor: number,
    descricao: string,
};

export const transacoes: Transacao[] = [
  { id: 1, tipo: "entrada", valor: 1500.00, descricao: "Projeto Freelance" },
  { id: 2, tipo: "saida", valor: 200.00, descricao: "Conta de Energia" },
  { id: 3, tipo: "saida", valor: 450.00, descricao: "Supermercado" },
  { id: 4, tipo: "entrada", valor: 100.00, descricao: "Cashback" }
]