import type { SbBlokData } from '@storyblok/react/rsc'
import { storyblokEditable } from '@storyblok/react/rsc'

import type { Title as TitleBlok } from '@/storyblok-types'
import { cn } from '@/utils/cn'

import styles from './title.module.css'

interface TitleProps {
    blok: TitleBlok
}

const sizeStyles = {
    bodyXs: styles['body-xs'],
    bodySm: styles['body-sm'],
    bodyMd: styles['body-md'],
    bodyLg: styles['body-lg'],
    bodyXl: styles['body-xl'],
    headingXs: styles['heading-xs'],
    headingSm: styles['heading-sm'],
    headingMd: styles['heading-md'],
    headingLg: styles['heading-lg'],
    headingXl: styles['heading-xl'],
    heading2Xl: styles['heading-2xl'],
    heading3Xl: styles['heading-3xl'],
} as const

const colorStyles = {
    brand: styles.brand,
    surface: styles.surface,
    'surface-inverse': styles['surface-inverse'],
} as const

export const Title = ({ blok }: TitleProps) => {
    const Tag = blok.as === 'text' || !blok.as ? 'p' : blok.as

    return (
        <Tag
            {...storyblokEditable(blok as SbBlokData)}
            className={cn(
                styles.base,
                blok.size ? sizeStyles[blok.size] : styles['body-md'],
                blok.color ? colorStyles[blok.color] : styles.brand,
                blok.bold && (blok.as === 'text' || !blok.as) && styles.bold
            )}
        >
            {blok.text}
        </Tag>
    )
}
