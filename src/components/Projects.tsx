import { featured, projects, type Project } from '../data/projects';
import ArchitectureDiagram from './ArchitectureDiagram';
import { ExternalIcon, GitHubIcon } from './Icons';
import styles from './Projects.module.css';

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className={`reveal ${styles.card}`}>
      <div className={styles.media}>
        <img src={p.image} alt={p.imageAlt} loading="lazy" width={1200} height={700} />
        {!p.liveUrl && <span className={styles.badge}>Live demo returning soon</span>}
      </div>
      <div className={styles.body}>
        <p className={styles.tagline}>{p.tagline}</p>
        <h3 className={styles.name}>{p.name}</h3>
        <p className={styles.desc}>{p.description}</p>
        <ul className={styles.highlights}>
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="tags" aria-label="Technologies">
          {p.stack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className={styles.links}>
          {p.liveUrl && (
            <a className="btn btn--primary" href={p.liveUrl} target="_blank" rel="noreferrer">
              <ExternalIcon /> Live demo
            </a>
          )}
          {p.repoUrl && (
            <a className="btn" href={p.repoUrl} target="_blank" rel="noreferrer">
              <GitHubIcon /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section--muted">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow">Projects</span>
          <h2 className={`section-title ${styles.heading}`}>Selected work</h2>
        </div>

        <article className={`reveal ${styles.featured}`} aria-labelledby="featured-title">
          <div className={styles.featuredHead}>
            <div>
              <span className={styles.flag}>Featured case study</span>
              <h3 id="featured-title" className={styles.featuredName}>
                {featured.name}
              </h3>
              <p className={styles.featuredTagline}>{featured.tagline}</p>
            </div>
            <p className={styles.role}>{featured.role}</p>
          </div>

          <p className={styles.summary}>{featured.summary}</p>

          <div className={styles.apps}>
            {featured.apps.map((a) => (
              <div key={a.name} className={styles.app}>
                <strong>{a.name}</strong>
                <span>{a.detail}</span>
              </div>
            ))}
          </div>

          <ArchitectureDiagram />

          <div className={styles.split}>
            <div>
              <h4 className={styles.h4}>What I built</h4>
              <ul className={styles.highlights}>
                {featured.myWork.map((w) => (
                  <li key={w.slice(0, 30)}>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={styles.h4}>Engineering highlights</h4>
              <dl className={styles.eng}>
                {featured.engineering.map((e) => (
                  <div key={e.title}>
                    <dt>{e.title}</dt>
                    <dd>{e.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className={styles.featuredFoot}>
            <ul className="tags" aria-label="Technologies">
              {featured.stack.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
            <p className={styles.note}>{featured.note}</p>
          </div>
        </article>

        <div className={styles.grid}>
          {projects.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
