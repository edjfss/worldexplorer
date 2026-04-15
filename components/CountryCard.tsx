import Link from "next/link";
import styles from "./CountryCard.module.css";

interface CountryData {
  name: { official: string; common: string };
  capital?: string[];
  population: number;
  flags: { svg: string };
  flag: string;
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  timezones?: string[];
}

interface CountryCardProps {
  country: CountryData;
  detailed?: boolean;
}

export default function CountryCard({ country, detailed = false }: CountryCardProps) {
  const languages = country.languages ? Object.values(country.languages).join(", ") : "—";
  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol})`)
        .join(", ")
    : "—";

  return (
    <div className={styles.card}>
      <div className={styles.flagSection}>
        <img
          className={styles.flagImage}
          src={country.flags.svg}
          alt={`Bandeira de ${country.name.official}`}
          width={120}
        />
        <span className={styles.flagEmoji}>{country.flag}</span>
      </div>

      <div className={styles.body}>
        <h2 className={styles.officialName}>{country.name.official}</h2>
        <p className={styles.commonName}>{country.name.common}</p>

        <div className={styles.grid}>
          <div className={styles.field}>
            <span className={styles.label}>Capital</span>
            <span className={styles.value}>{country.capital?.[0] ?? "—"}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>Região</span>
            <span className={styles.value}>{country.region}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.label}>População</span>
            <span className={styles.value}>{country.population.toLocaleString("pt-BR")}</span>
          </div>

          {detailed && (
            <>
              <div className={styles.field}>
                <span className={styles.label}>Sub-região</span>
                <span className={styles.value}>{country.subregion ?? "—"}</span>
              </div>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                <span className={styles.label}>Idiomas</span>
                <span className={styles.value}>{languages}</span>
              </div>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                <span className={styles.label}>Moedas</span>
                <span className={styles.value}>{currencies}</span>
              </div>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                <span className={styles.label}>Fusos Horários</span>
                <span className={styles.value}>{country.timezones?.join(", ") ?? "—"}</span>
              </div>
            </>
          )}
        </div>

        {!detailed && (
          <Link
            className={styles.link}
            href={`/pais/${encodeURIComponent(country.name.common.toLowerCase())}`}
          >
            Ver página completa →
          </Link>
        )}
      </div>
    </div>
  );
}
