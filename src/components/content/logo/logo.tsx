import { cva, type VariantProps } from 'class-variance-authority'
import { ComponentPropsWithRef } from 'react'

import KingspanLogo from '@/assets/kingspan-logo.svg'
import KingspanLogoMark from '@/assets/kingspan-logomark.svg'
import { cn } from '@/utils/cn'

import styles from './logo.module.css'

const logoVariants = cva(styles.base, {
    variants: {
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
        },
        variant: {
            light: styles.light,
            dark: styles.dark,
            inverse: styles.inverse,
        },
    },
    defaultVariants: {
        size: 'medium',
        variant: 'light',
    },
})

export type LogoProps = ComponentPropsWithRef<'div'> &
    VariantProps<typeof logoVariants>

export const Logo = ({ variant, size, className, ...props }: LogoProps) => {
    return (
        <div
            className={cn(
                logoVariants({
                    size,
                    variant,
                }),
                className
            )}
            {...props}
        >
            <KingspanLogo />
        </div>
    )
}

export const LogoMark = ({ variant, size, className, ...props }: LogoProps) => {
    return (
        <div
            className={cn(
                logoVariants({
                    size,
                    variant,
                }),
                className
            )}
            {...props}
        >
            <KingspanLogoMark />
        </div>
    )
}
