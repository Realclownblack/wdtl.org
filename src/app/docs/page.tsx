import Link from "next/link";
import CodeBlock from "@/_components/CodeBlock";

const overviewCode = `load csv("vendas.csv") as vendas   # cria o frame "vendas"
filter vendas where valor > 100     # "vendas" agora só tem linhas > 100
sort vendas by valor desc           # "vendas" agora está ordenado
export vendas csv("saida.csv")      # grava o estado atual de "vendas"`;

const quickStart = `load csv("clientes.csv") as clientes
load csv("vendas.csv") as vendas

filter clientes where status = "ativo" and idade >= 18
join inner clientes with vendas on clientes.id = vendas.cliente_id

groupby clientes [cidade] aggregate
  total = sum(valor),
  qtd   = count(id),
  media = avg(valor)

sort clientes by total desc
export clientes excel("resultado.xlsx")`;

export default function DocsIntro() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Introdução ao WDTL</h1>
      <p className="lede">
        WDTL (Wave Data Transformation Language, ou simplesmente <strong>W</strong>) é uma DSL
        para construir pipelines de dados (ETL), distribuída como um único binário nativo,
        pronta para usar sem precisar compilar nada. Octo 🐙, o mascote da linguagem, guia
        você por cada comando deste guia.
      </p>

      <h2>Como um script .w funciona</h2>
      <p>
        Um script <code>.w</code> é uma sequência de comandos executados de cima para baixo,
        onde cada comando opera sobre um ou mais <strong>frames</strong> — tabelas nomeadas em
        memória, chamadas internamente de <code>WaveFrame</code>. Um frame é criado com{" "}
        <code>LOAD ... AS nome</code> e depois referenciado pelo mesmo nome em cada comando
        seguinte. A maioria dos comandos modifica o frame <strong>em lugar</strong> — por
        exemplo, <code>FILTER</code> substitui o conteúdo do frame pelo resultado filtrado.
      </p>
      <CodeBlock code={overviewCode} title="exemplo.w" />

      <div className="note">
        <strong>Importante —</strong> palavras‑chave (<code>LOAD</code>, <code>FILTER</code>,{" "}
        <code>WHERE</code>, <code>AND</code>, <code>SUM</code>, etc.) não diferenciam maiúsculas
        de minúsculas — <code>load</code>, <code>Load</code> e <code>LOAD</code> funcionam
        igual. Nomes de frames e colunas <strong>diferenciam</strong> maiúsculas de minúsculas.
      </div>

      <h2>Um pipeline típico</h2>
      <ol>
        <li><code>LOAD</code> lê dados de qualquer fonte para um frame nomeado</li>
        <li><code>FILTER</code> descarta linhas que não atendem a uma condição</li>
        <li><code>SELECT</code> mantém apenas as colunas relevantes</li>
        <li><code>JOIN</code> combina dois frames por uma chave</li>
        <li><code>GROUPBY</code> agrupa linhas e calcula métricas (soma, média, contagem...)</li>
        <li><code>LET</code> cria colunas computadas (ex: <code>margem = preco - custo</code>)</li>
        <li><code>SORT</code> ordena o resultado</li>
        <li><code>EXPORT</code> grava em um arquivo ou banco de dados</li>
      </ol>
      <CodeBlock code={quickStart} title="pipeline.w" />

      <h2>Conceitos centrais</h2>
      <ul>
        <li><strong>WaveFrame</strong> — a estrutura colunar unificada em memória para a qual toda fonte de dados é convertida.</li>
        <li><strong>Frame</strong> — um WaveFrame nomeado dentro do seu script, criado com <code>LOAD ... AS &lt;nome&gt;</code>.</li>
        <li><strong>Mutação em lugar</strong> — comandos como <code>FILTER</code>, <code>SORT</code>, <code>JOIN</code> e <code>CAST</code> substituem o conteúdo do frame em vez de criar um novo.</li>
        <li><strong>Execução de cima para baixo</strong> — um script é apenas uma lista de instruções rodadas em ordem; não há paralelismo implícito.</li>
      </ul>

      <div className="note">
        <strong>Pipeline crescendo? —</strong> rode <code>wdtl new nome_do_projeto</code> pra
        gerar uma estrutura de projeto completa (pastas, <code>main.w</code>, CSVs de exemplo) e
        organizar vários arquivos <code>.w</code> que rodam juntos. Veja{" "}
        <Link href="/docs/projects">Projetos (main.w)</Link>.
      </div>

      <h2>Para onde ir a seguir</h2>
      <ul>
        <li><Link href="/docs/installation">Instalação</Link> — baixe o binário e rode seu primeiro pipeline.</li>
        <li><Link href="/docs/syntax">Sintaxe &amp; tipos</Link> — comentários, identificadores, tipos e o motor de expressões.</li>
        <li><Link href="/docs/pipes">Comandos</Link> — referência de todos os comandos do pipeline, do LOAD ao SET.</li>
        <li><Link href="/docs/functions">Funções</Link> — texto, extração de texto, índice, numéricas e agregadas.</li>
        <li><Link href="/docs/projects">Projetos (main.w)</Link> — organize pipelines maiores com <code>wdtl new</code>.</li>
        <li><Link href="/docs/examples">Exemplos</Link> — receitas completas prontas para adaptar.</li>
        <li><Link href="/docs/errors">Erros comuns</Link> — o que cada tag de erro significa e como corrigir.</li>
      </ul>
    </article>
  );
}
