import type { ReactNode } from 'react'

import styles from './Badge.module.css'

type BadgeVariant =
  | 'default'
  | 'dark'
  | 'outline'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  const classNames = [
    styles.badge,
    styles[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classNames}>
      {children}
    </span>
  )
}