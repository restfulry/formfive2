"use client";

import { useEffect, useState } from "react";
import styles from "./HeroVideo.module.css";
import { hero } from "@/data/site";
import { Reveal } from "./Reveal";
import Link from "next/link";

export const HeroVideo = () => {
  const [playVideo, setPlayVideo] = useState(true);
  const vimeoMatch = hero.vimeoUrl.match(/vimeo\.com\/(\d+)(?:\/([a-zA-Z0-9]+))?/);
  const vimeoId = vimeoMatch ? vimeoMatch[1] : "";
  const vimeoHash = vimeoMatch && vimeoMatch[2] ? vimeoMatch[2] : "";
  const vimeoEmbedUrl = vimeoId
    ? `https://player.vimeo.com/video/${vimeoId}?${
        vimeoHash ? `h=${vimeoHash}&` : ""
      }background=1&autoplay=1&muted=1&loop=1&byline=0&title=0&portrait=0`
    : "";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPlayVideo(false);
    }

    const handler = () => setPlayVideo(!media.matches);
    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }, []);

  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${hero.posterSrc})` }}
    >
      {playVideo && vimeoEmbedUrl ? (
        <div className={styles.videoFrame}>
          <iframe
            src={vimeoEmbedUrl}
            title="Form Five Hero Video"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : null}
      <div className={styles.overlay}>
        <Reveal className={styles.text}>
          <h1 className={styles.title}>
            {hero.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className={styles.subtitle}>{hero.subtitle}</p>
          <Link href="/contact" className={styles.cta}>
            {hero.cta}
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
