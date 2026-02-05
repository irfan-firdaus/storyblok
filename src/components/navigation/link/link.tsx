import { cva, type VariantProps } from 'class-variance-authority'
import {
    cloneElement,
    type ComponentProps,
    type ReactNode,
    isValidElement,
    ReactElement,
} from 'react'


import { Slot } from '@/components/utility/slot'
import { cn } from '@/utils/cn'

import styles from './link.module.css'

const linkVariants = cva(styles.base, {
    variants: {
        variant: {
            primary: styles.primary,
            inverse: styles.inverse,
        },
        disabled: {
            true: styles.disabled,
        },
        underline: {
            true: styles.underline,
        },
    },
    defaultVariants: {
        variant: 'primary',
        underline: true,
    },
})
export interface LinkProps
    extends ComponentProps<'a'>, VariantProps<typeof linkVariants> {
    asChild?: boolean
    disabled?: boolean
    icon?: ReactNode
    iconPosition?: 'trailing' | 'leading'
}

/**
 * Links are used to navigate users to another page, section, or resource. They are typically inline elements within text, but may also be used as standalone navigational actions when the primary intent is navigation rather than triggering a system action (use a button for that).
 */
export const Link = ({
    asChild,
    ref,
    disabled,
    href,
    target,
    children,
    className = '',
    icon,
    iconPosition,
    variant,
    underline = true,
    ...props
}: LinkProps) => {
    const RouterLink = asChild ? Slot : 'a'

    const labelContent =
        asChild && isValidElement(children)
            ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (children as ReactElement<any>).props.children
            : children

    const linkContent = (
        <span
            className={cn(
                styles['content-wrapper'],
                iconPosition && styles['with-icon']
            )}
            {...(iconPosition && { 'data-icon-pos': iconPosition })}
        >
            {icon && (
                <span className={styles.icon} aria-hidden="true">
                    {icon}
                </span>
            )}
            {labelContent}
        </span>
    )

    if (href && !disabled) {
        // External link
        if (target) {
            return (
                <a
                    href={href}
                    target={target}
                    rel="nofollow noopener"
                    ref={ref}
                    className={cn(
                        linkVariants({ variant, underline }),
                        className
                    )}
                    {...props}
                >
                    {linkContent}
                </a>
            )
        }

        // Internal link.
        return (
            <RouterLink
                href={href}
                ref={ref}
                className={cn(linkVariants({ variant, underline }), className)}
                {...props}
            >
                {asChild
                    ? isValidElement(children)
                        ? cloneElement(children, undefined, linkContent)
                        : children
                    : linkContent}
            </RouterLink>
        )
    }

    return (
        <span
            ref={ref}
            className={cn(
                linkVariants({ variant, underline, disabled }),
                className
            )}
            {...props}
        >
            {linkContent}
        </span>
    )
}
