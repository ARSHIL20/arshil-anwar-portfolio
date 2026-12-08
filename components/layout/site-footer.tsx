import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import styles from './site-footer.module.scss';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.inner}`}>
        <div className={styles.identity}>
          <a className={styles.brand} href="#home" aria-label="AA. Arshil Anwar, home">AA<span>.</span></a>
          <div><strong>{profile.name}</strong><p className="meta">Full-Stack Developer</p></div>
        </div>
        <nav aria-label="Footer">
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          {profile.resume && <a href="/resume">Resume</a>}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>}
        </nav>
        <a href="#home" className="text-link">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
      <p className="shell meta">© {new Date().getFullYear()} Arshil Anwar</p>
    </footer>
  );
}
