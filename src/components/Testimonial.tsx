import styles from "./Testimonial.module.css";
import { testimonial } from "@/data/site";
import { Reveal } from "./Reveal";

export const Testimonial = () => {
  return (
    <Reveal className={styles.wrapper}>
      <blockquote className={styles.quote}>“{testimonial.quote}”</blockquote>
      <div className={styles.meta}>
        <span className={styles.name}>{testimonial.name}</span>
        <span className={styles.title}>{testimonial.title}</span>
      </div>
    </Reveal>
  );
};
