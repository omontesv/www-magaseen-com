import type { HomeMarket } from '../../data/markets.data'

import styles from './MarketCard.module.css'

interface MarketCardProps {
  market: HomeMarket
}

export function MarketCard({
  market,
}: MarketCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.number}>
        {market.number}
      </span>

      <div className={styles.content}>
        <h3 className={styles.title}>
          {market.title}
        </h3>

        <p className={styles.description}>
          {market.description}
        </p>
      </div>
    </article>
  )
}