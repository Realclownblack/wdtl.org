import CodeBlock from "@/_components/CodeBlock";

export default function ErrorsPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Erros — como corrigir</h1>
      <p className="lede" style={{marginBottom:"23px"}}>
        Toda falha de execução do WDTL vem com uma tag entre colchetes que identifica a
        categoria do problema. Use essa tag pra ir direto na causa mais provável.
      </p>

      <div className="table-wrap">
        <table>
          <thead><tr><th>Tag</th><th>Quando ocorre</th><th>Como corrigir</th></tr></thead>
          <tbody>
            <tr><td><code>[LexError]</code></td><td>Caractere inválido, string não fechada</td><td>Confira aspas e caracteres especiais</td></tr>
            <tr><td><code>[ParseError]</code></td><td>Sintaxe de comando incorreta</td><td>Compare com a sintaxe exata em <a href="/docs/pipes">Comandos</a></td></tr>
            <tr><td><code>[ExecutionError]</code></td><td>Frame não existe, função desconhecida, feature faltando</td><td>Verifique o nome do frame e as cargo features do binário</td></tr>
            <tr><td><code>[ColumnNotFound]</code></td><td>A coluna referenciada não existe no frame</td><td>Confira o nome (sensível a maiúsculas) e se ela não foi removida antes</td></tr>
            <tr><td><code>[TypeError]</code></td><td>Operação entre tipos incompatíveis</td><td>Use <code>CAST</code> antes da operação</td></tr>
            <tr><td><code>[IoError]</code></td><td>Arquivo não encontrado / sem permissão</td><td>Confira o caminho relativo a onde o <code>wdtl</code> foi rodado</td></tr>
            <tr><td><code>[ConnectionError]</code></td><td>Falha ao conectar em banco de dados ou API</td><td>Confira a connection string, a rede e as credenciais</td></tr>
            <tr><td><code>[SchemaMismatch]</code></td><td>Número de colunas incompatível</td><td>Geralmente indica inconsistência entre os dados e o schema esperado</td></tr>
            <tr><td><code>[SerializationError]</code></td><td>Erro ao ler/escrever JSON</td><td>Confira se o JSON de entrada é válido</td></tr>
            <tr><td><code>[PipelineError]</code></td><td>Ciclo no grafo de execução, ou <code>use</code>/<code>!execute(__main__)</code> usado fora de <code>main.w</code></td><td>Veja as regras específicas de <code>main.w</code> em <a href="/docs/projects">Projetos</a></td></tr>
          </tbody>
        </table>
      </div>

      <h2>Exemplos</h2>
      <CodeBlock
        lang="text"
        title="terminal"
        code={`wdtl run pipeline.w
Execution failed:
  [ColumnNotFound] Column 'valor_total' does not exist`}
      />
      <CodeBlock
        lang="text"
        title="terminal"
        code={`wdtl run pipeline.w
Execution failed:
  [IoError] Cannot open 'vendas.csv': The system cannot find the file specified.`}
      />

      <div className="note">
        <strong>Dica —</strong> use <code>wdtl check</code> para validar a sintaxe antes de
        rodar de verdade:
        <CodeBlock lang="bash" title="terminal" code={`wdtl check pipeline.w   # sem saída = está tudo OK`} />
      </div>
    </article>
  );
}
