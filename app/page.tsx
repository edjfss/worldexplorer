"use client";

import { useState } from "react";
import Link from "next/link";
import SearchBar from "../components/SearchBar";
import CountryCard from "../components/CountryCard";
import styles from "./page.module.css";

interface CountryData {
  name: { official: string; common: string };
  capital?: string[];
  population: number;
  flags: { svg: string };
  flag: string;
  region: string;
}

export default function HomePage() {
  const [countries, setCountries] = useState<CountryData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSearch(query: string) {
    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${baseUrl}/name/${encodeURIComponent(query)}`);

      if (!res.ok) {
        setCountries([]);
        setError("Nenhum país encontrado. Verifique o nome e tente novamente.");
        return;
      }

      const data: CountryData[] = await res.json();
      setCountries(data);
    } catch {
      setError("Erro ao conectar com a API. Tente novamente.");
      setCountries([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>World<span>Explorer</span></h1>
        <p className={styles.subtitle}>
          
        </p>
      </header>

      <section className={styles.searchSection}>
        <SearchBar onSearch={handleSearch} loading={loading} />
      </section>

      
      {loading && (
        <div className={styles.loading}>
          <span className={styles.spinner} />
          Buscando país...
        </div>
      )}

      {!loading && countries.length > 0 && (
        <section className={styles.results}>
          {countries.map((country) => (
            <CountryCard key={country.name.official} country={country} />
          ))}
        </section>
      )}

     

     
    </main>
  );
}
