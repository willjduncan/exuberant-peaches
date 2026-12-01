import { jobs } from '../data/experience';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">Shipping software that moves the numbers.</h2>
          <p className="section-lede">
            Over four years of building production systems, from freight-logistics APIs handling
            thousands of loads a week to a greenfield platform on Azure.
          </p>
        </div>

        <ol className={styles.timeline}>
          {jobs.map((job) => (
            <li key={job.company} className={`reveal ${styles.item}`}>
              <div className={styles.when}>
                <span className={styles.dates}>{job.dates}</span>
                <span className={styles.location}>{job.location}</span>
              </div>

              <article className={styles.card}>
                <header className={styles.head}>
                  <h3>{job.title}</h3>
                  <p className={styles.company}>{job.company}</p>
                </header>

                {job.stats && (
                  <dl className={styles.stats}>
                    {job.stats.map((s) => (
                      <div key={s.label} className={styles.stat}>
                        <dt>{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className={styles.bullets}>
                  {job.bullets.map((b) => (
                    <li key={b.slice(0, 32)}>{b}</li>
                  ))}
                </ul>

                <ul className="tags" aria-label="Technologies">
                  {job.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
