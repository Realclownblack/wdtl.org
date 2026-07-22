import CodeBlock from "@/_components/CodeBlock";

export default function CommandsPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Comandos</h1>
      <p className="lede">
        Referência completa de todos os comandos de um pipeline WDTL. Todos operam sobre um
        frame já criado com <code>LOAD</code>, e a maioria modifica esse frame em lugar.
      </p>

      {/* ---------------- LOAD ---------------- */}
      <h2 id="load">LOAD — carregando dados</h2>
      <p><code>LOAD &lt;fonte&gt;(&lt;parâmetros&gt;) AS &lt;nome&gt;</code></p>
      <h3><code>limit_rows=&lt;n&gt;</code> parâmetro para limitar a quantidade de linhas carregadas</h3>
      <CodeBlock
        code={`load csv("clientes.csv") as clientes limit_rows = 50`}
      />
      
      <h3 style={{marginBottom:"23px"}}>csv()</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Parâmetro</th><th>Padrão</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>path</code></td><td>obrigatório</td><td>Caminho do arquivo .csv</td></tr>
            <tr><td><code>delimiter</code></td><td><code>,</code></td><td>Caractere separador</td></tr>
            <tr><td><code>header</code></td><td><code>true</code></td><td>Se a primeira linha tem os nomes das colunas</td></tr>
            <tr><td><code>encoding</code></td><td><code>utf-8</code></td><td>Codificação do arquivo</td></tr>
          </tbody>
        </table>
      </div>
      <CodeBlock
        code={`load csv("clientes.csv") as clientes
load csv("legado.csv", delimiter=";", encoding="latin-1") as legado
load csv("brutos.csv", header=false) as brutos   # colunas viram col_0, col_1, col_2...`}
      />

      <h3>excel(), json(), xml(), parquet()</h3>
      <CodeBlock
        code={`load excel("relatorio.xlsx") as relatorio
load excel("financeiro.xlsx", sheet="Janeiro") as jan
load excel("dados.xlsx", sheet="Dados", range="A1:F500") as dados

load json("produtos.json") as produtos
load json("resposta_api.json", root="/data/items") as items

load xml("catalogo.xml", row_tag="produto") as produtos

load parquet("dataset_2024.parquet") as dataset`}
      />

      <h3>Bancos de dados (requer --features databases) e APIs</h3>
      <CodeBlock
        code={`load postgres("postgres://user:senha@localhost:5432/db",
  "SELECT id, nome FROM clientes WHERE ativo = true") as clientes

load mysql("mysql://user:senha@localhost:3306/loja", "SELECT * FROM pedidos") as pedidos

load sqlserver("Server=localhost;Database=ERP;User Id=sa;Password=abc",
  "SELECT * FROM dbo.Produtos") as produtos

load oracle("oracle://user:senha@localhost:1521/XEPDB1", "SELECT * FROM FUNC") as func

load mongodb("mongodb://localhost:27017", "loja", "pedidos") as pedidos

# requer --features rest
load rest_api("https://api.exemplo.com/v1/produtos") as produtos`}
      />

      {/* ---------------- FILTER ---------------- */}
      <h2 id="filter">FILTER — filtrando linhas</h2>
      <p><code>FILTER &lt;frame&gt; WHERE &lt;expressão_booleana&gt;</code></p>
      <p>Mantém apenas as linhas onde a expressão é verdadeira. Linhas <code>null</code> são tratadas como falsas e descartadas.</p>
      <CodeBlock
        code={`filter clientes where status = "ativo"
filter vendas where valor > 100 and categoria = "eletronicos"
filter pedidos where not status = "cancelado"
filter vendas where (canal = "online" or canal = "app") and valor >= 50
filter produtos where regiao in ["SP", "RJ", "MG"]
filter clientes where nome like "Jo%"
filter clientes where email like "%@gmail.com"
filter clientes where email is_not_null
filter produtos where len(sku) = 8`}
      />

      {/* ---------------- SELECT ---------------- */}
      <h2 id="select">SELECT — escolhendo colunas</h2>
      <p><code>SELECT &lt;frame&gt; [COLUMNS] [col1, col2, ...]</code>. A palavra <code>COLUMNS</code> é opcional.</p>
      <CodeBlock
        code={`select clientes columns [id, nome, email, cidade]
select clientes [id, nome, email]                   # COLUMNS é opcional
select vendas [data, cliente_id, valor, categoria]   # também reordena colunas`}
      />

      {/* ---------------- RENAME ---------------- */}
      <h2 id="rename">RENAME — renomeando colunas</h2>
      <p><code>RENAME &lt;frame&gt; &lt;col_antiga&gt; TO &lt;col_nova&gt; [, ...]</code></p>
      <CodeBlock
        code={`rename clientes nome to nome_completo
rename vendas vlr to valor_total, qt to quantidade, dt to data_venda

# depois de um JOIN, para renomear o sufixo _right
join inner clientes with enderecos on clientes.id = enderecos.cliente_id
rename clientes cidade_right to cidade_entrega`}
      />
      <div className="note">
        Quando duas tabelas compartilham um nome de coluna (fora a chave do JOIN), a coluna da
        tabela da direita recebe automaticamente o sufixo <code>_right</code>. Use{" "}
        <code>RENAME</code> pra dar um nome mais claro a ela.
      </div>

      {/* ---------------- CAST ---------------- */}
      <h2 id="cast">CAST — convertendo tipos</h2>
      <p><code>CAST &lt;frame&gt; &lt;col&gt; AS &lt;Tipo&gt; [, col2 AS Tipo2, ...]</code></p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Você escreve</th><th>Tipo resultante</th><th>Comportamento</th></tr></thead>
          <tbody>
            <tr><td><code>Int32</code></td><td>Int32</td><td>Trunca decimais para inteiro de 32 bits</td></tr>
            <tr><td><code>Int64</code> / <code>int</code> / <code>integer</code></td><td>Int64</td><td>Trunca decimais para inteiro de 64 bits</td></tr>
            <tr><td><code>Float32</code></td><td>Float32</td><td>Converte para decimal de 32 bits</td></tr>
            <tr><td><code>Float64</code> / <code>float</code> / <code>double</code></td><td>Float64</td><td>Converte para decimal de 64 bits</td></tr>
            <tr><td><code>String</code> / <code>text</code> / <code>utf8</code></td><td>Utf8</td><td>Qualquer valor vira texto</td></tr>
            <tr><td><code>Bool</code> / <code>boolean</code></td><td>Boolean</td><td><code>&quot;true&quot;</code>/<code>&quot;1&quot;</code> → true; <code>&quot;false&quot;</code>/<code>&quot;0&quot;</code> → false</td></tr>
            <tr><td><code>Date</code></td><td>Date32</td><td>Interpreta como data</td></tr>
            <tr><td><code>Timestamp</code> / <code>datetime</code></td><td>Timestamp</td><td>Interpreta como data e hora</td></tr>
          </tbody>
        </table>
      </div>
      <CodeBlock code={`cast vendas valor as Float64, quantidade as Int64
cast clientes ativo as Boolean
cast produtos preco as Float64, estoque as Int64, disponivel as Boolean`} />
      <div className="note">
        Se um valor não puder ser convertido (ex: texto <code>&quot;abc&quot;</code> para{" "}
        <code>Float64</code>), a célula vira <code>null</code> sem interromper o pipeline.
      </div>

      {/* ---------------- JOIN ---------------- */}
      <h2 id="join">JOIN — combinando tabelas</h2>
      <p><code>JOIN [INNER|LEFT|RIGHT|FULL] &lt;esquerda&gt; WITH &lt;direita&gt; ON &lt;esquerda&gt;.col = &lt;direita&gt;.col</code></p>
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
      <CodeBlock
        code={`join inner clientes with vendas on clientes.id = vendas.cliente_id
join left  clientes with vendas on clientes.id = vendas.cliente_id
join a with b on a.id = b.id inner as resultado   # tipo depois + as`}
      />
      <h3>Múltiplas tabelas em um único JOIN</h3>
      <p>
        <code>WITH</code> aceita uma lista de frames separada por vírgulas; <code>ON</code>{" "}
        aceita uma lista correspondente de condições — uma por tabela, na mesma ordem.
      </p>
      <CodeBlock
        code={`join clientes with vendas_2024, baes, hugos
  on clientes.id = vendas_2024.id,
     clientes.is_baes = baes.id,
     clientes.id_hugos = hugos.id
  as clientes_completo`}
      />
      <div className="note">
        Se o número de tabelas em <code>WITH</code> não bater com o número de condições em{" "}
        <code>ON</code>, o erro aparece na hora de compilar (parse), não em tempo de execução.
      </div>

      {/* ---------------- GROUPBY ---------------- */}
      <h2 id="groupby">GROUPBY + AGGREGATE</h2>
      <p>Agrupa linhas pelas colunas-chave e calcula agregações para cada grupo.</p>
      <CodeBlock
        code={`groupby vendas [cidade, categoria, ano] aggregate
  receita          = sum(valor),
  pedidos          = count(id),
  ticket_medio     = avg(valor),
  maior_venda      = max(valor),
  menor_venda      = min(valor),
  clientes_unicos  = count_distinct(cliente_id)

groupby experimento [grupo] aggregate
  media     = avg(resultado),
  desvio    = stddev(resultado),
  variancia = variance(resultado)`}
      />

      {/* ---------------- SORT ---------------- */}
      <h2 id="sort">SORT — ordenando</h2>
      <p><code>SORT &lt;frame&gt; BY col1 [ASC|DESC] [, col2 [ASC|DESC], ...]</code>. <code>ASC</code> é o padrão.</p>
      <CodeBlock code={`sort produtos by nome
sort clientes by estado asc, cidade asc, nome asc
sort produtos by estoque asc, preco desc`} />

      {/* ---------------- DEDUPLICATE ---------------- */}
      <h2 id="deduplicate">DEDUPLICATE — removendo duplicados</h2>
      <p><code>DEDUPLICATE &lt;frame&gt; [ON col1 [, col2, ...]]</code>. Mantém a primeira ocorrência.</p>
      <CodeBlock code={`deduplicate clientes                         # linhas 100% idênticas
deduplicate clientes on email                 # considera só a coluna email
deduplicate pedidos on cliente_id, produto_id`} />

      {/* ---------------- PIVOT ---------------- */}
      <h2 id="pivot">PIVOT — tabelas dinâmicas</h2>
      <p><code>PIVOT &lt;frame&gt; ON col [VALUES [v1, v2]] AGGREGATE func(col_valor)</code></p>
      <p>Transforma os valores distintos de <code>col</code> em novas colunas. <code>VALUES</code> é opcional — sem ele, o WDTL descobre os valores automaticamente.</p>
      <CodeBlock
        code={`# frame 'vendas': (cidade, mes, valor)
pivot vendas on mes values ["jan", "fev", "mar"] aggregate sum(valor)
# resultado: (cidade, jan, fev, mar)

pivot vendas on mes aggregate sum(valor)   # descobre os valores sozinho
pivot vendas on categoria aggregate avg(valor)`}
      />

      {/* ---------------- LET ---------------- */}
      <h2 id="let">LET — colunas computadas</h2>
      <p><code>LET &lt;frame&gt; &lt;nova_coluna&gt; = &lt;expressão&gt;</code></p>
      <CodeBlock
        code={`let vendas margem = (preco - custo) / preco * 100
let clientes nome_fmt = capitalize(nome, "title_case")
let clientes contato = coalesce(celular, telefone_fixo, email)
let vendas faixa = if valor > 1000 then "alto" else "normal" end

# funções de agregação como escalar global (sem GROUPBY)
let vendas total_geral = sum(valor)
let vendas pct_do_total = valor / sum(valor) * 100`}
      />
      <div className="note">
        <strong>Funções de agregação em LET —</strong> <code>sum</code>, <code>avg</code>,{" "}
        <code>count</code>, <code>count_distinct</code>, <code>max</code>, <code>min</code>,{" "}
        <code>first</code>, <code>last</code>, <code>stddev</code> e <code>variance</code>{" "}
        também funcionam direto em <code>LET</code> sem <code>GROUPBY</code> — nesse caso
        calculam um <strong>escalar global</strong> sobre o frame inteiro e repetem o mesmo
        valor em toda linha. Veja <a href="/docs/functions#aggregate">Funções agregadas</a>.
      </div>

      {/* ---------------- MATCH ---------------- */}
      <h2 id="match">MATCH — mapeamento de valor para valor</h2>
      <p>
        Uma alternativa mais limpa a um <code>IF/THEN/ELSE</code> encadeado quando você está
        mapeando valores (ou faixas de valores) específicos para um resultado. É usado como
        expressão, então funciona em qualquer lugar que <code>LET</code> aceite uma.
      </p>
      <CodeBlock
        code={`let vendas faixa = match qtd {
    1     => "Pouco",
    2 | 3 => "Um pouquinho",
    4..10 => "Um bocado",
    _     => "Muito"
}

let pedidos status_pt = match status {
    "pending"   => "Pendente",
    "shipped"   => "Enviado",
    "delivered" => "Entregue",
    _           => "Desconhecido"
}`}
      />
      <div className="table-wrap">
        <table>
          <thead><tr><th>Padrão</th><th>Combina com</th></tr></thead>
          <tbody>
            <tr><td><code>1</code>, <code>&quot;A&quot;</code></td><td>Um único valor literal (número, texto, booleano)</td></tr>
            <tr><td><code>1 | 2 | 3</code></td><td>Qualquer um de vários literais, separados por <code>|</code></td></tr>
            <tr><td><code>4..10</code></td><td>Faixa numérica — <strong>inclusiva nas duas pontas</strong> (inclui o 4 e o 10)</td></tr>
            <tr><td><code>_</code></td><td>Curinga — obrigatório, e sempre por último</td></tr>
          </tbody>
        </table>
      </div>
      <div className="note">
        <code>_</code> é obrigatório e precisa ser o último braço. Os braços são checados de
        cima pra baixo — o primeiro que combinar, vence. Internamente <code>MATCH</code> vira
        uma cadeia de <code>IF/THEN/ELSE</code> em tempo de compilação — é açúcar sintático.
      </div>

      {/* ---------------- LIMIT & SKIP ---------------- */}
      <h2 id="limit-skip">LIMIT &amp; SKIP — paginação</h2>
      <CodeBlock
        code={`sort vendas by total desc
limit vendas 100                # top 100 depois de ordenar

skip dados_brutos 5              # pula 5 linhas de metadados no início

# paginação: página 3 de 50 linhas (linhas 101–150)
skip resultado 100
limit resultado 50`}
      />
      <div className="note">
        A ordem importa: <code>SKIP</code> e <code>LIMIT</code> agem sobre o estado atual do
        frame, então normalmente vêm depois de <code>SORT</code> e <code>FILTER</code>.
      </div>

      {/* ---------------- DROP ---------------- */}
      <h2 id="drop">DROP COLUMN &amp; ROW — apagando colunas e linhas</h2>
      <CodeBlock
        code={`drop column clientes [telefone, categoria]

drop row clientes where ativo = false
drop row clientes where wid in [2, 4, 9]
drop row clientes where wid = 4 and ativo = true`}
      />
      <div className="note">
        <code>wid</code> é o índice interno de linha (row identifier) — útil quando você
        precisa apagar linhas por posição em vez de por valor de coluna.
      </div>

      {/* ---------------- PROMOTE ROW ---------------- */}
      <h2 id="promote">PROMOTE ROW — transformar linha em cabeçalho</h2>
      <p>Útil para arquivos onde o cabeçalho de verdade não é a primeira linha.</p>
      <CodeBlock code={`promote row clientes 0
promote row clientes where wid = 5`} />

      {/* ---------------- REPLACE ---------------- */}
      <h2 id="replace">REPLACE — substituindo valores</h2>
      <CodeBlock
        code={`replace in dados column cidade "sp" with "São Paulo"
replace in dados column quantidade 0 with null
replace in dados column valor null with -1.0
replace empty in dados column cidade with "Não informado"
replace empty in dados column ativo with false`}
      />
      <div className="note">
        <strong>REPLACE vs REPLACE ... SUBSTRING —</strong> a forma sem <code>substring</code>{" "}
        só substitui quando a <strong>célula inteira</strong> bate exatamente com o valor
        (<code>&quot;sp&quot;</code> não combina com <code>&quot;São Paulo, sp&quot;</code>). Use{" "}
        <code>substring</code> pra substituir um trecho de texto em qualquer lugar dentro da
        string, em todas as ocorrências.
      </div>
      <CodeBlock
        code={`replace in clientes column telefone substring "#" with "((+55))"
# "#777900"  → "((+55))777900"

replace in produtos column descricao substring "antigo" with "novo"
# "produto antigo aqui" → "produto novo aqui"`}
      />

      {/* ---------------- SPLIT ---------------- */}
      <h2 id="split">SPLIT — dividindo colunas ou linhas</h2>
      <CodeBlock
        code={`split in dados column nome_completo by delimiter ";" into columns [primeiro, segundo]
split in dados column nome_camel by lower_to_upper into rows as tag
split in dados column cep by chars 5 into columns [parte1, parte2]
split in dados column codigo by positions [0, 3, 6] into columns [a, b, c]
split in dados column ref_mista by digit_to_alpha into columns [numeros, letras]`}
      />
      <p>
        Modos de divisão disponíveis: <code>delimiter</code>, <code>chars</code>,{" "}
        <code>positions</code>, <code>lower_to_upper</code>, <code>upper_to_lower</code>,{" "}
        <code>digit_to_alpha</code>, <code>alpha_to_digit</code> — em <code>into columns</code>{" "}
        ou <code>into rows</code>.
      </p>

      {/* ---------------- APPEND ---------------- */}
      <h2 id="append">APPEND — juntando linhas de outros frames</h2>
      <CodeBlock code={`append vendas_2024 from vendas_2023
append vendas_2024 from vendas_2023, vendas_2022 as historico`} />

      {/* ---------------- COPY ---------------- */}
      <h2 id="copy">COPY — copiando um frame</h2>
      <p>Cria uma cópia independente de um frame, útil antes de uma transformação arriscada.</p>
      <CodeBlock code={`copy clientes as clientes_backup`} />

      {/* ---------------- PREVIEW ---------------- */}
      <h2 id="preview">PREVIEW — visualizando no terminal</h2>
      <p>Mostra o frame no estágio atual da transformação, direto no terminal.</p>
      <CodeBlock code={`preview clientes rows 10`} />

      {/* ---------------- EXPORT ---------------- */}
      <h2 id="export">EXPORT — gravando o resultado</h2>
      <p><code>EXPORT &lt;frame&gt; &lt;destino&gt;(&lt;parâmetros&gt;)</code></p>
      <CodeBlock
        code={`export resultado csv("saida.csv")
export resultado excel("relatorio.xlsx", sheet="Resumo")
export resultado json("saida.json")
export resultado parquet("saida.parquet")

# requer --features databases
export resultado postgres("postgres://user:senha@host/db", "tabela_destino")`}
      />

      {/* ---------------- SET ---------------- */}
      <h2 id="set">SET — configurações do pipeline</h2>
      <p>Define metadados do pipeline. Não afeta os dados, mas fica disponível para ferramentas externas.</p>
      <CodeBlock
        code={`set nome_pipeline = "Relatorio Mensal de Vendas"
set versao = 2
set debug = true
set timezone = "America/Sao_Paulo"`}
      />
      <h3>name e description — chaves especiais</h3>
      <p>
        Essas duas chaves aparecem no resumo exibido pela CLI (<code>wdtl run</code>,{" "}
        <code>wdtl preview</code>) em vez de irem para o mapa genérico de configurações:
      </p>
      <CodeBlock
        code={`set name = "vendas_mensal"
set description = "Consolida vendas por cidade e categoria"`}
      />
      <CodeBlock
        lang="text"
        title="terminal"
        code={`┌────────────────────────────────────────────────────────┐
│  name: vendas_mensal                                    │
│  description: Consolida vendas por cidade e categoria   │
│  frames: 3 created                                      │
│  steps: 7 applied                                       │
│  duration: 42ms                                         │
└────────────────────────────────────────────────────────┘`}
      />

      {/* ---------------- CHEAT SHEET ---------------- */}
      <h2 id="cheatsheet">Cheat sheet completo</h2>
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
MATCH <expressão> { padrão => resultado, ..., _ => padrão }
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

      <div className="note">
        <strong>Funções (não comandos) —</strong> <code>upper</code>, <code>capitalize</code>,{" "}
        <code>text_before</code>, <code>index_range</code>, <code>sum</code> e todas as demais
        funções usadas dentro de <code>LET</code> e <code>WHERE</code> estão documentadas em{" "}
        <a href="/docs/functions">Funções</a>.
      </div>
    </article>
  );
}
