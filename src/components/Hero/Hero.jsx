import foto from '../../assets/foto.jpeg'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <p className={styles.greeting}>Hola, soy</p>
          <h1 className={styles.name}>Adrián Sanpedro</h1>
          <h2 className={styles.title}>
            Desarrollador Web &amp; <span className={styles.accent}>Automatizaciones con IA</span>
          </h2>
          <p className={styles.sub}>
            Estudiante de Ingeniería en Sistemas en Universidad de Caldas.
            Construyo chatbots, aplicaciones web y soluciones reales con React, n8n y Python.
          </p>
          <div className={styles.actions}>
            <a href="#proyectos" className={styles.btnPrimary}>Ver proyectos</a>
            <a href="#contacto" className={styles.btnSecondary}>Contáctame</a>
          </div>
        </div>
        <div className={styles.imageWrap}>
          <img src={foto} alt="Adrián Sanpedro" className={styles.foto} />
        </div>
      </div>
    </section>
  )
}
