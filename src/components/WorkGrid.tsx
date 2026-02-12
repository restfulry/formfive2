import Image from "next/image";
import styles from "./WorkGrid.module.css";
import { workProjects } from "@/data/site";
import { Reveal } from "./Reveal";

export const WorkGrid = () => {
  if (workProjects.length === 0) {
    return (
      <div className={styles.empty}>
        Portfolio coming soon. We are curating the latest work for you.
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {workProjects.map((project, index) => (
        <Reveal key={project.title} delayMs={index * 100}>
          <a
            className={styles.card}
            href={project.vimeoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles.imageWrap}>
              <Image
                src={project.thumbSrc}
                alt={project.title}
                width={640}
                height={420}
              />
            </div>
            <div className={styles.meta}>
              <div className={styles.title}>{project.title}</div>
              <div className={styles.category}>{project.category}</div>
              <div className={styles.year}>{project.year}</div>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
};
