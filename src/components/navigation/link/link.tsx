import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentProps, type ReactNode } from 'react'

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

    const linkContent = [
        icon && <span className={styles.icon}>{icon}</span>,
        children,
    ].filter(Boolean)

    if (iconPosition === 'trailing') {
        linkContent.reverse()
    }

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
                className={cn(
                    linkVariants({ variant, underline }),
                    className
                )}
                {...props}
            >
                {linkContent}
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
