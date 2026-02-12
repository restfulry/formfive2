import Image from "next/image";
import styles from "./ClientsMarquee.module.css";
import { clients } from "@/data/site";
import { Reveal } from "./Reveal";

export const ClientsMarquee = () => {
  return (
    <Reveal className={styles.wrapper}>
      <div className={styles.heading}>Join the best</div>
      <div className={styles.grid}>
        {clients.map((client) => (
          <div key={client.name} className={styles.logoCard}>
            <Image
              src={client.logoSrc}
              alt={client.name}
              width={140}
              height={48}
              className={styles.logo}
            />
          </div>
        ))}
      </div>
    </Reveal>
  );
};
