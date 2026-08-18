import {
  forwardRef,
  useId,
} from 'react'

import type {
  InputHTMLAttributes,
} from 'react'

import styles from './Input.module.css'

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<
  HTMLInputElement,
  InputProps
>(function Input(
  {
    label,
    error,
    hint,
    id,
    className = '',
    ...props
  },
  ref,
) {
  const generatedId = useId()

  const inputId =
    id ?? `input-${generatedId}`

  const descriptionId =
    error || hint
      ? `${inputId}-description`
      : undefined

  return (
    <div className={styles.field}>
      {label && (
        <label
          htmlFor={inputId}
          className={styles.label}
        >
          {label}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        className={[
          styles.input,
          error ? styles.errorInput : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-invalid={Boolean(error)}
        aria-describedby={descriptionId}
        {...props}
      />

      {(error || hint) && (
        <p
          id={descriptionId}
          className={
            error
              ? styles.error
              : styles.hint
          }
        >
          {error ?? hint}
        </p>
      )}
    </div>
  )
})