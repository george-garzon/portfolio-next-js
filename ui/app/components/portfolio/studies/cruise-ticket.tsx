import styles from "./cruise-ticket.module.css";

/**
 * Cruise boarding pass for the home page CTA: flighty.com's compare-page ticket at its
 * measured size and spacing (see cruise-ticket.module.css), with cruise details and a
 * ship on the route line.
 */

const fields: { name: string; value: string; end?: boolean }[] = [
  { name: "Sail date", value: "Sat, 14 Mar" },
  { name: "Pier", value: "B4" },
  { name: "Voyage", value: "MS101" },
  { name: "Cabin", value: "9214", end: true },
];

export function CruiseTicket({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <div className={styles.stage}>
        <div role="img" aria-label="Cruise boarding pass from cruise line sites to Megaship" className={styles.ticket}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG artwork, nothing to optimise */}
          <img src="/portfolio/studies/ticket.svg" width={795} height={355} alt="" className={styles.art} />
          <div className={styles.details}>
            {fields.map((f) => (
              <div key={f.name} className={`${styles.field} ${f.end ? styles.end : ""}`}>
                <p className={styles.label}>{f.name}</p>
                <p className={styles.value}>{f.value}</p>
              </div>
            ))}
          </div>
          <div className={styles.route}>
            <div className={styles.places}>
              <div className={styles.field}>
                <p className={styles.label}>Embark</p>
                <p className={styles.place}>Cruise line sites</p>
              </div>
              <div className={`${styles.field} ${styles.end}`}>
                <p className={styles.label}>Disembark</p>
                <p className={styles.place}>Megaship</p>
              </div>
            </div>
            <div className={styles.codes}>
              <p className={styles.code}>CRZ</p>
              <p className={styles.code}>MEG</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
