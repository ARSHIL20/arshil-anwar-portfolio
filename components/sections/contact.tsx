import dynamic from 'next/dynamic';
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '@/data/profile';
import styles from './contact.module.scss';

const ContactForm = dynamic(() => import('./contact-form').then((m) => m.ContactForm));

export function Contact() {
  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-heading">
      <div className={`shell ${styles.split}`} data-entrance>
        <div className={styles.info} data-entrance-item>
          <p className="kicker">Contact</p>
          <h2 className="heading" id="contact-heading">Let’s build something <em>meaningful.</em></h2>
          <p className="lede">
            Reach out about a project, a collaboration, or a question about my work. Connect directly on LinkedIn, GitHub, or email.
          </p>
          <div className={styles.socialGrid}>
            {profile.linkedin && (
              <a className={styles.socialCard} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span className={styles.socialIcon} aria-hidden="true"><Linkedin size={22} /></span>
                <span className={styles.socialText}>
                  <strong>LinkedIn</strong>
                  <span>Connect professionally</span>
                </span>
                <ArrowUpRight className={styles.socialArrow} size={18} aria-hidden="true" />
              </a>
            )}
            <a className={styles.socialCard} href={profile.github} target="_blank" rel="noopener noreferrer">
              <span className={styles.socialIcon} aria-hidden="true"><Github size={22} /></span>
              <span className={styles.socialText}>
                <strong>GitHub</strong>
                <span>Explore repositories</span>
              </span>
              <ArrowUpRight className={styles.socialArrow} size={18} aria-hidden="true" />
            </a>
            {profile.email && (
              <a className={styles.socialCard} href={`mailto:${profile.email}`}>
                <span className={styles.socialIcon} aria-hidden="true"><Mail size={22} /></span>
                <span className={styles.socialText}>
                  <strong>Email</strong>
                  <span>{profile.email}</span>
                </span>
                <ArrowUpRight className={styles.socialArrow} size={18} aria-hidden="true" />
              </a>
            )}
            {profile.phone && (
              <a className={styles.socialCard} href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
                <span className={styles.socialIcon} aria-hidden="true"><Phone size={22} /></span>
                <span className={styles.socialText}>
                  <strong>Phone</strong>
                  <span>{profile.phone}</span>
                </span>
                <ArrowUpRight className={styles.socialArrow} size={18} aria-hidden="true" />
              </a>
            )}
            {profile.resume && (
              <a className={`${styles.socialCard} ${styles.socialResume}`} href="/resume">
                <span className={styles.socialIcon} aria-hidden="true"><ArrowDownToLine size={22} /></span>
                <span className={styles.socialText}>
                  <strong>Resume</strong>
                  <span>View &amp; download</span>
                </span>
                <ArrowUpRight className={styles.socialArrow} size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className={styles.formPanel} data-entrance-item>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
