import Image from "next/image";
import Link from "next/link";
import { FiLayers } from "react-icons/fi";
import projectThumbnails from "@/app/resources/projectThumbnails.json";
import type { ShowcaseProject } from "@/app/resources/showcase";
import styles from "./ShowcaseCard.module.scss";

export function ShowcaseCard({ project, featured = false }: {
  project: ShowcaseProject;
  featured?: boolean;
}) {
  const thumbnail = projectThumbnails[project.slug as keyof typeof projectThumbnails];
  const image = thumbnail ? `/work/thumbnails/${project.slug}.webp` : project.image;
  const imageAlt = thumbnail ? thumbnail.steps.join(", then ") : project.imageAlt;
  const artwork = thumbnail ? "thumbnail" : project.flow ? "flow" : project.artwork;

  return (
    <article className={styles.card} data-featured={featured || undefined}>
      <Link href={`/work/${project.slug}`} className={styles.link}>
        <div className={styles.artwork} data-artwork={artwork}>
          {image ? (
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              sizes={featured ? "(max-width: 760px) 90vw, 680px" : "(max-width: 560px) 90vw, (max-width: 900px) 45vw, 380px"}
            />
          ) : project.flow ? (
            <ol className={styles.flow} aria-label="Project scope">
              {project.flow.map((part) => <li key={part}>{part}</li>)}
            </ol>
          ) : <FiLayers aria-hidden="true" />}
        </div>
        <div className={styles.copy}>
          <p className={styles.category}>{project.category}</p>
          <h3>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
          {project.tools && <p className={styles.tools}>{project.tools.join(" · ")}</p>}
          <span className={styles.action}>Read case study<span className={styles.srOnly}>, {project.title}</span></span>
        </div>
      </Link>
    </article>
  );
}
