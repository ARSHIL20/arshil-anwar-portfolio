'use client';

import { useState } from 'react';
import { Braces, CodeXml, Cpu, Database, Layers3, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { skills } from '@/data/skills';
import styles from './skills.module.scss';

const icons = [CodeXml, Layers3, Braces, Database, Cpu, Smartphone];

export function Skills() {
  const [current, setCurrent] = useState(skills[0].id);

  return (
    <section id="skills" aria-labelledby="skills-heading" className={`section section-line ${styles.section}`}>
      <div className="shell" data-entrance>
        <div className={styles.head} data-entrance-item>
          <div><p className="kicker">Skills</p><h2 className="heading" id="skills-heading">Tools I <em>build with.</em></h2></div>
          <p className="lede">Explore the technologies I’ve used across web development, Android and applied AI.</p>
        </div>
        <Tabs value={current} onValueChange={setCurrent} className={styles.tabs}>
          <TabsList aria-label="Skill categories" className={styles.list}>
            {skills.map((skill, index) => {
              const Icon = icons[index % icons.length];
              return <TabsTrigger className={styles.trigger} key={skill.id} value={skill.id}>
                <Icon size={17} aria-hidden="true" />{skill.name}
              </TabsTrigger>;
            })}
          </TabsList>
          {skills.map((skill) => (
            <TabsContent className={styles.panel} key={skill.id} value={skill.id}>
              <motion.div key={current} initial={false} animate={{ x: 0, opacity: 1 }} transition={{ duration: .26 }}>
                <h3>{skill.name}</h3>
                <p className="lede">{skill.description}</p>
                <ul className={styles.stack} aria-label={`${skill.name} technologies`}>
                  {skill.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
