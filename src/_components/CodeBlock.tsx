import styles from "@/_css/CodeBlock.module.css";

type CodeBlockProps = {
  title?: string;
  code: string;
  lang?: string;
};

export default function CodeBlock({ title = "flow.wdtl", code, lang = "wdtl" }: CodeBlockProps) {
  return (
    <div className={`${styles.codeblock} codeblock`}>
      <div className={styles.codeblockBar}>
        <div className={styles.codeblockDots}>
          <span />
          <span />
          <span />
        </div>
        <span className={styles.codeblockTitle}>{title}</span>
        <span className={`pill ${styles.codeblockLang}`}>{lang}</span>
      </div>
      <pre className={styles.codeblockPre}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
