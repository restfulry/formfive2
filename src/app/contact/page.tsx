import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import styles from "./Contact.module.css";
import { contact } from "@/data/site";

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <Section>
        <div className={styles.hero}>
          <h1>Let’s Make Magic Together</h1>
          <p>
            Message us for your video and photo needs. We’d love to hear about
            your next project.
          </p>
        </div>
      </Section>

      <Section>
        <div className={styles.info}>
          <span>{contact.email}</span>
          <span>{contact.phone}</span>
          <span>{contact.location}</span>
        </div>
      </Section>

      <Section>
        <ContactForm />
      </Section>
    </div>
  );
}
