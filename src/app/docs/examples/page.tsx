import CodeBlock from "@/_components/CodeBlock";

const examples = [
  {
    title: "Limpeza básica de dados",
    desc: "Remove linhas sem e-mail, normaliza texto, elimina duplicados e converte tipos antes de exportar.",
    file: "limpeza.w",
    code: `load csv("clientes_raw.csv") as clientes
filter clientes where email is_not_null
let clientes nome = trim(nome)
let clientes email = lower(trim(email))
deduplicate clientes on email
cast clientes idade as Int64, ativo as Boolean
filter clientes where idade >= 18
export clientes csv("clientes_limpos.csv")`,
  },
  {
    title: "Relatório de vendas por cidade",
    desc: "Combina clientes e vendas com JOIN, agrega por cidade e estado com GROUPBY e ordena pelo total.",
    file: "relatorio_vendas.w",
    code: `load csv("clientes.csv") as clientes
load csv("vendas.csv") as vendas

filter clientes where status = "ativo"
join inner clientes with vendas on clientes.id = vendas.cliente_id

groupby clientes [cidade, estado] aggregate
  total_vendas      = sum(valor),
  qtd_vendas        = count(id),
  ticket_medio      = avg(valor),
  clientes_unicos   = count_distinct(cliente_id)

let clientes ticket_arredondado = round(ticket_medio, 2)
sort clientes by total_vendas desc
export clientes excel("vendas_por_cidade.xlsx", sheet="Resumo")`,
  },
  {
    title: "Tabela dinâmica de vendas mensais",
    desc: "Transforma valores de uma coluna de mês em colunas separadas com PIVOT, somando o valor de cada uma.",
    file: "pivot_mensal.w",
    code: `load csv("vendas.csv") as vendas
# frame de entrada: (loja, mes, valor)
pivot vendas on mes values ["jan","fev","mar","abr","mai","jun",
  "jul","ago","set","out","nov","dez"] aggregate sum(valor)
# resultado: (loja, jan, fev, mar, ..., dez)
sort vendas by loja asc
export vendas excel("vendas_mensais_pivot.xlsx")`,
  },
  {
    title: "Classificação em múltiplos níveis com IF",
    desc: "Usa IF/THEN/ELSE encadeado para classificar linhas em faixas e calcular uma comissão condicional.",
    file: "classificacao.w",
    code: `load csv("vendas.csv") as vendas
let vendas porte = if valor_total >= 50000 then "Enterprise"
  else if valor_total >= 10000 then "Corporate"
  else if valor_total >= 1000 then "Business"
  else "Standard"
  end
let vendas comissao = if valor_total >= 10000 then valor_total * 0.08
  else valor_total * 0.05
  end
sort vendas by valor_total desc
export vendas csv("vendas_classificadas.csv")`,
  },
];

export default function ExamplesPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Exemplos</h1>
      <p className="lede">
        Pipelines completos e prontos para adaptar à sua própria fonte de dados.
      </p>

      {examples.map((ex) => (
        <section key={ex.title} style={{ marginTop: 44 }}>
          <h2>{ex.title}</h2>
          <p>{ex.desc}</p>
          <CodeBlock code={ex.code} title={ex.file} />
        </section>
      ))}
    </article>
  );
}
