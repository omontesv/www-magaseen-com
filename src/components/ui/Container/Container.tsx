import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from 'react'

import styles from './Container.module.css'

type ContainerSize =
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | 'full'

interface ContainerProps<
  T extends ElementType = 'div',
> {
  as?: T
  children: ReactNode
  size?: ContainerSize
  className?: string
}

export function Container<
  T extends ElementType = 'div',
>({
  as,
  children,
  size = 'xl',
  className = '',
  ...props
}: ContainerProps<T> &
  Omit<
    ComponentPropsWithoutRef<T>,
    keyof ContainerProps<T>
  >) {
  const Component = as ?? 'div'

  const classNames = [
    styles.container,
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component
      className={classNames}
      {...props}
    >
      {children}
    </Component>
  )
}