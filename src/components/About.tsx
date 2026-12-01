import { about } from '../data/profile';
import { education } from '../data/experience';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className="section section--muted">
      <div className={`container ${styles.grid}`}>
        <div className="reveal">
          <span className="eyebrow">About</span>
          <h2 className="section-title">Economist by training, engineer by choice.</h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className={styles.para}>
              {p}
            </p>
          ))}

          <h3 className={styles.subhead}>Education</h3>
          <ul className={styles.edu}>
            {education.map((e) => (
              <li key={e.school}>
                <span>
                  <strong>{e.school}</strong> · {e.credential}
                </span>
                <span className={styles.eduDetail}>{e.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className={`reveal ${styles.aside}`} aria-labelledby="beyond-title">
          <h3 id="beyond-title" className={styles.subhead}>
            Beyond the code
          </h3>
          <ul className={styles.facts}>
            {about.beyondCode.map((f) => (
              <li key={f.title} className={styles.fact}>
                <strong>{f.title}</strong>
                <span>
                  {f.href ? (
                    <>
                      Wrote and published{' '}
                      <a href={f.href} target="_blank" rel="noreferrer">
                        <em>Specks of Dust</em>
                      </a>
                      .
                    </>
                  ) : (
                    f.detail
                  )}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
