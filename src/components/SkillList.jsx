import SkillBadge from './SkillBadge';
import styles from './SkillList.module.css';

function SkillList({ skills = [] }) {
  // Early return: nothing to list
  if (skills.length === 0) {
    return <p className={styles.empty}>No skills listed</p>;
  }

  return (
    <div className={styles.list}>
      {skills.map((skill) => (
        <SkillBadge key={skill} text={skill} />
      ))}
    </div>
  );
}

export default SkillList;
