import { Link } from 'react-router-dom'

import { Button, Container } from '@/components/ui'

import styles from './EssentialProduct.module.css'

const PRODUCT_FEATURES = [
  'Corte oversize',
  'Cuello reforzado',
  'Hombro caído',
  'Costuras reforzadas',
] as const

export function EssentialProduct() {
  return (
    <section
      className={styles.section}
      aria-labelledby="essential-product-title"
    >
      <Container>
        <div className={styles.grid}>
          <div
            className={styles.visual}
            aria-hidden="true"
          >
            <div className={styles.visualMeta}>
              <span>ESSENTIAL / 01</span>
              <span>MAGASEEN®</span>
            </div>

            <div className={styles.garment}>
              <span className={styles.garmentLabel}>
                ESSENTIAL
              </span>
            </div>

            <span className={styles.visualCaption}>
              OVERSIZE / HEAVYWEIGHT
            </span>
          </div>

          <div className={styles.content}>
            <p className={styles.eyebrow}>
              PRODUCTO ESENCIAL
            </p>

            <h2
              id="essential-product-title"
              className={styles.title}
            >
              Construida para
              <span> durar.</span>
            </h2>

            <p className={styles.description}>
              Una silueta amplia con estructura,
              caída y resistencia pensada para
              funcionar como prenda final o como
              base para personalización.
            </p>

            <div className={styles.compositions}>
              <article className={styles.composition}>
                <span className={styles.weight}>
                  200
                </span>

                <div>
                  <strong>GSM</strong>

                  <p>
                    50% algodón
                    <br />
                    50% poliéster
                  </p>
                </div>
              </article>

              <article className={styles.composition}>
                <span className={styles.weight}>
                  250
                </span>

                <div>
                  <strong>GSM</strong>

                  <p>
                    100% algodón
                  </p>
                </div>
              </article>
            </div>

            <ul
              className={styles.features}
              aria-label="Características del producto"
            >
              {PRODUCT_FEATURES.map((feature) => (
                <li key={feature}>
                  <span aria-hidden="true">+</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Link to="/tienda/playeras-oversize">
                <Button
                  variant="light"
                  size="lg"
                >
                  Ver colección
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}