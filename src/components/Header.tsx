import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";
import { nav, hero } from "@/data/site";

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <Image
          src="/assets/logo/FORM FIVE.png"
          alt="Form Five"
          width={140}
          height={48}
          priority
        />
        <span className="sr-only">Form Five</span>
      </Link>
      <nav className={styles.nav}>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className={styles.navLink}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href="/contact" className={styles.cta}>
        {hero.cta}
      </Link>
    </header>
  );
};
