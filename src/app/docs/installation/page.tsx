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
open w-2.4.1-darwin-arm64.pkg

# Linux — extraia o tar.gz e mova o binário para o PATH
tar -xzf w-2.4.1-linux-x64.tar.gz
sudo mv w /usr/local/bin/w

# Windows — execute o instalador .msi baixado`}
      />

      <h2>2. Confira a instalação</h2>
      <p>Rode o comando abaixo para confirmar que o executável está disponível no seu PATH.</p>
      <CodeBlock title="terminal" lang="bash" code={`wdtl --version`} />

      <h2>3. Crie seu primeiro arquivo</h2>
      <p>
        Arquivos WDTL usam a extensão <code>.w</code>. Crie um arquivo <code>hello.w</code> com
        um pipeline mínimo:
      </p>
      <CodeBlock
        title="hello.w"
        code={`load csv("clientes.csv") as clientes
filter clientes where status = "ativo"
export clientes csv("clientes_ativos.csv")`}
      />

      <h2>4. Execute o pipeline</h2>
      <CodeBlock title="terminal" lang="bash" code={`wdtl run hello.w`} />

      <h2>Fluxo de desenvolvimento recomendado</h2>
      <p>
        Antes de rodar um pipeline pesado, use os comandos abaixo para validar a sintaxe e
        conferir o resultado sem gravar nada ainda:
      </p>
      <CodeBlock
        title="terminal"
        lang="bash"
        code={`wdtl check pipeline.w             # 1. valida a sintaxe, sem ler arquivos de dados
wdtl preview pipeline.w            # 2. executa os preview e pula todos os exports
wdtl schema pipeline.w            # 3. confirma os tipos das colunas finais
wdtl run pipeline.w               # 4. executa e grava o EXPORT`}
      />

      <h2>Conectores</h2>
      <p>
        Hoje só estão ativos CSV, Excel e xlsx, os outros estão em desenvolvimento e implementação.
      </p>
      <div className="note">
        <strong>Conectores de banco de dados e API —</strong> os pacotes de download já
        incluem todos os conectores (CSV, Excel, JSON, Parquet, PostgreSQL, MySQL, SQL
        Server, Oracle, MongoDB, REST). Usar <code>LOAD POSTGRES</code> ou{" "}
        <code>LOAD REST_API</code> não exige nenhuma configuração extra.
      </div>
    </article>
  );
}
