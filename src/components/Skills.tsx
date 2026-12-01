import { skills } from '../data/skills';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">The toolkit.</h2>
          <p className="section-lede">
            Strongest in C#/.NET, SQL, and TypeScript on Azure, and comfortable anywhere in the
            stack.
          </p>
        </div>
        <div className={styles.grid}>
          {skills.map((s) => (
            <div key={s.group} className={`reveal ${styles.group}`}>
              <h3 className={styles.title}>{s.group}</h3>
              <ul className="tags">
                {s.items.map((i) => (
                  <li key={i} className="tag">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
