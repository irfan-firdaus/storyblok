import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import type { ComponentPropsWithRef, ReactNode } from 'react'

import { paths } from '@/config/paths'
import { cn } from '@/utils/cn'

import styles from './fallback.module.css'

const fallbackVariants = cva(styles.base, {
    variants: {
        variant: {
            component: styles.component,
            global: styles.global,
        },
        layout: {
            stacked: styles.stacked,
            horizontal: styles.horizontal,
        },
    },
    defaultVariants: {
        variant: 'component',
        layout: 'stacked',
    },
})

type FallbackProps = ComponentPropsWithRef<'div'> &
    VariantProps<typeof fallbackVariants> & {
        title?: string
        message?: string
        reset?: () => void
        showHomeLink?: boolean
        children?: ReactNode
    }

export const Fallback = ({
    className,
    variant,
    layout,
    title,
    message,
    reset,
    showHomeLink = false,
    children,
    ...props
}: FallbackProps) => {
    const isGlobal = variant === 'global'

    const defaultTitle = isGlobal
        ? 'Something went wrong'
        : 'Failed to load component'
    const defaultMessage = isGlobal
        ? 'An unexpected error occurred. Please try refreshing the page.'
        : 'This component could not be loaded. Please try again later.'

    const hasActions = reset || showHomeLink || children

    return (
        <div
            className={cn(
                fallbackVariants({
                    variant,
                    layout,
                }),
                className
            )}
            {...props}
        >
            <h1 className={styles.title}>{title ?? defaultTitle}</h1>
            <p className={styles.message}>{message ?? defaultMessage}</p>
            {hasActions && (
                <div className={styles.actions}>
                    {reset && (
                        <button
                            type="button"
                            onClick={reset}
                            className={styles.reset}
                        >
                            Try again
                        </button>
                    )}
                    {showHomeLink && (
                        <Link
                            href={paths.home.getHref()}
                            className={styles.link}
                        >
                            Go to Home
                        </Link>
                    )}
                    {children}
                </div>
            )}
        </div>
    )
}
