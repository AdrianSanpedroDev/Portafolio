import styles from './Footer.module.css'
import { social } from '../../data/links'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>© 2026 Adrián Sanpedro</p>
        <div className={styles.links}>
          <a href={social.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
            GitHub
          </a>
          <a href={social.instagram} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Instagram
          </a>
          <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className={styles.link}>
            TikTok
          </a>
        </div>
      </div>
    </footer>
  )
}
