"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/_css/DocsSidebar.module.css";

type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

const sections: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Comece aqui",
    items: [
      { href: "/docs", label: "Introdução" },
      { href: "/docs/installation", label: "Instalação" },
    ],
  },
  {
    heading: "Linguagem",
    items: [
      { href: "/docs/syntax", label: "Sintaxe & tipos" },
      {
        href: "/docs/pipes",
        label: "Comandos",
        children: [
          { href: "/docs/pipes#load", label: "LOAD" },
          { href: "/docs/pipes#filter", label: "FILTER" },
          { href: "/docs/pipes#select", label: "SELECT" },
          { href: "/docs/pipes#rename", label: "RENAME" },
          { href: "/docs/pipes#cast", label: "CAST" },
          { href: "/docs/pipes#join", label: "JOIN" },
          { href: "/docs/pipes#groupby", label: "GROUPBY" },
          { href: "/docs/pipes#sort", label: "SORT" },
          { href: "/docs/pipes#deduplicate", label: "DEDUPLICATE" },
          { href: "/docs/pipes#pivot", label: "PIVOT" },
          { href: "/docs/pipes#let", label: "LET" },
          { href: "/docs/pipes#match", label: "MATCH" },
          { href: "/docs/pipes#limit-skip", label: "LIMIT & SKIP" },
          { href: "/docs/pipes#drop", label: "DROP" },
          { href: "/docs/pipes#promote", label: "PROMOTE ROW" },
          { href: "/docs/pipes#replace", label: "REPLACE" },
          { href: "/docs/pipes#split", label: "SPLIT" },
          { href: "/docs/pipes#append", label: "APPEND" },
          { href: "/docs/pipes#copy", label: "COPY" },
          { href: "/docs/pipes#preview", label: "PREVIEW" },
          { href: "/docs/pipes#export", label: "EXPORT" },
          { href: "/docs/pipes#set", label: "SET" },
          { href: "/docs/pipes#cheatsheet", label: "Cheat sheet" },
        ],
      },
      {
        href: "/docs/functions",
        label: "Funções",
        children: [
          { href: "/docs/functions#text", label: "Texto" },
          { href: "/docs/functions#text-extraction", label: "Extração de texto" },
          { href: "/docs/functions#index", label: "Índice" },
          { href: "/docs/functions#numeric", label: "Numéricas" },
          { href: "/docs/functions#aggregate", label: "Agregadas" },
        ],
      },
    ],
  },
  {
    heading: "Projetos",
    items: [{ href: "/docs/projects", label: "Projetos (main.w)" }],
  },
  {
    heading: "Prática",
    items: [
      { href: "/docs/examples", label: "Exemplos" },
      { href: "/docs/errors", label: "Erros comuns" },
    ],
  },
];

export default function DocsSidebar() {
  const pathname = usePathname();
  const [openHref, setOpenHref] = useState<string | null>(null);

  // Auto-expande o grupo da página atual (ex: entrar direto em /docs/pipes)
  useEffect(() => {
    const parentWithChildren = sections
      .flatMap((s) => s.items)
      .find((item) => item.children && pathname === item.href);
    if (parentWithChildren) setOpenHref(parentWithChildren.href);
  }, [pathname]);

  return (
    <nav className={styles.docsSidebar} aria-label="Navegação da documentação">
      {sections.map((s) => (
        <div key={s.heading} className={styles.docsSidebarGroup}>
          <span className={styles.docsSidebarHeading}>{s.heading}</span>
          {s.items.map((item) => {
            const active = pathname === item.href;
            const isOpen = openHref === item.href;

            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.docsSidebarLink} ${active ? styles.isActive : ""}`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.href} className={styles.docsSidebarItem}>
                <div className={`${styles.docsSidebarRow} ${active ? styles.isActive : ""}`}>
                  <Link href={item.href} className={styles.docsSidebarLink}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpenHref(isOpen ? null : item.href)}
                    className={styles.docsSidebarToggle}
                    aria-expanded={isOpen}
                    aria-label={isOpen ? `Recolher ${item.label}` : `Expandir ${item.label}`}
                  >
                    <svg
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>

                {isOpen && (
                  <div className={styles.docsSubList}>
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} className={styles.docsSubLink}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
