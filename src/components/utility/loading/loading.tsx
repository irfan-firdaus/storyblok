import { cva, type VariantProps } from 'class-variance-authority'
import { ComponentPropsWithRef } from 'react'

import { cn } from '@/utils/cn'

import styles from './loading.module.css'

const loadingVariants = cva(styles.base, {
    variants: {
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
        },
    },
    defaultVariants: {
        size: 'medium',
    },
})

interface LoadingProps
    extends VariantProps<typeof loadingVariants>,
        ComponentPropsWithRef<'div'> {
    label?: string
}

/**
 * Loading spinners are used when retrieving data or performing slow computations, and help to notify users that loading is underway.
 */
export const Loading = ({
    size,
    className,
    label = 'Loading',
    ...props
}: LoadingProps) => (
    <div
        role="status"
        aria-label={label}
        className={cn(loadingVariants({ size }), className)}
        {...props}
    />
)
