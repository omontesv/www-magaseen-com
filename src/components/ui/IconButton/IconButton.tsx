import type {
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'

import styles from './IconButton.module.css'

type IconButtonSize =
  | 'sm'
  | 'md'
  | 'lg'

interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  label: string
  size?: IconButtonSize
}

export function IconButton({
  children,
  label,
  size = 'md',
  className = '',
  ...props
}: IconButtonProps) {
  const classNames = [
    styles.button,
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={classNames}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  )
}