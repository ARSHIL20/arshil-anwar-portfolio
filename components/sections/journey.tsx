import Link from 'next/link';
import { ArrowUpRight, GraduationCap, Plus } from 'lucide-react';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { hackathons } from '@/data/hackathons';
import styles from './journey.module.scss';

export function Journey() {
  return (
    <>
      <section id="experience" className={`section section-line ${styles.experience}`} aria-labelledby="experience-heading">
        <div className={`shell ${styles.split}`} data-entrance>
          <div data-entrance-item>
            <p className="kicker">Experience</p>
            <h2 id="experience-heading" className="heading">Mentorship &amp; <em>builds.</em></h2>
            <p className="lede">Leadership, internship coordination, and hands-on engineering across shipped prototypes.</p>
          </div>
          <div className={styles.timeline} data-entrance-item>
            {experience.map((entry) => (
              <details key={entry.title}>
                <summary>
                  <span><span className="kicker">{entry.context}</span><strong>{entry.title}</strong></span>
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p className="lede">{entry.contribution}</p>
                <p className="meta">{entry.tools}</p>
                {entry.project && (
                  <Link href={`/projects/${entry.project}`} className="text-link">
                    Related project <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className={`section ${styles.education}`} aria-labelledby="education-heading">
        <div className={`shell ${styles.split}`} data-entrance>
          <div className={styles.eduIntro} data-entrance-item>
            <p className="kicker">Education</p>
            <h2 className="heading" id="education-heading">Academic <em>foundation.</em></h2>
            <p className="lede">Computer applications degree and schooling in Prayagraj, building strong engineering fundamentals.</p>
            <div className={styles.courseworkPanel}>
              <div className={styles.courseworkMeta}>
                <div className={styles.schoolIcon}><GraduationCap size={22} aria-hidden="true" /></div>
                <div>
                  <span className="kicker">Current Program</span>
                  <p className={styles.courseworkSub}>{education.location}</p>
                </div>
              </div>
              <h4>Relevant coursework</h4>
              <ul>{education.coursework.map((subject) => <li key={subject}>{subject}</li>)}</ul>
            </div>
          </div>
          <div className={styles.school} data-entrance-item>
            <div className={styles.eduLines}>
              {education.entries.map((item) => (
                <div key={item.degree} className={styles.eduRow}>
                  <div className={styles.eduTop}>
                    <h3>{item.degree}</h3>
                    <span className={styles.eduPeriod}>{item.period}</span>
                  </div>
                  <p className={styles.eduInst}>{item.institution}</p>
                  <p className={styles.eduDetail}>{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="hackathons" className={`section section-line ${styles.hackathons}`} aria-labelledby="hackathon-heading">
        <div className="shell">
          <div className={styles.hackathonHead}>
            <div>
              <p className="kicker">Hackathons · 7+ participations</p>
              <h2 className="heading" id="hackathon-heading">Building <em>under deadlines.</em></h2>
            </div>
            <p className="lede">Competed across 7+ hackathons including two Smart India Hackathons, IIT Dhanbad (Web &amp; Android tracks), and Vibe India.</p>
          </div>
          <div className={styles.eventsGrid}>
            {hackathons.map((event) => (
              <article key={event.name} className={styles.eventCard}>
                <p className="kicker">{event.year} · {event.team}</p>
                <h3>{event.name}</h3>
                <p className={styles.brief}>{event.brief}</p>
                <p className="lede">{event.summary}</p>
                <dl>
                  <div><dt>Role</dt><dd>{event.role}</dd></div>
                  <div><dt>Outcome</dt><dd>{event.outcome}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
