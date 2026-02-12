import Link from "next/link";
import styles from "./FinalCTA.module.css";
import { cta } from "@/data/site";
import { Reveal } from "./Reveal";

export const FinalCTA = () => {
  return (
    <Reveal className={styles.wrapper}>
      <h2 className={styles.title}>
        {cta.titleLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h2>
      <p className={styles.body}>{cta.body}</p>
      <Link href="/contact" className={styles.cta}>
        {cta.cta}
      </Link>
    </Reveal>
  );
};
