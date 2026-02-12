import Image from "next/image";
import styles from "./StudioBlock.module.css";
import { studio } from "@/data/site";
import { Reveal } from "./Reveal";

export const StudioBlock = () => {
  return (
    <div className={styles.wrapper}>
      <Reveal className={styles.text}>
        <h2 className={styles.title}>
          {studio.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p className={styles.body}>{studio.body}</p>
      </Reveal>
      <div className={styles.images}>
        {studio.imageSrcs.map((src, index) => (
          <Reveal key={src} delayMs={index * 120}>
            <div className={styles.imageWrap}>
              <Image src={src} alt="Studio still" width={520} height={380} />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
