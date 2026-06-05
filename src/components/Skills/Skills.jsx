import styles from './Skills.module.css'

const skills = [
  { name: 'HTML', category: 'frontend' },
  { name: 'CSS', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'React', category: 'frontend' },
  { name: 'Angular', category: 'frontend' },
  { name: 'Python', category: 'backend' },
  { name: 'MongoDB', category: 'backend' },
  { name: 'n8n', category: 'tools' },
  { name: 'Git', category: 'tools' },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <h2>Skills</h2>
        <div className={styles.grid}>
          {skills.map(skill => (
            <span key={skill.name} className={`${styles.badge} ${styles[skill.category]}`}>
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
