import { cva, VariantProps } from 'class-variance-authority'
import { ComponentProps, ElementType } from 'react'

import { cn } from '@/utils/cn'

import styles from './spacing.module.css'

const spacingVariant = cva(styles.base, {
    variants: {
        size: {
            'extra-extra-small': styles['extra-extra-small'],
            'extra-small': styles['extra-small'],
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
            'extra-large': styles['extra-large'],
        },
        direction: {
            row: styles.row,
            column: styles.column,
        },
    },
    defaultVariants: {
        size: 'small',
        direction: 'column',
    },
})

type SpacingProps<C extends ElementType> = { as?: C } & VariantProps<
    typeof spacingVariant
> &
    ComponentProps<C>

/**
 * Use the `Spacing` wrapper to apply gaps between elements to maintain visual consistency.
 */
export const Spacing = <T extends ElementType = 'div'>({
    as,
    size,
    className,
    children,
    direction,
    ...props
}: SpacingProps<T>) => {
    const Element = as || 'div'

    return (
        <Element
            className={cn(spacingVariant({ size, direction }), className)}
            {...props}
        >
            {children}
        </Element>
    )
}

export default Spacing
