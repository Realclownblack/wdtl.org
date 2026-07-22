import CodeBlock from "@/_components/CodeBlock";

export default function FunctionsPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Funções</h1>
      <p className="lede">
        Referência completa das funções disponíveis em <code>LET</code> e <code>FILTER WHERE</code>.
        A maioria opera linha a linha; as agregadas funcionam tanto em <code>GROUPBY</code>/
        <code>PIVOT</code> (por grupo) quanto em <code>LET</code> (como escalar global).
      </p>

      <h2 id="text">Funções de texto</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Função</th><th>Assinatura</th><th>Retorno</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>upper</code></td><td><code>upper(texto)</code></td><td>String</td><td>Converte para MAIÚSCULAS</td></tr>
            <tr><td><code>lower</code></td><td><code>lower(texto)</code></td><td>String</td><td>Converte para minúsculas</td></tr>
            <tr><td><code>trim</code></td><td><code>trim(texto)</code></td><td>String</td><td>Remove espaços do início/fim</td></tr>
            <tr><td><code>len</code> / <code>length</code></td><td><code>len(texto)</code></td><td>Int64</td><td>Número de caracteres</td></tr>
            <tr><td><code>concat</code></td><td><code>concat(a, b, ...)</code></td><td>String</td><td>Concatena 2 ou mais valores</td></tr>
            <tr><td><code>capitalize</code></td><td><code>capitalize(texto, modo)</code></td><td>String</td><td>Reformata a capitalização — veja modos abaixo</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Modos do capitalize</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Modo</th><th>Exemplo (entrada → saída)</th></tr></thead>
          <tbody>
            <tr><td><code>title_case</code></td><td>&quot;joão da silva&quot; → &quot;João Da Silva&quot;</td></tr>
            <tr><td><code>sentence_case</code></td><td>&quot;OLHA SÓ&quot; → &quot;Olha só&quot;</td></tr>
            <tr><td><code>kebab_case</code></td><td>&quot;João Da Silva&quot; → &quot;joão-da-silva&quot;</td></tr>
            <tr><td><code>snake_case</code></td><td>&quot;João Da Silva&quot; → &quot;joão_da_silva&quot;</td></tr>
            <tr><td><code>pascal_case</code></td><td>&quot;joão da silva&quot; → &quot;JoãoDaSilva&quot;</td></tr>
            <tr><td><code>camel_case</code></td><td>&quot;joão da silva&quot; → &quot;joãoDaSilva&quot;</td></tr>
          </tbody>
        </table>
      </div>
      <CodeBlock
        code={`let clientes nome_upper = upper(nome)
let clientes endereco = concat(rua, ", ", numero, " - ", bairro)
let clientes nome_fmt = capitalize(nome, "title_case")
let produtos slug_url = capitalize(descricao, "kebab_case")

filter clientes where upper(estado) = "SP"
filter produtos where len(sku) = 8`}
      />

      <h2 id="text-extraction">Extração de texto (estilo Power Query)</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Função</th><th>Assinatura</th><th>Descrição</th><th>Equivalente Excel</th></tr></thead>
          <tbody>
            <tr><td><code>length</code></td><td><code>length(texto)</code></td><td>Número de caracteres</td><td>NÚM.CARACT</td></tr>
            <tr><td><code>first_chars</code></td><td><code>first_chars(texto, n)</code></td><td>Primeiros N caracteres</td><td>ESQUERDA</td></tr>
            <tr><td><code>last_chars</code></td><td><code>last_chars(texto, n)</code></td><td>Últimos N caracteres</td><td>DIREITA</td></tr>
            <tr><td><code>text_range</code></td><td><code>text_range(texto, inicio, qtd)</code></td><td><code>qtd</code> caracteres a partir do índice <code>inicio</code> (base 0)</td><td>EXT.TEXTO</td></tr>
            <tr><td><code>text_before</code></td><td><code>text_before(texto, delim [, skip])</code></td><td>Tudo antes do delimitador</td><td>Texto Antes do Delimitador</td></tr>
            <tr><td><code>text_after</code></td><td><code>text_after(texto, delim [, skip])</code></td><td>Tudo depois do delimitador</td><td>Texto Depois do Delimitador</td></tr>
            <tr><td><code>text_between</code></td><td><code>text_between(texto, esq, dir [, skip])</code></td><td>Tudo entre dois delimitadores</td><td>Texto Entre Delimitadores</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        O índice de <code>text_range</code> começa em 0. Se estiver fora dos limites, retorna{" "}
        <code>&quot;&quot;</code> em vez de erro. As funções <code>text_before</code>/<code>text_after</code>/
        <code>text_between</code> retornam <code>null</code> quando o delimitador (ou a ocorrência
        pedida) não é encontrado. O parâmetro opcional <code>skip</code> (padrão 0) pula essa
        quantidade de ocorrências antes de extrair.
      </p>
      <CodeBlock
        code={`let clientes inicio = first_chars(codigo, 5)
let clientes fim = last_chars(codigo, 5)
let clientes meio = text_range(codigo, 0, 4)   # 4 chars a partir do índice 0

# Email: usuario@dominio.com
let clientes usuario = text_before(email, "@")
let clientes dominio = text_after(email, "@")

# "a@b@c" com skip=1 — pula o 1º "@" antes de extrair
let dados parte1 = text_before(valor, "@", 1)   # "a@b"
let dados parte2 = text_after(valor, "@", 1)    # "c"

# "Telefone: (11) 99999-0000" → "11"
let clientes ddd = text_between(telefone, "(", ")")`}
      />

      <h2 id="index">Funções de índice</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Função</th><th>Assinatura</th><th>Retorno</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>index_range</code></td><td><code>index_range(inicio, fim)</code></td><td>Int64</td><td>Gera uma sequência tipo número de linha. <code>fim</code> aceita <code>*</code> (vai até a última linha) ou um número (a sequência para ali; linhas além disso viram <code>null</code>)</td></tr>
            <tr><td><code>index_group</code></td><td><code>index_group(&quot;modo&quot;, col1, col2, ...)</code></td><td>Float64 / String</td><td>Combina 2+ colunas linha a linha. <code>&quot;sum&quot;</code> soma os valores; <code>&quot;concat&quot;</code> junta o texto (sem separador)</td></tr>
          </tbody>
        </table>
      </div>
      <CodeBlock
        code={`let vendas idx = index_range(0, *)          # 0, 1, 2, 3... até a última linha
let vendas idx2 = index_range(10, *)         # começa em 10
let vendas idx_limitado = index_range(0, 3)  # 0,1,2,3,null,null...

let pedidos total = index_group("sum", preco, frete)
let clientes nome_completo = index_group("concat", nome, sobrenome)`}
      />
      <div className="note">
        <code>index_range</code> é parecido com <code>wid</code> (o índice de linha usado em{" "}
        <code>drop row</code> / <code>filter</code>), mas deixa você escolher o número inicial
        e um ponto de parada opcional — útil para IDs customizados ou lotes paginados.
      </div>

      <h2 id="numeric">Funções numéricas</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Função</th><th>Assinatura</th><th>Retorno</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>round</code></td><td><code>round(numero, decimais)</code></td><td>Float64</td><td>Arredonda para N casas decimais</td></tr>
            <tr><td><code>coalesce</code></td><td><code>coalesce(a, b, c, ...)</code></td><td>Qualquer</td><td>Retorna o primeiro valor não nulo</td></tr>
          </tbody>
        </table>
      </div>
      <CodeBlock
        code={`let vendas valor_fmt = round(valor, 2)
let clientes contato = coalesce(celular, telefone_fixo, email)
let produtos cat = coalesce(categoria, "sem categoria")`}
      />

      <h2 id="aggregate">Funções agregadas</h2>
      <p>
        Retornam <code>Float64</code>, exceto <code>count</code> e <code>count_distinct</code>{" "}
        (retornam <code>Int64</code>). Funcionam em dois contextos:
      </p>
      <ul>
        <li><strong>GROUPBY / PIVOT</strong> — calculadas por grupo, como de costume.</li>
        <li><strong>LET</strong> — sem agrupamento, calculam um <strong>escalar global</strong> sobre o frame inteiro e repetem o mesmo valor em toda linha.</li>
      </ul>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Função</th><th>Aliases</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>sum</code></td><td>—</td><td>Soma de todos os valores</td></tr>
            <tr><td><code>avg</code></td><td><code>mean</code></td><td>Média aritmética</td></tr>
            <tr><td><code>count</code></td><td>—</td><td><code>count(*)</code> conta todas as linhas; <code>count(col)</code> conta valores não nulos</td></tr>
            <tr><td><code>count_distinct</code></td><td>—</td><td>Número de valores distintos não nulos</td></tr>
            <tr><td><code>max</code></td><td>—</td><td>Valor máximo</td></tr>
            <tr><td><code>min</code></td><td>—</td><td>Valor mínimo</td></tr>
            <tr><td><code>first</code></td><td>—</td><td>Primeiro valor não nulo encontrado</td></tr>
            <tr><td><code>last</code></td><td>—</td><td>Último valor não nulo encontrado</td></tr>
            <tr><td><code>stddev</code></td><td><code>std</code></td><td>Desvio padrão amostral</td></tr>
            <tr><td><code>variance</code></td><td><code>var</code></td><td>Variância amostral</td></tr>
          </tbody>
        </table>
      </div>
      <CodeBlock
        code={`# por grupo, com GROUPBY
groupby vendas [categoria] aggregate
  receita_total       = sum(valor),
  qtd_vendas          = count(id),
  ticket_medio        = avg(valor),
  desvio_padrao       = stddev(valor),
  clientes_distintos  = count_distinct(cliente_id)

# como escalar global, com LET (sem GROUPBY)
let vendas total_geral   = sum(valor)     # mesmo total em toda linha
let vendas qtd_linhas    = count(*)       # contagem de linhas, repetida
let vendas pct_do_total  = valor / sum(valor) * 100`}
      />
    </article>
  );
}
