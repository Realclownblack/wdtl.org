import CodeBlock from "@/_components/CodeBlock";
import Link from "next/link";

export default function CommandsPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Comandos</h1>
      <p className="lede">
        Referência dos comandos mais usados em um pipeline WDTL. Todos operam sobre um frame já
        criado com <code>LOAD</code>, e a maioria modifica esse frame em lugar.
      </p>

      <h2 id="load">LOAD — carregando dados</h2>
      <p><code>LOAD &lt;fonte&gt;(&lt;parâmetros&gt;) AS &lt;nome&gt;</code></p>
      <CodeBlock
        code={`load csv("clientes.csv") as clientes limit_rows=10
load csv("legado.csv", delimiter=";", encoding="latin-1") as legado
load excel("relatorio.xlsx", sheet="Janeiro") as jan limit_rows=100
load json("produtos.json") as produtos
load parquet("dataset_2024.parquet") as dataset
load postgres("postgres://user:senha@host/db", "SELECT * FROM pedidos") as pedidos
load rest_api("https://api.exemplo.com/v1/produtos") as produtos`}
      />

      <h2 id="filter">FILTER — filtrando linhas</h2>
      <p><code>FILTER &lt;frame&gt; WHERE &lt;expressão_booleana&gt;</code></p>
      <p>Mantém apenas as linhas onde a expressão é verdadeira. Linhas que avaliam para <code>null</code> são tratadas como falsas e descartadas.</p>
      <CodeBlock
        code={`filter clientes where status = "ativo" → mantém apenas clientes ativos
filter vendas where valor > 100 and categoria = "eletronicos" → filtra vendas de eletrônicos acima de 100
filter produtos where regiao in ["SP", "RJ", "MG"] → filtra produtos de regiões específicas
filter clientes where email is_not_null → mantém apenas clientes com email definido
filter clientes where email is_null → mantém apenas clientes sem email definido`}
      />

      <h2 id="select">SELECT — escolhendo colunas</h2>
      <p><code>SELECT &lt;frame&gt; [COLUMNS] [col1, col2, ...]</code></p>
      <CodeBlock code={`select clientes [id, nome, email, cidade]  # COLUMNS é opcional`} />

      <h2 id="join">JOIN — combinando tabelas</h2>
      <p><code>JOIN [INNER|LEFT|RIGHT|FULL] &lt;esquerda&gt; WITH &lt;direita&gt; ON &lt;esquerda&gt;.col = &lt;direita&gt;.col</code></p>
      <CodeBlock
        code={`join inner clientes with vendas on clientes.id = vendas.cliente_id
join left  clientes with vendas on clientes.id = vendas.cliente_id
join a with b on a.id = b.id inner as resultado`}
      />
      <div className="table-wrap">
        <table>
          <thead><tr><th>Tipo</th><th>O que retorna</th></tr></thead>
          <tbody>
            <tr><td><code>INNER</code></td><td>Só linhas que existem em ambos os frames</td></tr>
            <tr><td><code>LEFT</code></td><td>Todas as linhas da esquerda; colunas da direita ficam nulas onde não há correspondência</td></tr>
            <tr><td><code>RIGHT</code></td><td>Todas as linhas da direita; colunas da esquerda ficam nulas onde não há correspondência</td></tr>
            <tr><td><code>FULL</code></td><td>Todas as linhas de ambos; lados sem correspondência ficam nulos</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="groupby">GROUPBY + AGGREGATE</h2>
      <p>Agrupa linhas pelas colunas-chave e calcula agregações para cada grupo.</p>
      <CodeBlock
        code={`groupby vendas [cidade, categoria] aggregate 
  receita = sum(valor),
  pedidos = count(id),
  ticket_medio = avg(valor),
  clientes_unicos = count_distinct(cliente_id)`}
      />

      <h2 id="sort">SORT — ordenando</h2>
      <p><code>SORT &lt;frame&gt; BY col1 [ASC|DESC] [, col2 [ASC|DESC], ...]</code></p>
      <CodeBlock code={`sort clientes by estado asc, cidade asc, nome asc`} />

      <h2 id="let">LET — colunas computadas</h2>
      <p>Adiciona uma coluna computada ao frame, referenciando colunas existentes, operadores e funções.</p>
      <CodeBlock
        code={`let vendas margem = (preco - custo) / preco * 100
let clientes componente = capitalize(nome, "title_case") → "Joao Silva"
let clientes componente = capitalize(nome, "snake_case")  → "joao_silva"
let clientes componente = capitalize(nome, "pascal_case")  → "JoaoSilva"
let clientes componente = capitalize(nome, "sentence_case")  → "Joao silva"
let clientes componente = capitalize(nome, "kebab_case") → "joao-silva"
let clientes componente = capitalize(nome, "camel_case") → "joaoSilva"
let vendas faixa = if valor > 1000 then "alto" else "normal" end`}
      />
      <br />
      <p>Aplicar Aggregate sem GROUPBY na criação de uma nova coluna.</p>
      <CodeBlock
        code={`let clientes total = count(*) → conta todas as linhas
let clientes total_ids = count(id) → conta linhas com valores não nulos na coluna
let clientes media_sal = avg(salario) → calcula a média da coluna salario
let clientes soma = sum(valor) → calcula a soma da coluna valor
let clientes unicos = count_distinct(cidade) → conta valores únicos na coluna
let clientes maior = max(salario) → encontra o valor máximo na coluna salario
let clientes dp = stddev(salario) → calcula o desvio padrão da coluna salario`}
      />
       <br />
      <p>Mais funções para criação de colunas.</p>
      <CodeBlock
        code={`let clientes nome = trim(nome) → remove espaços no início e fim
let clientes email = lower(trim(email)) → deixa tudo minúsculo
let clientes emailP = upper(email) → deixa tudo maiúsculo
let clientes junto = concat(email,"-",nome) → concatena strings
let clientes valor_fmt = round(idade, 2) → arredonda para 2 casas decimais
let clientes valor_int = round(18.677, 0) → arredonda para o inteiro mais próximo
let clientes contato = coalesce(email,tel) → retorna o primeiro valor não nulo`}
      />

             <br />
      <p>Mais funções para criação de extratos de dados das colunas.</p>
      <CodeBlock
        code={`let clientes nome2 = length(nome) → tamanho da string
let clientes inicio = first_chars(codigo, 5) → ESQUERDA
let clientes fim = last_chars(codigo, 5) → DIREITA
let clientes trecho = text_range(codigo, 0, 4) → EXT.TEXTO, 0-based
let clientes usuario = text_before(email, "@") → tudo antes do delimitador
let clientes dominio = text_after(email, "@") → tudo depois do delimitador
let clientes ddd = text_between(telefone, "(", ")") → entre dois delimitadores
let clientes parte = text_before("a@b@c", "@", 1) → "a@b" (pula a 1ª ocorrência)
let clientes parte = text_after("a@b@c", "@", 1) → "c"
let clientes ddd2  = text_between(tel, "(", ")", 1) → pula o 1º par de parênteses`}
      />
      
      <h2 id="skip-limit">SKIP - LIMIT — pular linhas - limitar linhas</h2>
      <p><code>LIMIT &lt;frame&gt; &lt;N&gt;</code></p>
      <p><code>SKIP &lt;frame&gt; &lt;N&gt;</code></p>
      <CodeBlock
        code={`limit dados 50 → mantém apenas as 50 primeiras linhas
skip dados 5 → descarta as 5 primeiras linhas`}
      />

      <h2 id="rename">RENAME — renomeando colunas</h2>
      <p><code>RENAME &lt;frame&gt; &lt;coluna_antiga&gt; TO &lt;coluna_nova&gt;</code></p>
      <CodeBlock
        code={`rename clientes id TO cliente_id `}
      />

      <h2 id="cast">CAST — convertendo tipos</h2>
      <p><code>CAST &lt;frame&gt; &lt;coluna&gt; AS &lt;tipo&gt;</code></p>
      <CodeBlock
        code={`cast vendas valor AS float`}
      />

      <h2 id="deduplicate">DEDUPLICATE — removendo duplicados</h2>
      <p><code>DEDUPLICATE &lt;frame&gt; [ON col1, col2, ...]</code></p>
      <CodeBlock
        code={`deduplicate clientes on id`}
      />

      <h2 id="pivolt">PIVOT — pivotando dados</h2>
      <p><code>PIVOT &lt;frame&gt; ON &lt;coluna&gt; [VALUES [v1, v2]] AGGREGATE &lt;função&gt;(&lt;coluna_valor&gt;)</code></p>
      <CodeBlock
        code={`pivot vendas on categoria values ["Produto A", "Produto B"] aggregate sum(valor)`}
      />

      <h2 id="drop">DROP — removendo colunas ou linhas</h2>
      <p><code>DROP COLUMN &lt;frame&gt; [c1, c2, ...]</code></p>
      <p><code>DROP ROW &lt;frame&gt; WHERE &lt;condition&gt;</code></p>
      <CodeBlock
        code={`drop column vendas id
drop row vendas where id is null → remove linhas onde o id é nulo
drop row vendas where wid = 5 → usa wid para identificar a linha`}
      />

      <h2 id="promoterow">PROMOTE ROW — promovendo linha</h2>
      <p><code>PROMOTE ROW &lt;frame&gt; &lt;N&gt;</code></p>
      <CodeBlock
        code={`promote row vendas 5
promote row vendas where wid = 5`}
      />

      <h2 id="replace">REPLACE — substituindo valores</h2>
      <p><code>REPLACE IN &lt;frame&gt; COLUMN &lt;coluna&gt; &lt;from&gt; WITH &lt;to&gt;</code></p>
      <p><code>REPLACE IN &lt;frame&gt; COLUMN &lt;coluna&gt; &lt;SUBSTRING&gt; &lt;from&gt; WITH &lt;to&gt;</code></p>
      <CodeBlock
        code={`replace in vendas column status "pendente" with "concluído"
replace empty in dados column cidade with "Não informado"
replace empty in dados column ativo with false
replace in dados column valor null with -1.0
replace in dados column quantidade 0 with null
replace in dados column telefone substring "#" with "(+55)"`}
      />

      <h2 id="split">SPLIT — dividindo colunas</h2>
      <p><code>SPLIT IN &lt;frame&gt; COLUMN &lt;coluna&gt; BY DELIMITER &lt;delimitador&gt; INTO COLUMNS [c1, c2]</code></p>
      <CodeBlock
        code={`"João;Silva;Souza" → primeiro = "João", segundo = "Silva" (Souza descartado)
split in vendas column endereco by delimiter "," into columns [rua, numero] →

"01310-100" → parte1 = "01310", parte2 = "-100"
split in dados column cep by chars 5 into columns [parte1, parte2]

"ABC123" → a = "ABC", b = "123", c = null (só 2 partes)
split in dados column codigo by positions [0, 3, 6] into columns [a, b, c]

"joaoSilva" → test1 = "joao", test2 = "Silva"
split in dados column nome_camel by lower_to_upper into columns [test1, test2]

"joaoSilva" → 2 linhas: tag = "joao" | tag = "Silva"
split in dados column nome_camel by lower_to_upper into rows as tag

"DFATelecom" → parte11 = "DFA", parte22 = "elecom"
split in dados column sigla_upper by upper_to_lower into columns [parte11, parte22]

"123ABC" → numeros = "123", letras = "ABC"
split in dados column ref_mista by digit_to_alpha into columns [numeros, letras]

 "ABC123" → letras1 = "ABC", numeros2 = "123"
split in dados column codigo by alpha_to_digit into columns [letras1, numeros2]`}
      />

      <h2 id="append">APPEND — adicionando linhas</h2>
      <p><code>APPEND &lt;base&gt; FROM &lt;frame2&gt; [&lt;frame3&gt;, ...]</code></p>
      <CodeBlock
        code={`append vendas FROM novas_vendas → adiciona as linhas de novas_vendas a vendas`}
      />

      <h2 id="copy">COPY — criando uma cópia</h2>
      <p><code>COPY &lt;frame&gt; AS &lt;new&gt;</code></p>
      <CodeBlock
        code={`copy vendas as vendas_copia → cria uma cópia do frame vendas seria como branch`}
      />

      <h2 id="index">INDEX — criando um índice</h2>
      <p><code>INDEX &lt;frame&gt; &lt;new col&gt; WHERE index_range(&lt;n&gt;,&lt;n&gt;)</code></p>
      <p><code>INDEX &lt;frame&gt; &lt;new col&gt; WHERE index_group(&lt;condition&gt;, &lt;column&gt;, &lt;column&gt;)</code></p>
      <CodeBlock
        code={`let clientes idx  = index_range(0, *) → 0,1,2,3,4,5...
let clientes idx2 = index_range(10, *) → 10,11,12,13...
let clientes idx3 = index_range(0, 3) → 0,1,2,3,null,null...
let clientes total = index_group("sum", salario, idade) → preco[i] + frete[i]
let clientes nome = index_group("concat", nome, email) → concatena, linha a linha`}
      />

      <h2 id="export">EXPORT — gravando o resultado</h2>
      <p><code>EXPORT &lt;frame&gt; &lt;destino&gt;(&lt;parâmetros&gt;)</code></p>
      <CodeBlock
        code={`export resultado csv("saida.csv")
export resultado excel("relatorio.xlsx", sheet="Resumo")
export resultado postgres("postgres://etl:senha@db/loja", "tabela_destino")`}
      />

      <h2 id="preview">PREVIEW — visualizando o resultado</h2>
      <p><code>PREVIEW &lt;frame&gt; rows &lt;n&gt;</code></p>
      <CodeBlock
        code={`preview vendas rows 10`}
      />


      <h2 id="cheatsheet">Cheat sheet completo</h2>
      <p>Todos os comandos disponíveis, em ordem de uso típico:</p>
      <CodeBlock
        lang="text"
        title="cheat-sheet"
        code={`LOAD <fonte>(...) AS <nome>
FILTER <frame> WHERE <expr>
SELECT <frame> [COLUMNS] [c1, c2, ...]
RENAME <frame> a TO b [, c TO d, ...]
CAST <frame> col AS Tipo [, col2 AS Tipo2, ...]
JOIN [INNER|LEFT|RIGHT|FULL] f1 WITH f2 ON f1.col = f2.col
GROUPBY <frame> [k1, k2] AGGREGATE nome = func(col), ...
SORT <frame> BY c1 [ASC|DESC] [, c2 [ASC|DESC], ...]
DEDUPLICATE <frame> [ON c1, c2, ...]
PIVOT <frame> ON col [VALUES [v1, v2]] AGGREGATE func(col_valor)
LET <frame> nova_col = <expressão>
LIMIT <frame> N
SKIP <frame> N
DROP column <frame> [c1, c2]
DROP row <frame> WHERE <condição>
PROMOTE row <frame> <N>
REPLACE in <frame> column <col> "de" with "para"
SPLIT in <frame> column <col> by delimiter "," into columns [c1, c2]
APPEND <base> FROM <frame2> [, frame3, ...]
COPY <frame> AS <alias>
PREVIEW <frame> rows <n>
EXPORT <frame> <destino>(...)
SET chave = valor
# comentário`}
      />

      {/* <div className="note">
        <strong>Faltou algum comando? —</strong> <code>RENAME</code>, <code>CAST</code>,{" "}
        <code>DEDUPLICATE</code>, <code>PIVOT</code>, <code>DROP</code>, <code>PROMOTE ROW</code>,{" "}
        <code>REPLACE</code>, <code>SPLIT</code>, <code>APPEND</code>, <code>COPY</code> e{" "}
        <code>PREVIEW</code> seguem a mesma lógica dos comandos acima — veja o cheat sheet e os{" "}
        <Link href="/docs/examples">exemplos</Link> para vê-los em ação.
      </div> */}
    </article>
  );
}
