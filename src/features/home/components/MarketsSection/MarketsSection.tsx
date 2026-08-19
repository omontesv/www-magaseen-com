import { Container } from '@/components/ui'

import { HOME_MARKETS } from '../../data/markets.data'
import { MarketCard } from '../MarketCard'

import styles from './MarketsSection.module.css'

export function MarketsSection() {
  return (
    <section
      className={styles.section}
      aria-labelledby="markets-title"
    >
      <Container>
        <header className={styles.header}>
          <div className={styles.label}>
            <span>03</span>
            <p>MERCADOS / USOS</p>
          </div>

          <div className={styles.heading}>
            <h2
              id="markets-title"
              className={styles.title}
            >
              Hecho para
              <br />
              estar donde
              <span> sucede.</span>
            </h2>

            <p className={styles.intro}>
              Producción textil pensada para
              distintos contextos, escalas y
              formas de expresión.
            </p>
          </div>
        </header>

        <div className={styles.grid}>
          {HOME_MARKETS.map((market) => (
            <MarketCard
              key={market.id}
              market={market}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}