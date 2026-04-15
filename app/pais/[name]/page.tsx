import Link from "next/link";
import CountryCard from "../../../components/CountryCard";
import styles from "./page.module.css";

interface PageProps {
  params: { name: string };
}

async function getCountry(name: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${baseUrl}/name/${decodeURIComponent(name)}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = await res.json();
  return data[0] ?? null;
}

export default async function CountryPage({ params }: PageProps) {
  const country = await getCountry(params.name);

  if (!country) {
    return (
      <main className={styles.main}>
        <Link className={styles.back} href="/">← Voltar</Link>
        <div className={styles.notFound}>
          <p>País não encontrado.</p>
          <Link href="/" className={styles.homeLink}>Ir para a página principal</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <Link className={styles.back} href="/">← Voltar para a busca</Link>
      <h1 className={styles.pageTitle}>Detalhes do País</h1>
      <CountryCard country={country} detailed />
    </main>
  );
}
