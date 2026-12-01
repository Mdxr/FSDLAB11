import ProfileCard from './ProfileCard';
import styles from './ProfileList.module.css';

function ProfileList({ profiles, onContact }) {
  if (profiles.length === 0) {
    return <p className={styles.empty}>No profiles available.</p>;
  }

  return (
    <section className={styles.grid}>
      {profiles.map((profile) => (
        // key: the stable, unique id from the data (not the array index)
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {/* children prop: only profiles with a note get this extra paragraph */}
          {profile.note && <p className={styles.note}>{profile.note}</p>}
        </ProfileCard>
      ))}
    </section>
  );
}

export default ProfileList;
