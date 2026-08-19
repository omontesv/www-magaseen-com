import { Link } from 'react-router-dom'

import { Button, Container } from '@/components/ui'

import styles from './HomeHero.module.css'

export function HomeHero() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="home-hero-title"
    >
      <div className={styles.background}>
        <div
          className={styles.glow}
          aria-hidden="true"
        />
      </div>

      <Container className={styles.container}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            MAGASEEN® / ESSENTIALS
          </p>

          <h1
            id="home-hero-title"
            className={styles.title}
          >
            Esenciales con
            <span className={styles.titleAccent}>
              {' '}
              caída perfecta.
            </span>
          </h1>

          <p className={styles.description}>
            Prendas creadas para proyectos
            creativos, publicitarios e industriales.
            Diseñadas con atención al corte,
            consistencia y durabilidad.
          </p>

          <div className={styles.actions}>
            <Link to="/tienda">
              <Button
                variant="light"
                size="lg"
              >
                Explorar tienda
              </Button>
            </Link>

            <Link to="/servicios">
              <Button
                variant="outlineLight"
                size="lg"
              >
                Conocer servicios
              </Button>
            </Link>
          </div>
        </div>

        <div
          className={styles.visual}
          aria-hidden="true"
        >
          <div className={styles.orbit}>
            <span className={styles.orbitLabel}>
              MAGASEEN
            </span>
          </div>

          <div className={styles.symbol}>
            <span>M</span>
          </div>
        </div>
      </Container>

      <div className={styles.meta}>
        <span>MAQUILA</span>
        <span>DISEÑO</span>
        <span>ESTAMPADO</span>
      </div>
    </section>
  )
}