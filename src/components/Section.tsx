import { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export const Section = ({ children, className, id }: SectionProps) => {
  const classes = [styles.section, className].filter(Boolean).join(" ");
  return (
    <section id={id} className={classes}>
      {children}
    </section>
  );
};
