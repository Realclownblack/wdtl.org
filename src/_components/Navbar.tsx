import Link from "next/link";
import Image from "next/image";
import styles from "@/_css/Navbar.module.css";

const links = [
  { href: "/docs", label: "Documentação" },
  { href: "/docs/examples", label: "Exemplos" },
  { href: "/download", label: "Download" },
];

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.navbarInner}`}>
        <Link href="/" className={styles.navbarBrand} aria-label="WDTL — página inicial">
          <Image src="/w language.svg" alt="" width={150} height={44} priority />
          {/* <span>
            WDTL<span className={styles.navbarBrandDot}>.</span>
          </span> */}
        </Link>

        <nav className={styles.navbarLinks} aria-label="Navegação principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.navbarActions}>
          <Link className={`btn btn-ghost ${styles.navbarGh}`} href="/docs/installation">
            Instalação
          </Link>
          <Link href="/download" className="btn btn-primary">
            Baixar WDTL
          </Link>
        </div>
      </div>
    </header>
  );
}
