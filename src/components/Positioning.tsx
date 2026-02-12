import styles from "./Positioning.module.css";
import { positioning } from "@/data/site";
import { Reveal } from "./Reveal";

export const Positioning = () => {
  return (
    <div className={styles.wrapper}>
      <Reveal className={styles.left}>
        <h2 className={styles.headline}>
          {positioning.headlineLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
      </Reveal>
      <Reveal className={styles.right} delayMs={120}>
        <div className={styles.industries}>{positioning.industriesTitle}</div>
        <div className={styles.industryLines}>
          {positioning.industriesLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <p className={styles.body}>{positioning.body}</p>
      </Reveal>
    </div>
  );
};
