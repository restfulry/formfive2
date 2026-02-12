import styles from "./Home.module.css";
import { HeroVideo } from "@/components/HeroVideo";
import { Section } from "@/components/Section";
import { ClientsMarquee } from "@/components/ClientsMarquee";
import { Positioning } from "@/components/Positioning";
import { Testimonial } from "@/components/Testimonial";
import { ServicesSteps } from "@/components/ServicesSteps";
import { StudioBlock } from "@/components/StudioBlock";
import { FinalCTA } from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <div className={styles.heroSection}>
        <HeroVideo />
      </div>

      <Section className={styles.sectionAlt}>
        <ClientsMarquee />
      </Section>

      <Section>
        <Positioning />
      </Section>

      <Section className={styles.sectionAlt}>
        <Testimonial />
      </Section>

      <Section>
        <ServicesSteps />
      </Section>

      <Section className={styles.sectionAlt}>
        <StudioBlock />
      </Section>

      <Section>
        <FinalCTA />
      </Section>
    </>
  );
}
