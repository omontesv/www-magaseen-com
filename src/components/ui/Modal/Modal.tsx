import type { ReactNode } from 'react'

import * as Dialog from '@radix-ui/react-dialog'
import { FiX } from 'react-icons/fi'

import { IconButton } from '@/components/ui/IconButton'
import { Overlay } from '@/components/ui/Overlay'

import styles from './Modal.module.css'

type ModalSize =
  | 'sm'
  | 'md'
  | 'lg'

interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void

  title: string
  description?: string

  children: ReactNode
  footer?: ReactNode

  size?: ModalSize
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = 'md',
}: ModalProps) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
    >
      <Dialog.Portal>
        <Overlay />

        <Dialog.Content
          className={[
            styles.modal,
            styles[size],
          ].join(' ')}
        >
          <header className={styles.header}>
            <div className={styles.heading}>
              <Dialog.Title
                className={styles.title}
              >
                {title}
              </Dialog.Title>

              {description && (
                <Dialog.Description
                  className={styles.description}
                >
                  {description}
                </Dialog.Description>
              )}
            </div>

            <Dialog.Close asChild>
              <IconButton
                label="Cerrar ventana"
                size="sm"
              >
                <FiX size={20} />
              </IconButton>
            </Dialog.Close>
          </header>

          <div className={styles.body}>
            {children}
          </div>

          {footer && (
            <footer className={styles.footer}>
              {footer}
            </footer>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}