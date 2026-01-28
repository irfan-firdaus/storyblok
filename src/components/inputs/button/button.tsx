import { cva, type VariantProps } from 'class-variance-authority'
import {
    type ComponentPropsWithRef,
    ElementType,
    Fragment,
    ReactElement,
} from 'react'

import { Loading } from '@/components/utility/loading'
import { cn } from '@/utils/cn'

import styles from './button.module.css'

const buttonVariants = cva(styles.base, {
    variants: {
        variant: {
            primary: styles.primary,
            secondary: styles.secondary,
            surface: styles.surface,
            inverted: styles.inverted,
        },
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
        },
        submitting: {
            true: styles.submitting,
        },
    },
    defaultVariants: {
        variant: 'primary',
        size: 'medium',
    },
})

interface BaseProps<T extends ElementType>
    extends
        ComponentPropsWithRef<'button'>,
        VariantProps<typeof buttonVariants> {
    as?: T
    icon?: ReactElement
    iconPosition?: 'trailing' | 'leading'
    submitting?: boolean
    submittingText?: string
}

export type ButtonProps<T extends ElementType> = BaseProps<T> &
    Omit<ComponentPropsWithRef<T>, keyof BaseProps<T>>

/**
 * Buttons are used to trigger a clear action. Use them for primary calls-to-action (CTAs) or for important links where the user is expected to do something next.
 */
export const Button = <T extends ElementType = 'button'>({
    as,
    children,
    icon,
    iconPosition,
    className,
    size,
    submitting,
    submittingText,
    variant,
    disabled,
    ...props
}: ButtonProps<T>) => {
    const Element = as || 'button'

    const buttonContent = [
        icon ? <Fragment key="icon">{icon}</Fragment> : null,
        children && (
            <span key="text" className={styles.text}>
                {children}
            </span>
        ),
    ].filter(Boolean)

    if (iconPosition === 'trailing') {
        buttonContent.reverse()
    }

    return (
        <Element
            className={cn(
                buttonVariants({ variant, size, submitting }),
                className
            )}
            disabled={disabled || submitting}
            {...props}
        >
            {submitting !== undefined && (
                <span className={styles.loading} aria-hidden="true">
                    <Loading size="small" />
                    {submittingText && (
                        <span className={styles.text}>{submittingText}</span>
                    )}
                </span>
            )}
            <span className={styles.content}>{buttonContent}</span>
        </Element>
    )
}
