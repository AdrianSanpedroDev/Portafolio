import styles from './SobreMi.module.css'

export default function SobreMi() {
  return (
    <section id="sobre-mi" className={styles.section}>
      <div className="container">
        <h2>Sobre mí</h2>
        <div className={styles.content}>
          <p>
            Soy Sergio Adrián Sanpedro Pineda, estudiante de Ingeniería en Sistemas en la
            Universidad de Caldas (5to semestre), Manizales, Colombia.
          </p>
          <p>
            Me especializo en construir soluciones que resuelven problemas reales: chatbots
            para WhatsApp con n8n, aplicaciones web con React y sistemas potenciados con IA.
            Actualmente trabajo en <strong className={styles.highlight}>ReplyFast</strong>,
            un servicio de chatbots para negocios locales.
          </p>
          <p>
            No me interesa copiar plantillas. Me interesa entender el problema y encontrar
            la solución más directa y efectiva.
          </p>
        </div>
      </div>
    </section>
  )
}
