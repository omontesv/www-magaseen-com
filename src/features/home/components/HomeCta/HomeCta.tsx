import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import {
  Button,
  Container,
} from '@/components/ui'

import styles from './HomeCta.module.css'

export function HomeCta() {
  return (
    <section
      className={styles.section}
      aria-labelledby="home-cta-title"
    >
      <Container>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            MAGASEEN® / PROJECTS
          </p>

          <h2
            id="home-cta-title"
            className={styles.title}
          >
            Tu proyecto.
            <br />
            Nuestra base.
          </h2>

          <div className={styles.bottom}>
            <p className={styles.description}>
              Desde una prenda esencial hasta
              una producción completa.
              Construimos soluciones para marcas,
              equipos, campañas y proyectos.
            </p>

            <div className={styles.actions}>
              <Link to="/tienda">
                <Button
                  size="lg"
                >
                  Explorar tienda
                </Button>
              </Link>

              <Link
                to="/servicios"
                className={styles.serviceLink}
              >
                Ver servicios

                <FiArrowUpRight
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}