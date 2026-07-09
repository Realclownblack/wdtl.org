import Image from "next/image";
import Navbar from "@/_components/Navbar";
import Footer from "@/_components/Footer";
import WavePath from "@/_components/WavePath";
import styles from "@/_css/Download.module.css";

type Platform = { label: string; file: string; size: string };

type Release = {
  version: string;
  date: string;
  latest?: boolean;
  notes: string;
  platforms: Platform[];
};

const releases: Release[] = [
  {
    version: "1.0.0",
    date: "01 aug 2026",
    latest: true,
    notes: "O WDTL 1.0.0 fornece uma base estável para criação de pipelines de transformação de dados, permitindo desenvolver fluxos de processamento de maneira simples, organizada e eficiente.",
    platforms: [
      { label: "macOS (Apple Silicon)", file: "w-1.0.0-darwin-arm64.pkg", size: "18.2 MB" },
      { label: "macOS (Intel)", file: "w-1.0.0-darwin-x64.pkg", size: "19.1 MB" },
      { label: "Linux (x64)", file: "w-1.0.0-linux-x64.tar.gz", size: "17.4 MB" },
      { label: "Linux (arm64)", file: "w-1.0.0-linux-arm64.tar.gz", size: "17.0 MB" },
      { label: "Windows (x64)", file: "w-1.0.0-win-x64.msi", size: "21.6 MB" },
    ],
  },
  // {
  //   version: "2.3.0",
  //   date: "02 mai 2026",
  //   notes: "Introduz o comando PIVOT e o conector REST_API (feature rest).",
  //   platforms: [
  //     { label: "macOS (Apple Silicon)", file: "w-2.3.0-darwin-arm64.pkg", size: "17.9 MB" },
  //     { label: "macOS (Intel)", file: "w-2.3.0-darwin-x64.pkg", size: "18.8 MB" },
  //     { label: "Linux (x64)", file: "w-2.3.0-linux-x64.tar.gz", size: "17.1 MB" },
  //     { label: "Windows (x64)", file: "w-2.3.0-win-x64.msi", size: "21.2 MB" },
  //   ],
  // },
  // {
  //   version: "2.2.5",
  //   date: "14 mar 2026",
  //   notes: "Correção de vazamento de memória em GROUPBY com muitas chaves distintas.",
  //   platforms: [
  //     { label: "macOS (Apple Silicon)", file: "w-2.2.5-darwin-arm64.pkg", size: "17.6 MB" },
  //     { label: "Linux (x64)", file: "w-2.2.5-linux-x64.tar.gz", size: "16.8 MB" },
  //     { label: "Windows (x64)", file: "w-2.2.5-win-x64.msi", size: "20.9 MB" },
  //   ],
  // },
  // {
  //   version: "2.1.0",
  //   date: "20 jan 2026",
  //   notes: "Feature sql-engine experimental: consultas SQL sobre frames via DataFusion.",
  //   platforms: [
  //     { label: "macOS (Apple Silicon)", file: "w-2.1.0-darwin-arm64.pkg", size: "17.0 MB" },
  //     { label: "Linux (x64)", file: "w-2.1.0-linux-x64.tar.gz", size: "16.2 MB" },
  //     { label: "Windows (x64)", file: "w-2.1.0-win-x64.msi", size: "20.1 MB" },
  //   ],
  // },
  // {
  //   version: "2.0.0",
  //   date: "03 nov 2025",
  //   notes: "Primeira versão estável da série 2.x — sintaxe de LET com escalar global em agregações.",
  //   platforms: [
  //     { label: "macOS (Intel)", file: "w-2.0.0-darwin-x64.pkg", size: "18.0 MB" },
  //     { label: "Linux (x64)", file: "w-2.0.0-linux-x64.tar.gz", size: "15.9 MB" },
  //     { label: "Windows (x64)", file: "w-2.0.0-win-x64.msi", size: "19.7 MB" },
  //   ],
  // },
];

