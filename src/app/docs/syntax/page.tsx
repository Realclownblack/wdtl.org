import CodeBlock from "@/_components/CodeBlock";

export default function SyntaxPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Sintaxe &amp; tipos</h1>
      <p className="lede">
        Um script WDTL é uma lista de instruções, uma por linha lógica. Linhas em branco são
        ignoradas. Comentários começam com <code>#</code> e vão até o fim da linha.
      </p>

      <h2>Estrutura do script</h2>
      <CodeBlock
        code={`# comentário de linha inteira
load csv("dados.csv") as dados  # comentários inline também funcionam

# estruturas multi-linha (GROUPBY AGGREGATE) usam vírgulas para continuar:
groupby dados [categoria] aggregate
  total = sum(valor),
  qtd   = count(id)

export dados csv("resultado.csv")`}
      />
      <p style={{marginTop:"23px"}}>
        <strong>Identificadores</strong> (nomes de frames e colunas) começam com uma letra ou
        underscore, seguidos de letras, dígitos ou underscores. Exemplos válidos:{" "}
        <code>vendas</code>, <code>cliente_id</code>, <code>_temp</code>, <code>total2024</code>.
      </p>

      <h2>Tipos de dados</h2>
      <p>
        Toda coluna tem um tipo. O WDTL infere tipos automaticamente ao carregar CSV/JSON, mas
        você pode forçar conversões com <code>CAST</code>.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Tipo</th><th>Aliases no CAST</th><th>Uso típico</th></tr>
          </thead>
          <tbody>
            <tr><td><code>Int32</code></td><td><code>int32</code></td><td>Inteiros pequenos</td></tr>
            <tr><td><code>Int64</code></td><td><code>int64</code>, <code>int</code>, <code>integer</code></td><td>IDs, contagens</td></tr>
            <tr><td><code>Float32</code></td><td><code>float32</code></td><td>Decimais de baixa precisão</td></tr>
            <tr><td><code>Float64</code></td><td><code>float64</code>, <code>float</code>, <code>double</code></td><td>Valores monetários, médias</td></tr>
            <tr><td><code>Utf8</code></td><td><code>string</code>, <code>text</code>, <code>utf8</code></td><td>Texto, nomes, categorias</td></tr>
            <tr><td><code>Boolean</code></td><td><code>bool</code>, <code>boolean</code></td><td>Verdadeiro / falso</td></tr>
            <tr><td><code>Date32</code></td><td><code>date</code></td><td>Datas sem hora</td></tr>
            <tr><td><code>Timestamp</code></td><td><code>timestamp</code>, <code>datetime</code></td><td>Data e hora</td></tr>
          </tbody>
        </table>
      </div>

      <div className="note">
        <strong>Atenção —</strong> a inferência olha apenas para a <strong>primeira linha</strong>{" "}
        de dados. Se ela for atípica, use <code>CAST</code> logo após o <code>LOAD</code> para
        garantir o tipo correto.
      </div>

      <h2>Sistema de expressões</h2>
      <p>
        Expressões aparecem em <code>FILTER WHERE</code>, <code>LET</code> e{" "}
        <code>IF/THEN/ELSE</code>.
      </p>
      <CodeBlock
        code={`filter vendas where valor > 100 and categoria = "eletronicos"
filter clientes where cidade = "SP" or cidade = "RJ"
filter produtos where regiao in ["SP", "RJ", "MG"]
filter clientes where nome like "Jo%"
filter clientes where email is_not_null

let vendas faixa = if valor > 1000 then "alto" else "normal" end`}
      />

      <h3>Precedência de operadores (do mais baixo ao mais alto)</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nível</th><th>Operadores</th><th>Nota</th></tr>
          </thead>
          <tbody>
            <tr><td>1 (mais baixo)</td><td><code>or</code></td><td>Avaliado por último</td></tr>
            <tr><td>2</td><td><code>and</code></td><td></td></tr>
            <tr><td>3</td><td><code>= != &lt; &lt;= &gt; &gt;=</code></td><td>Não associativo</td></tr>
            <tr><td>4</td><td><code>+ -</code></td><td>Esquerda para direita</td></tr>
            <tr><td>5</td><td><code>* / %</code></td><td>Esquerda para direita</td></tr>
            <tr><td>6 (mais alto)</td><td><code>not</code>, <code>-</code> unário</td><td>Direita para esquerda</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Use parênteses sempre que houver dúvida. Exemplo: <code>a = 1 or b = 2 and c = 3</code>{" "}
        é avaliado como <code>a = 1 or (b = 2 and c = 3)</code>, pois <code>AND</code> tem
        precedência maior que <code>OR</code>.
      </p>

      <div className="note">
        <strong>Próximo passo —</strong> esses tipos e expressões ganham força combinados aos
        comandos de pipeline, cobertos em <a href="/docs/pipes">Comandos</a>.
      </div>
    </article>
  );
}
