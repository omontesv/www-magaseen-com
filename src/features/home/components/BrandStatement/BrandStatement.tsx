import { Container } from '@/components/ui'

import styles from './BrandStatement.module.css'

export function BrandStatement() {
  return (
    <section
      className={styles.section}
      aria-labelledby="brand-statement-title"
    >
      <Container>
        <div className={styles.grid}>
          <div className={styles.label}>
            <span className={styles.number}>
              01
            </span>

            <p>LA ESENCIA</p>
          </div>

          <div className={styles.content}>
            <h2
              id="brand-statement-title"
              className={styles.title}
            >
              Una prenda esencial.
              <br />
              Diseñada para convertirse
              en algo más.
            </h2>

            <div className={styles.copy}>
              <p>
                MAGASEEN desarrolla prendas
                pensadas como base para
                proyectos, marcas, campañas
                y experiencias.
              </p>

              <p>
                Corte, confección y materiales
                trabajan juntos para crear una
                silueta consistente y preparada
                para personalización.
              </p>
            </div>
          </div>
        </div>

        <div
          className={styles.metrics}
          aria-label="Características de MAGASEEN"
        >
          <article className={styles.metric}>
            <strong>200</strong>

            <span>
              GSM / MIX
            </span>
          </article>

          <article className={styles.metric}>
            <strong>250</strong>

            <span>
              GSM / COTTON
            </span>
          </article>

          <article className={styles.metric}>
            <strong>100%</strong>

            <span>
              ESSENTIAL
            </span>
          </article>
        </div>
      </Container>
    </section>
  )
}