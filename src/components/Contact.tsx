import type { ReactNode } from 'react';
import { profile } from '../data/profile';
import { BookIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import styles from './Contact.module.css';

const { links } = profile;

const channels: {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}[] = [
  { label: 'Email', value: links.emailLabel, href: links.email, icon: <MailIcon /> },
  {
    label: 'LinkedIn',
    value: 'in/will-j-duncan',
    href: links.linkedin,
    icon: <LinkedInIcon />,
    external: true,
  },
  {
    label: 'GitHub',
    value: '@willjduncan',
    href: links.github,
    icon: <GitHubIcon />,
    external: true,
  },
  { label: 'Résumé', value: 'PDF', href: profile.resume, icon: <FileIcon />, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="section section--muted">
      <div className={`container ${styles.wrap}`}>
        <div className="reveal">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let’s talk.</h2>
          <p className={styles.lede}>
            Whether it’s a role, a project, or a question about something here, my inbox is open.
            Email is the fastest way to reach me.
          </p>
          <a className="btn btn--primary" href={links.email}>
            <MailIcon /> Say hello
          </a>
        </div>

        <ul className={`reveal ${styles.list}`}>
          {channels.map((c) => (
            <li key={c.label}>
              <a
                className={styles.item}
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className={styles.icon}>{c.icon}</span>
                <span className={styles.text}>
                  <span className={styles.label}>{c.label}</span>
                  <span className={styles.value}>{c.value}</span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <a className={styles.item} href={links.author} target="_blank" rel="noreferrer">
              <span className={styles.icon}>
                <BookIcon />
              </span>
              <span className={styles.text}>
                <span className={styles.label}>Author site</span>
                <span className={styles.value}>willduncanauthor.com</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
