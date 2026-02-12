import styles from "./ServicesSteps.module.css";
import { services } from "@/data/site";
import { Reveal } from "./Reveal";

export const ServicesSteps = () => {
  return (
    <div className={styles.wrapper}>
      <Reveal>
        <h2 className={styles.title}>Full Service Video Production</h2>
      </Reveal>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <Reveal key={service.title} delayMs={index * 100}>
            <div className={styles.card}>
              <div className={styles.step}>Step {service.step}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardBody}>{service.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