export default function DownloadPage() {
  const latest = releases.find((r) => r.latest)!;
  const older = releases.filter((r) => !r.latest);

  return (
    <>
      <Navbar />
      <main>
        <section className={styles.dlHero}>
          <div className={`container ${styles.dlHeroInner}`}>
            <div>
              <span className="eyebrow">Downloads</span>
              <h1 className={styles.dlTitle}>Baixe o compilador WDTL</h1>
              <p className={styles.dlSub}>
                Todas as versões publicadas, para macOS, Linux e Windows. Recomendamos sempre
                a versão mais recente da série 2.x.
              </p>
              <p className={`${styles.dlSub} ${styles.dlNote}`}>
                O compilador é distribuído em binário, pronto para uso — não é necessário
                nenhuma ferramenta de build. Veja o <a href="/docs/installation">guia de instalação</a>.
              </p>
            </div>
            <Image
              src="/octo-notebook.png"
              alt=""
              width={300}
              height={300}
              className={styles.dlHeroLogo}
            />
          </div>
        </section>

        {/* -------- latest release -------- */}
        <section className="section-tight-v">
          <div className="container">
            <div className={`card ${styles.dlLatest}`}>
              <div className={styles.dlLatestHead}>
                <div>
                  <span className="pill">recomendada</span>
                  <h2 className={styles.dlLatestVersion}>WDTL {latest.version}</h2>
                  <p className={styles.dlLatestDate}>Publicada em {latest.date}</p>
                </div>
                <p className={styles.dlLatestNotes}>{latest.notes}</p>
              </div>

              <div className={styles.dlPlatformGrid}>
                {latest.platforms.map((p) => (
                  <a key={p.file} className={styles.dlPlatformCard} href={`/downloads/${p.file}`} download>
                    <div>
                      <span className={styles.dlPlatformLabel}>{p.label}</span>
                      <span className={styles.dlPlatformFile}>{p.file}</span>
                    </div>
                    <span className={styles.dlPlatformSize}>{p.size}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------- version history -------- */}
        {/* <section className="section-v">
          <div className="container">
            <h2 className={styles.dlHistoryTitle}>Versões anteriores</h2>
            <div className={styles.dlHistory}>
              {older.map((r) => (
                <details key={r.version} className={styles.dlHistoryItem}>
                  <summary>
                    <span className={styles.dlHistoryVersion}>WDTL {r.version}</span>
                    <span className={styles.dlHistoryDate}>{r.date}</span>
                  </summary>
                  <p className={styles.dlHistoryNotes}>{r.notes}</p>
                  <div className={styles.dlHistoryLinks}>
                    {r.platforms.map((p) => (
                      <a key={p.file} href={`/downloads/${p.file}`} download>
                        {p.label} <span>· {p.size}</span>
                      </a>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section> */}

        <WavePath variant="divider" />

        {/* -------- VS Code extension -------- */}
        <section className={`section ${styles.vscodeSection}`} id="vscode-extension">
          <div className={`container ${styles.vscodeGrid}`}>
            <div>
              <span className="eyebrow">Editor</span>
              <h2 className={styles.vscodeTitle}>Extensão para VS Code</h2>
              <p className={styles.vscodeText}>
                Syntax highlighting para arquivos <code>.w</code> direto no VS Code. É um
                projeto separado e de código aberto, mantido no GitHub — atualmente na versão{" "}
                <strong>v1.0.0</strong>.
              </p>
              <ol className={styles.vscodeSteps}>
                <li>Baixe o arquivo <code>.vsix</code> da release v1.0.0.</li>
                <li>
                  Abra o VS Code e pressione <code>Ctrl+Shift+P</code> (
                  <code>Cmd+Shift+P</code> no Mac) para abrir a paleta de comandos.
                </li>
                <li>
                  Digite <code>Install from VSIX</code> e selecione{" "}
                  <strong>Extensions: Install from VSIX…</strong>
                </li>
                <li>Selecione o arquivo <code>.vsix</code> que você baixou.</li>
              </ol>
              <div className={styles.vscodeActions}>
                <a
                  className="btn btn-primary"
                  href="https://github.com/Realclownblack/wdtl-extension/releases"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Baixar extensão (v1.0.0)
                </a>
                <a
                  className="btn btn-ghost"
                  href="https://github.com/Realclownblack/wdtl-extension"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Ver no GitHub
                </a>
              </div>
            </div>

            <div className={`card ${styles.vscodeImageCard}`}>
              <Image
                src="/vscode-install-vsix.png"
                alt="Paleta de comandos do VS Code com a opção Extensions: Install from VSIX selecionada"
                width={601}
                height={110}
                className={styles.vscodeImage}
              />
              <p className={styles.vscodeCaption}>
                Paleta de comandos (<code>Ctrl+Shift+P</code>) → “Extensions: Install from VSIX…”
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
