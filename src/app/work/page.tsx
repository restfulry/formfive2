import { Section } from "@/components/Section";
import { WorkGrid } from "@/components/WorkGrid";
import styles from "./Work.module.css";

export default function WorkPage() {
  return (
    <div className={styles.page}>
      <Section>
        <div className={styles.hero}>
          <h1>Selected Work</h1>
          <p>
            A curated look at our most recent campaigns, brand stories, and
            documentary-led productions. Crafted to move audiences and drive
            action.
          </p>
        </div>
      </Section>
      <Section>
        <WorkGrid />
      </Section>
    </div>
  );
}
