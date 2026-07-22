import CodeBlock from "@/_components/CodeBlock";

export default function ProjectsPage() {
  return (
    <article>
      <span className="eyebrow">Documentação</span>
      <h1>Projetos (main.w)</h1>
      <p className="lede">
        Para qualquer coisa maior que um único script, o WDTL suporta{" "}
        <strong>projetos multi-arquivo</strong>: uma pasta com um ponto de entrada{" "}
        <code>main.w</code> que importa e roda vários arquivos de pipeline em ordem.
      </p>

      <h2 id="new">Criando um novo projeto</h2>
      <CodeBlock title="terminal" lang="bash" code={`wdtl new nome_do_projeto`} />
      <p style={{marginTop:"23px"}}>Isso cria:</p>
      <CodeBlock
        lang="text"
        title="estrutura"
        code={`nome_do_projeto/
├── .wdtl/
│   ├── wdtl.config       # configuração do projeto
│   └── dependencias/     # reservado para suporte a dependências no futuro (vazio por enquanto)
├── main.w                # ponto de entrada — use + !execute(__main__)
├── .wignore              # arquivos ignorados pelo engine
├── pipelines/
│   ├── pipeline_master.w
│   └── pipeline_sales.w
├── inputFiles/            # CSVs de exemplo: clientes.csv, produtos.csv, vendas.csv
└── outputFiles/           # para onde o EXPORT deve escrever os resultados`}
      />
      <p style={{marginTop:"23px"}}>
        O <code>wdtl.config</code> guarda metadados do projeto e caminhos padrão (todos
        relativos à raiz do projeto — a pasta que contém <code>main.w</code>):
      </p>
      <CodeBlock
        lang="text"
        title="wdtl.config"
        code={`[project]
name    = "nome_do_projeto"
version = "1.0.0"
entry   = "main.w"

[paths]
input  = "inputFiles"
output = "outputFiles"
deps   = ".wdtl/dependencias"`}
      />

      <h2 id="use">A diretiva use</h2>
      <p>
        <code>use</code> só é válida dentro de <code>main.w</code>. Ela importa um arquivo de
        pipeline <code>.w</code> sob um apelido, que depois pode ser referenciado dentro de{" "}
        <code>!execute(__main__)</code>:
      </p>
      <CodeBlock code={`use "pipelines/pipeline_master.w" as master
use "pipelines/pipeline_sales.w" as sales`} />
      <ul>
        <li>O caminho é relativo à pasta que contém <code>main.w</code> — não ao diretório de onde o <code>wdtl</code> foi executado.</li>
        <li>Todo apelido precisa ser único.</li>
        <li>Toda linha <code>use</code> precisa vir antes do bloco <code>!execute(__main__)</code>.</li>
        <li>Um arquivo de pipeline comum (qualquer <code>.w</code> que não seja <code>main.w</code>) não pode conter <code>use</code> — isso é erro de sintaxe.</li>
      </ul>

      <h2 id="set-main">SET dentro de main.w — metadados do projeto</h2>
      <p>
        Todo comando de pipeline (<code>load</code>, <code>filter</code>, <code>export</code>...)
        é proibido dentro de <code>main.w</code> — ele só orquestra <code>use</code> e{" "}
        <code>!execute(__main__)</code>. <strong>SET é a única exceção</strong>, já que é
        metadado, não transformação de dados:
      </p>
      <CodeBlock
        title="main.w"
        code={`set name = "vendas-2024"
set description = "Pipeline completo de consolidação de vendas"

use "pipelines/pipeline_master.w" as master
use "pipelines/pipeline_cost.w" as cost

!execute(__main__) {
  run master
  run cost
}`}
      />
      <p style={{marginTop:"23px"}}>
        Esses <code>set name</code>/<code>set description</code> definem os metadados do{" "}
        <strong>projeto</strong> (não de um pipeline específico) — aparecem em um resumo próprio,
        acima dos resumos de cada pipeline, ao rodar <code>wdtl run main.w</code> ou{" "}
        <code>wdtl preview main.w</code>:
      </p>
      <CodeBlock
        lang="text"
        title="terminal"
        code={`┌── project details → 2 pipelines ───────────────────────────┐
│  name: vendas-2024
│  description: Pipeline completo de consolidação de vendas
│  frames: 5 created
│  steps: 11 applied
│  duration: 38ms
└─────────────────────────────────────────────────────────────┘

┌── pipeline_master.w (master) ──────────────────────────────┐
│  name: master
│  frames: 2 created
│  steps: 4 applied
│  duration: 20ms
└─────────────────────────────────────────────────────────────┘`}
      />

      <h2 id="execute">O bloco !execute(__main__)</h2>
      <p>
        <code>main.w</code> pode ter <strong>no máximo um</strong> bloco{" "}
        <code>!execute(__main__) {"{ ... }"}</code>. Dentro dele, <code>run &lt;apelido&gt;</code>{" "}
        roda um pipeline previamente importado, na ordem escrita:
      </p>
      <CodeBlock code={`!execute(__main__) {
  run master
  run cost
  run tns
}`} />
      <ul>
        <li>Todo <code>run &lt;apelido&gt;</code> precisa referenciar um apelido declarado com <code>use</code> — um apelido desconhecido é erro de sintaxe.</li>
        <li>Um arquivo de pipeline comum também não pode conter <code>!execute(__main__)</code>.</li>
        <li>Hoje só o <code>run &lt;apelido&gt;</code> simples é suportado — flags como <code>--check</code>/<code>--preview</code> por linha ainda não existem.</li>
      </ul>

      <h2 id="running">Rodando um projeto</h2>
      <p>
        Aponte <code>wdtl run</code>, <code>wdtl preview</code> ou <code>wdtl schema</code> para{" "}
        <code>main.w</code> em vez de um único arquivo de pipeline:
      </p>
      <CodeBlock
        title="terminal"
        lang="bash"
        code={`wdtl run main.w        # roda master, depois cost, depois tns, nessa ordem
wdtl preview main.w    # mesma coisa, mas todo EXPORT é ignorado
wdtl schema main.w     # mostra o schema de TODO pipeline que rodou`}
      />
      <p>
        Diferente de um único arquivo <code>.w</code>, rodar <code>main.w</code> mostra{" "}
        <strong>uma seção por pipeline</strong>, com o nome do arquivo <code>.w</code> de origem
        (mais o <code>name</code> do pipeline, entre parênteses, se tiver sido definido).
      </p>
      <div className="note">
        Todos os pipelines de um projeto rodam na <strong>mesma sessão do engine</strong>, então
        frames criados por um pipeline (ex: <code>master</code>) continuam disponíveis para os
        pipelines que rodam depois dele (ex: <code>cost</code>, <code>tns</code>) — assim dá pra
        compartilhar um frame já carregado entre vários arquivos sem recarregar.
      </div>

      <h2 id="limitations">Limitações atuais</h2>
      <ul>
        <li><strong>Dependências</strong> — <code>Schedule</code>, <code>Trigger</code>, <code>import</code>, e o conteúdo de <code>.wdtl/dependencias/</code> ainda não estão implementados. A pasta é criada vazia e reservada para uma versão futura.</li>
        <li><code>run &lt;apelido&gt;</code> ainda não suporta flags (<code>--check</code>, <code>--test</code>, <code>--preview</code>) — só a forma simples mostrada acima.</li>
        <li><code>wdtl.config</code> (nome/versão/caminhos do projeto) ainda não é lido ou sincronizado com <code>set name</code>/<code>set description</code> em <code>main.w</code> — hoje são duas fontes de metadado separadas.</li>
      </ul>
    </article>
  );
}
