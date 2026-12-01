import SkillList from './SkillList';
import styles from './ProfileCard.module.css';

// Props are destructured in the parameter list.
// isAvailable defaults to true, skills defaults to [], children holds any extra content.
function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children,
}) {
  // Two CSS Module classes combined: one base class + one chosen by isAvailable
  const cardClass = `${styles.card} ${isAvailable ? styles.available : styles.unavailable}`;

  return (
    <article className={cardClass}>
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.role}>{role}</p>
      <p className={styles.email}>{email}</p>

      {!isAvailable && <p className={styles.notAvailable}>Not available</p>}

      <SkillList skills={skills} />

      <div className={styles.track}>
        {/* Inline style: the width depends on the level prop */}
        <div className={styles.bar} style={{ width: `${level}%` }} />
      </div>
      <p className={styles.levelText}>Skill level: {level}%</p>

      {/* children: extra content written between the card's tags by the parent */}
      {children}

      <button className={styles.button} onClick={() => onContact(name)}>
        Contact
      </button>
    </article>
  );
}

export default ProfileCard;
