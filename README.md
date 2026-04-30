# Processador de Transações

Projeto desenvolvido como parte do desafio técnico da **Infarma Sistemas**.

O objetivo é simular um sistema simples de processamento de transações financeiras, aplicando lógica de programação, manipulação de dados e boas práticas de organização de código.

---

# Tecnologias utilizadas

- Node.js
- TypeScript

---

# Criação do projeto

```bash
mkdir desafio-infarma
```
Cria a pasta onde o projeto será desenvolvido.

```bash
npm init -y
```
Cria o arquivo package.json com configurações padrão do Node.js.

---
# Adicionando o typescript

```bash
npm install typescript ts-node @types/node -D
```
Instala o TypeScript e ferramentas necessárias para executar código TypeScript diretamente no Node.js.

```bash
npx tsc --init
```
Gera o arquivo tsconfig.json, onde ficam as configurações do TypeScript.

# Como executar

```bash
npm install
```
Instala todas as dependências listadas no package.json.

```bash
npx ts-node src/index.ts
```
Executa o arquivo principal do projeto diretamente em TypeScript sem necessidade de compilação manual.

---

# Hierarquia do projeto

O projeto foi estruturado da seguinte forma:

```text
src/
 ├── data.ts        → Lista de transações simuladas
 ├── finance.ts     → Lógica de cálculo financeiro
 ├── index.ts       → Ponto de execução do programa

query.sql           → Consulta SQL do desafio bônus
tsconfig.json       → Configuração do TypeScript
package.json        → Gerenciamento de dependências
```
---

# Estratégias utilizadas

O projeto foi desenvolvido com foco em simplicidade, clareza e separação de responsabilidades:

- **Separação de responsabilidades**
  - Dados isolados em um arquivo (`data.ts`)
  - Regras de negócio separadas (`finance.ts`)
  - Execução centralizada (`index.ts`)

- **Programação funcional**
  - Uso de funções puras para cálculo de saldo e análise de dados
  - Uso de métodos como `reduce` e `filter` para manipulação de listas

- **Simulação de banco de dados**
  - Dados armazenados em memória para simplificar o processamento
  - Estrutura preparada para futura integração com banco real

- **Consulta SQL (bônus)**
  - Uso de SQL para demonstrar conhecimento em filtragem e ordenação de dados

---

# Funcionalidades

**Cálculo de saldo final**

O sistema percorre todas as transações e:

- Soma todas as entradas (entrada)

- Subtrai todas as saídas (saida)

Resultado: saldo final do usuário

**Identificação do maior gasto**

O sistema filtra apenas transações do tipo saida e retorna a de maior valor.

**Consulta SQL (bônus)**

Foi criada uma query SQL para:

-Filtrar apenas transações do tipo saida
-Ordenar os valores do maior para o menor

# Exemplo de dados de entrada

```JSON
[
  { "id": 1, "tipo": "entrada", "valor": 1500.00, "descricao": "Projeto Freelance" },
  { "id": 2, "tipo": "saida", "valor": 200.00, "descricao": "Conta de Energia" },
  { "id": 3, "tipo": "saida", "valor": 450.00, "descricao": "Supermercado" },
  { "id": 4, "tipo": "entrada", "valor": 100.00, "descricao": "Cashback" }
]
```

# Query SQL 

```sql
SELECT *
FROM transacoes
WHERE tipo = 'saida'
ORDER BY valor DESC;
```

# Autor

**Desenvolvido por Vitor Cesar Gonçalves Lima**

Projeto com foco em lógica de programação, organização de código e boas práticas de desenvolvimento.

---

