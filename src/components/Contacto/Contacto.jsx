import { useForm, ValidationError } from '@formspree/react'
import styles from './Contacto.module.css'

export default function Contacto() {
  const [state, handleSubmit] = useForm('xlgkgbal')

  return (
    <section id="contacto" className={styles.section}>
      <div className="container">
        <h2>Contacto</h2>
        <p className={styles.intro}>
          ¿Tenés un proyecto o querés hablar? Escribime.
        </p>
        {state.succeeded ? (
          <div className={styles.success}>
            Mensaje recibido. Te respondo pronto.
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="nombre">Nombre</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="correo">Correo</label>
                <input
                  id="correo"
                  type="email"
                  name="correo"
                  placeholder="tu@correo.com"
                  required
                />
                <ValidationError field="email" prefix="Correo" errors={state.errors} className={styles.error} />
              </div>
            </div>
            <div className={styles.field}>
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="¿En qué puedo ayudarte?"
                rows={5}
                required
              />
              <ValidationError field="message" prefix="Mensaje" errors={state.errors} className={styles.error} />
            </div>
            <button type="submit" className={styles.btn} disabled={state.submitting}>
              {state.submitting ? 'Enviando...' : 'Enviar mensaje'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
