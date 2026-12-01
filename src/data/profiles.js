// Fixed data for the Developer Profiles page (no API needed in this lab).
// Note: profile 4 has NO "skills" field on purpose, to prove the default prop ([]) works.
// Profile 3 is not available, so its card shows the grey style.
// Profile 1 has a "note", which is passed to ProfileCard through the children prop.
export const profiles = [
  {
    id: 1,
    name: 'Hamza Tariq',
    role: 'Front-End Developer',
    level: 80,
    isAvailable: true,
    skills: ['React', 'CSS', 'JavaScript'],
    email: 'hamza@example.com',
    note: 'Mentor of the month',
  },
  {
    id: 2,
    name: 'Zoya Ahmed',
    role: 'Back-End Developer',
    level: 90,
    isAvailable: true,
    skills: ['NestJS', 'PostgreSQL', 'TypeORM', 'Node.js'],
    email: 'zoya@example.com',
  },
  {
    id: 3,
    name: 'Bilal Raza',
    role: 'Full-Stack Developer',
    level: 65,
    isAvailable: false,
    skills: ['React', 'NestJS', 'Docker'],
    email: 'bilal@example.com',
  },
  {
    id: 4,
    name: 'Usman Farooq',
    role: 'UI/UX Designer',
    level: 55,
    // no skills field: SkillList will show "No skills listed"
    email: 'usman@example.com',
  },
  {
    id: 5,
    name: 'Amna Sheikh',
    role: 'DevOps Engineer',
    level: 72,
    isAvailable: false,
    skills: ['Linux', 'Git', 'CI/CD'],
    email: 'amna@example.com',
  },
  {
    id: 6,
    name: 'Saad Mahmood',
    role: 'Mobile Developer',
    level: 48,
    skills: ['Flutter', 'Dart'],
    email: 'saad@example.com',
  },
];
