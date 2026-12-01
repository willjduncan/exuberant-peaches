import { profile } from '../data/profile';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from './Icons';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.meta}>
            {profile.role}
            <span className={styles.dot} aria-hidden>
              ·
            </span>
            <MapPinIcon className={styles.pin} />
            {profile.location}
          </p>

          <h1 className={styles.title}>
            Hi, I’m Will. I build dependable software, <em>from the database up.</em>
          </h1>

          <p className={styles.summary}>{profile.summary}</p>

          <ul className={styles.stack} aria-label="Core stack">
            {profile.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className={styles.ctas}>
            <a className="btn btn--primary" href="#projects">
              View my work
            </a>
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
              <FileIcon /> Résumé
            </a>
            <div className={styles.socials}>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={styles.social}
              >
                <GitHubIcon />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={styles.social}
              >
                <LinkedInIcon />
              </a>
              <a href={profile.links.email} aria-label="Email" className={styles.social}>
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.photoWrap}>
          <img
            className={styles.photo}
            src={profile.photo}
            alt="Portrait of Will Duncan"
            width={1000}
            height={1341}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
