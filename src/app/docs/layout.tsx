import Navbar from "@/_components/Navbar";
import Footer from "@/_components/Footer";
import DocsSidebar from "@/_components/DocsSidebar";
import styles from "@/_css/DocsLayout.module.css";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className={`container ${styles.docsShell}`}>
        <DocsSidebar />
        <div className={styles.docsContent}>{children}</div>
      </main>
      <Footer />
    </>
  );
}
