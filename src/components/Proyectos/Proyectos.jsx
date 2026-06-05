import styles from './Proyectos.module.css'
import { proyectos } from '../../data/proyectos'

export default function Proyectos() {
  return (
    <section id="proyectos" className={styles.section}>
      <div className="container">
        <h2>Proyectos</h2>
        <div className={styles.grid}>
          {proyectos.map(p => (
            <article key={p.nombre} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.nombre}>{p.nombre}</h3>
                <span className={`${styles.tipo} ${styles[p.tipo]}`}>{p.tipo}</span>
              </div>
              <p className={styles.descripcion}>{p.descripcion}</p>
              <div className={styles.tech}>
                {p.tech.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.githubLink}
                >
                  Ver en GitHub →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
