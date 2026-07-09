import Image from "next/image";
import Link from "next/link";
import Navbar from "@/_components/Navbar";
import Footer from "@/_components/Footer";
import WavePath from "@/_components/WavePath";
import CodeBlock from "@/_components/CodeBlock";
import styles from "@/_css/Home.module.css";

const exampleCode = `load csv("clientes.csv") as clientes
load csv("vendas.csv") as vendas

filter clientes where status = "ativo" and idade >= 18
join inner clientes with vendas on clientes.id = vendas.cliente_id

groupby clientes [cidade] aggregate
  total = sum(valor),
  qtd   = count(id),
  media = avg(valor)

sort clientes by total desc
export clientes excel("resultado.xlsx")`;

const features = [
  {
    title: "Lê de qualquer lugar",
    desc: "CSV, Excel, JSON, XML, Parquet, PostgreSQL, MySQL, SQL Server, Oracle, MongoDB e APIs REST — tudo com a mesma sintaxe de LOAD.",
  },
  {
    title: "WaveFrame unificado",
    desc: "Toda fonte de dados é convertida na mesma estrutura colunar em memória, então cada comando funciona igual não importa de onde os dados vieram.",
  },
  {
    title: "Motor de expressões completo",
    desc: "Aritmética, comparações, operadores lógicos, LIKE, IN, tratamento de nulos e IF/THEN/ELSE — direto em FILTER e LET.",
  },
  {
    title: "Zero runtime",
    desc: "Compilado em Rust para um único binário nativo. Sem interpretador para instalar, sem dependências para gerenciar em produção.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* ---------------- HERO ---------------- */}
        <section className={styles.hero}>

          <div className={`container ${styles.heroInner}`}>
            <div>
              <h1 className={styles.heroTitle}>
                Transforme dados
                <br />
                com facilidade.
              </h1>
              <p className={styles.heroSub}>
                WDTL (Wave Data Transformation Language) é uma DSL para construir pipelines
                de dados (ETL), distribuída como um binário nativo pronto para usar — sem
                runtime, sem dependências para instalar.
              </p>
              <div className={styles.heroActions}>
                <Link href="/download" className="btn btn-primary">
                  Baixar WDTL
                </Link>
                <Link href="/docs" className="btn btn-ghost">
                  Ler a documentação
                </Link>
              </div>
              <div className={styles.heroMeta}>
                <span>./w run pipeline.w</span>
                <span className={styles.heroMetaSep}>·</span>
                <span>macOS · Linux · Windows</span>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroVisualGlow} aria-hidden="true" />
              <Image
                src="/octo-logo.png"
                alt="Octo, o mascote polvo de óculos do WDTL"
                width={420}
                height={420}
                priority
                className={styles.heroOcto}
              />
            </div>
          </div>
        </section>

        <WavePath variant="divider" />

        {/* ---------------- CODE EXAMPLE ---------------- */}
        <section className="section">
          <div className={`container ${styles.exampleGrid}`}>
            <div>
              <span className="eyebrow">Como se lê</span>
              <h2 className={styles.sectionTitle}>Um pipeline, de ponta a ponta</h2>
              <p className={styles.sectionSub}>
                Declare a origem com <code>LOAD</code>, transforme com <code>FILTER</code>,{" "}
                <code>JOIN</code> e <code>GROUPBY</code>, e grave com <code>EXPORT</code>. Sem
                classes envelope, sem configuração — o pipeline é o programa.
              </p>
              <ul className={styles.exampleList}>
                <li><strong>LOAD</strong> conecta a uma fonte e cria um frame nomeado.</li>
                <li><strong>FILTER</strong> descarta linhas que não atendem a uma condição.</li>
                <li><strong>JOIN</strong> combina dois frames por uma chave.</li>
                <li><strong>GROUPBY</strong> agrupa e calcula métricas por grupo.</li>
              </ul>
            </div>
            <CodeBlock code={exampleCode} title="vendas-por-cidade.w" />
          </div>
        </section>

        <WavePath variant="divider" flip />

        {/* ---------------- FEATURES ---------------- */}
        <section className="section section-tight">
          <div className="container">
            <div className={styles.featuresHead}>
              <span className="eyebrow">Por que WDTL</span>
              <h2 className={styles.sectionTitle}>Construída para dados em movimento</h2>
            </div>
            <div className={styles.featuresGrid}>
              {features.map((f) => (
                <div className={`card ${styles.featureCard}`} key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WavePath variant="divider" flip />

        {/* ---------------- DOWNLOAD CTA ---------------- */}
        <section className="section">
          <div className={`container ${styles.ctaInner}`}>
            <Image
              src="/octo_transparente_bordas_uniformes.png"
              alt="Três poses de Octo, o mascote da WDTL"
              width={520}
              height={230}
              className={styles.ctaImage}
            />
            <div>
              <h2 className={styles.sectionTitle}>Pronto para a próxima onda?</h2>
              <p className={styles.sectionSub}>
                Compile o binário WDTL, escolha sua plataforma e rode seu primeiro pipeline{" "}
                <code>.w</code> em menos de cinco minutos.
              </p>
              <div className={styles.heroActions}>
                <Link href="/download" className="btn btn-primary">
                  Ver todas as versões
                </Link>
                <Link href="/docs/installation" className="btn btn-ghost">
                  Guia de instalação
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
