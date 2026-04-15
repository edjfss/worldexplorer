import Link from "next/link";
import styles from "./page.module.css";

export default function SobrePage() {
  return (
    <main className={styles.main}>
      <Link className={styles.back} href="/">← Voltar para a página principal</Link>

      <div className={styles.card}>
        
        <h1 className={styles.title}>Sobre o WorldExplorer</h1>
        <p className={styles.description}>
          O WorldExplorer é um portal de consulta de países. 
        </p>

        <div className={styles.divider} />

        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Nome do Aluno</span>
            <span className={styles.infoValue}>Edson da Silva</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Matrícula</span>
            <span className={styles.infoValue}>241156.099.1018</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Curso</span>
            <span className={styles.infoValue}>Programação e Design para Web III</span>
          </div>
          
        </div>
      </div>
    </main>
  );
}
