import styles from './AboutMe.module.css';

// ---- Task 2: every JSX feature in one place ----

// Things calculated OUTSIDE the component function (they must not change while rendering)
const today = new Date().toLocaleDateString(); // the current date
const hour = new Date().getHours();

// Data kept in variables (EDIT these to your own details)
const name = 'Mudasser Khan';
const department = 'Computer Science';
const semester = 5 ;
const startYear = 2023;
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'NestJS'];

// Change this to false to make the "Open to work" message disappear (screenshot 2)
const isOpenToWork = false;

// A normal function used inside JSX
const formatName = (n) => n.toUpperCase();

// An inline style object: camelCase property names
const nameStyle = {
  color: '#d1fae5',
  fontSize: '1.6rem',
  backgroundColor: '#064e3b',
  padding: '6px 12px',
  borderRadius: '8px',
};

function AboutMe() {
  const graduationYear = startYear + 4; // a calculation

  return (
    // Fragment: no extra wrapper element is added to the page
    <>
      {/* This is a JSX comment */}
      <section className={styles.about}>
        <h2 style={nameStyle}>About Me: {formatName(name)}</h2>

        <p className={styles.greeting}>
          {/* Ternary expression */}
          {hour < 12 ? 'Good morning' : 'Good afternoon'}! Today is {today}.
        </p>

        <p>
          Department: {department} | Semester: {semester}
        </p>
        <p>
          Started in {startYear}, expected graduation: {graduationYear}
        </p>

        {/* Logical AND: shown only when isOpenToWork is true */}
        {isOpenToWork && <p className={styles.open}>Open to work</p>}

        <h3>My skills</h3>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default AboutMe;
