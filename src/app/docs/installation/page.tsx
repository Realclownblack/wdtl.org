import CodeBlock from "@/_components/CodeBlock";

export default function InstallationPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Instalação</h1>
      <p className="lede">
        WDTL é distribuído como um binário nativo único, sem runtime. Baixe o instalador da
        sua plataforma na página de <a href="/download">downloads</a> e comece a rodar
        pipelines <code>.w</code> em minutos.
      </p>

      <h2>1. Baixe e instale</h2>
      <p>Escolha o pacote da sua plataforma:</p>
      <CodeBlock
        title="terminal"
        lang="bash"
        code={`# macOS — abra o .pkg baixado e siga o instalador
open wdtl-2.4.1-darwin-arm64.pkg

# Linux — extraia o tar.gz e mova o binário para o PATH
tar -xzf wdtl-2.4.1-linux-x64.tar.gz
sudo mv wdtl /usr/local/bin/wdtl

# Windows — execute o instalador .msi baixado`}
      />

      <h2>2. Confira a instalação</h2>
      <CodeBlock title="terminal" lang="bash" code={`wdtl version`} />

      <h2>3. Crie um projeto (recomendado) ou um arquivo solto</h2>
      <p>
        Para começar rápido, gere um projeto completo com <code>wdtl new</code> — ele já vem
        com pastas, um <code>main.w</code> e CSVs de exemplo:
      </p>
      <CodeBlock title="terminal" lang="bash" code={`wdtl new minha_analise
cd minha_analise
wdtl run main.w`} />
      <p style={{marginTop:"23px"}}>
        Ou, se preferir só um script avulso, crie um arquivo <code>hello.w</code> com um
        pipeline mínimo:
      </p>
      <CodeBlock
        title="hello.w"
        code={`load csv("clientes.csv") as clientes
filter clientes where status = "ativo"
export clientes csv("clientes_ativos.csv")`}
      />
      <CodeBlock title="terminal" lang="bash" code={`wdtl run hello.w`} />

      <h2 style={{marginBottom:"23px"}}>Comandos da CLI</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Comando</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>wdtl new &lt;nome&gt;</code></td><td>Cria a estrutura de um novo projeto W — pastas, <code>main.w</code>, pipelines e CSVs de exemplo</td></tr>
            <tr><td><code>wdtl run &lt;arquivo.w&gt;</code></td><td>Roda o pipeline inteiro. Se for <code>main.w</code>, roda o projeto todo</td></tr>
            <tr><td><code>wdtl check &lt;arquivo.w&gt;</code></td><td>Valida a sintaxe, sem executar</td></tr>
            <tr><td><code>wdtl preview &lt;arquivo.w&gt;</code></td><td>Roda e mostra as primeiras N linhas (padrão: 20). Em <code>main.w</code>, todo <code>EXPORT</code> é ignorado</td></tr>
            <tr><td><code>wdtl schema &lt;arquivo.w&gt;</code></td><td>Mostra as colunas e tipos do resultado final</td></tr>
            <tr><td><code>wdtl version</code></td><td>Versão do WDTL instalada</td></tr>
            <tr><td><code>wdtl help</code></td><td>Ajuda</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Fluxo de desenvolvimento recomendado</h2>
      <CodeBlock
        title="terminal"
        lang="bash"
        code={`wdtl check pipeline.w      # 1. valida a sintaxe, sem ler arquivos de dados
wdtl preview pipeline.w    # 2. confere o resultado nas primeiras linhas
wdtl schema pipeline.w     # 3. confirma os tipos das colunas finais
wdtl run pipeline.w        # 4. executa e grava o EXPORT`}
      />
      <p style={{marginTop:"23px"}}>
        Códigos de saída: <code>0</code> = sucesso, <code>1</code> = erro — úteis em scripts de
        shell:
      </p>
      <CodeBlock
        title="terminal"
        lang="bash"
        code={`wdtl run pipeline.w && echo "Pipeline OK" || echo "FALHOU"`}
      />

      <div className="note">
        <strong>Conectores de banco de dados e API —</strong> os pacotes de download já
        incluem todos os conectores (CSV, Excel, JSON, Parquet, PostgreSQL, MySQL, SQL
        Server, Oracle, MongoDB, REST). Usar <code>LOAD POSTGRES</code> ou{" "}
        <code>LOAD REST_API</code> não exige nenhuma configuração extra.
      </div>

      <h2>Conectores</h2>
      <p>
        Hoje só estão ativos CSV, Excel, JSON e Parquet os outros estão em desenvolvimento e implementação.
      </p>

      <div className="note">
        <strong>Vai além de um script? —</strong> pipelines maiores podem ser organizados em
        um projeto multi-arquivo com <code>main.w</code>. Veja{" "}
        <a href="/docs/projects">Projetos (main.w)</a>.
      </div>
    </article>
  );
}
