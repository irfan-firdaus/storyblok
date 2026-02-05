import { cva, type VariantProps } from 'class-variance-authority'
import { ComponentPropsWithRef } from 'react'

import { cn } from '@/utils/cn'

import styles from './skeleton.module.css'

const skeletonVariants = cva(styles.base, {
    variants: {
        variant: {
            primary: styles.primary,
            secondary: styles.secondary,
        },
    },
    defaultVariants: {
        variant: 'primary',
    },
})

type SkeletonProps = ComponentPropsWithRef<'div'> &
    VariantProps<typeof skeletonVariants>

/** The `Skeleton` loading state should be used to reduce layout shifts before the actual content is available */
export const Skeleton = ({
    className = '',
    variant,
    children,
    ...props
}: SkeletonProps) => {
    return (
        <div
            className={cn(skeletonVariants({ variant }), className)}
            {...props}
        >
            {children}
        </div>
    )
}
