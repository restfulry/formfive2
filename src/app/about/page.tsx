import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import styles from "./About.module.css";
import { about } from "@/data/site";

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Section>
        <div className={styles.hero}>
          <h1>About Form Five</h1>
          <p>{about.story}</p>
        </div>
      </Section>

      <Section>
        <Reveal>
          <h2 className={styles.sectionTitle}>Values</h2>
        </Reveal>
        <div className={styles.values}>
          {about.values.map((value) => (
            <div key={value} className={styles.valueCard}>
              {value}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal>
          <h2 className={styles.sectionTitle}>Team</h2>
        </Reveal>
        <div className={styles.team}>
          {about.team.map((member) => (
            <div key={member.name} className={styles.teamCard}>
              <div className={styles.teamName}>{member.name}</div>
              <div className={styles.teamRole}>{member.role}</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
