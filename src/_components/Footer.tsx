import Link from "next/link";
import WavePath from "./WavePath";
import styles from "@/_css/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* <WavePath variant="divider" /> */}
      <div className={`container ${styles.footerInner}`}>
        <div className={`${styles.footerCol} ${styles.footerBrand}`}>
          <span className={styles.footerLogo}>
            WDTL<span className={styles.footerLogoDot}>.</span>
          </span>
          <p>WDTL — uma DSL para pipelines de dados, distribuída como binário nativo. Feito com 🐙 por Octo e a equipe.</p>
        </div>

        <div className={styles.footerCol}>
          <span className={styles.footerHeading}>Documentação</span>
          <Link href="/docs">Introdução</Link>
          <Link href="/docs/installation">Instalação</Link>
          <Link href="/docs/syntax">Sintaxe &amp; tipos</Link>
          <Link href="/docs/pipes">Comandos</Link>
        </div>

        <div className={styles.footerCol}>
          <span className={styles.footerHeading}>Projeto</span>
          <Link href="/download">Downloads</Link>
          <Link href="/download#vscode-extension">Extensão para VS Code</Link>
          <Link href="/docs/examples">Exemplos</Link>
          <a href="mailto:suporte@wdtl.dev">Suporte</a>
        </div>
      </div>

      <div className={`container ${styles.footerBottom}`}>
        <span>© {new Date().getFullYear()} WDTL. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
