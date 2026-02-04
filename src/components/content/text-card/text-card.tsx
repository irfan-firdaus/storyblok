import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentPropsWithRef, ElementType } from 'react'

import { cn } from '@/utils/cn'

import styles from './text-card.module.css'

const textCardVariants = cva(styles.base, {
    variants: {
        variant: {
            transparent: styles.transparent,
            neutral: styles.neutral,
        },
    },
})

type TextCardProps = ComponentPropsWithRef<'div'> &
    VariantProps<typeof textCardVariants>

/**
 * `TextCards` are used to present short blocks of textual information as a visually distinct, contained unit. They help separate related text from surrounding content, support scannability, and draw attention to key messages, explanations, or summaries.
 */
export const TextCard = ({
    variant = 'transparent',
    children,
    className,
    ...props
}: TextCardProps) => {
    return (
        <div
            className={cn(textCardVariants({ variant }), className)}
            {...props}
        >
            <div className={styles.content}>{children}</div>
        </div>
    )
}

type TextCardHeadingProps = ComponentPropsWithRef<'span'>

const TextCardHeading = ({
    children,
    className,
    ...props
}: TextCardHeadingProps) => {
    return (
        <span className={cn(styles.heading, className)} {...props}>
            <span className={styles.dot} />
            <span>{children}</span>
        </span>
    )
}

type TextCardTitleProps<T extends ElementType> = ComponentPropsWithRef<'h1'> &
    Omit<ComponentPropsWithRef<T>, keyof ComponentPropsWithRef<'h1'>> & {
        as?: T
    }

const TextCardTitle = <T extends ElementType = 'h1'>({
    as,
    children,
    className,
    ...props
}: TextCardTitleProps<T>) => {
    const Component = as || 'h1'

    return (
        <Component className={cn(styles.title, className)} {...props}>
            {children}
        </Component>
    )
}

type TextCardTextProps<T extends ElementType> = ComponentPropsWithRef<'p'> &
    Omit<ComponentPropsWithRef<T>, keyof ComponentPropsWithRef<'p'>> & {
        as?: T
    }

const TextCardLeadText = <T extends ElementType = 'p'>({
    as,
    children,
    className,
    ...props
}: TextCardTextProps<T>) => {
    const Component = as || 'p'

    return (
        <Component className={cn(styles['lead-text'], className)} {...props}>
            {children}
        </Component>
    )
}

const TextCardText = <T extends ElementType = 'p'>({
    as,
    children,
    className,
    ...props
}: TextCardTextProps<T>) => {
    const Component = as || 'p'

    return (
        <Component className={cn(styles.text, className)} {...props}>
            {children}
        </Component>
    )
}

type TextCardCTAProps = ComponentPropsWithRef<'div'>

const TextCardCTA = ({ children, className, ...props }: TextCardCTAProps) => {
    return (
        <div className={cn(styles.cta, className)} {...props}>
            {children}
        </div>
    )
}

TextCard.Heading = TextCardHeading
TextCard.Title = TextCardTitle
TextCard.LeadText = TextCardLeadText
TextCard.Text = TextCardText
TextCard.CTA = TextCardCTA

TextCardHeading.displayName = 'TextCard.Heading'
TextCardTitle.displayName = 'TextCard.Title'
TextCardLeadText.displayName = 'TextCard.LeadText'
TextCardText.displayName = 'TextCard.CTA'
TextCardCTA.displayName = 'TextCard.CTA'
