import styles from "./Footer.module.css";
import { contact } from "@/data/site";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.line}>
        <span>Form Five Video Production Company</span>
        <span>{contact.location}</span>
      </div>
      <div className={styles.line}>
        <span>{contact.email}</span>
        <span>{contact.phone}</span>
      </div>
      <div className={styles.copy}>
        © {new Date().getFullYear()} Form Five. All rights reserved.
      </div>
    </footer>
  );
};
