export interface EducationEntry {
  degree: string;
  period: string;
  institution: string;
  details: string;
}

export const education = {
  qualification: 'Bachelor of Computer Applications (BCA)',
  institution: 'United Institute of Management, Prayagraj',
  location: 'Prayagraj, Uttar Pradesh · Expected 2027 · Third Year',
  coursework: ['Database Management Systems', 'Operating Systems', 'Design and Analysis of Algorithms', 'Java', 'Web & Mobile Engineering'],
  entries: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      period: 'Expected 2027',
      institution: 'United Institute of Management, Prayagraj',
      details: 'Third Year · Undergraduate Degree',
    },
    {
      degree: 'Class XII (Senior Secondary)',
      period: '2023',
      institution: 'YMCA Centenary School, Prayagraj',
      details: 'Senior Secondary Schooling',
    },
    {
      degree: 'Class X (Secondary)',
      period: '2021',
      institution: 'Jamuna Christian Junior High School, Prayagraj',
      details: 'Secondary Schooling',
    },
  ] satisfies EducationEntry[],
};
