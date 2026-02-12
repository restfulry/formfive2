"use client";

import { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import styles from "./Reveal.module.css";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

export const Reveal = ({ children, className, delayMs = 0 }: RevealProps) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const classes = [styles.reveal, inView ? styles.revealIn : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};
