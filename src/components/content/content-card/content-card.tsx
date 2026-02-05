import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentPropsWithRef, ElementType } from 'react'

import { LogoMark } from '@/components/content/logo'
import { Skeleton } from '@/components/utility/skeleton'
import { Spacing } from '@/components/utility/spacing'
import { cn } from '@/utils/cn'

import styles from './content-card.module.css'

const contentCardVariants = cva(styles.base, {
    variants: {
        variant: {
            white: styles.white,
            neutral: styles.neutral,
            blue: styles.blue,
            transparent: styles.transparent,
        },
    },
    defaultVariants: {
        variant: 'white',
    },
})

type ContentCardProps = ComponentPropsWithRef<'div'> &
    VariantProps<typeof contentCardVariants>

/**
 * Content Cards are used to present a summary of related information as a single, scannable unit. They typically act as entry points to deeper content such as product details, articles, collections, or actions.
 */
export const ContentCard = ({
    onClick,
    children,
    className,
    variant,
    ...props
}: ContentCardProps) => {
    return (
        <div
            className={cn(
                contentCardVariants({
                    variant,
                }),
                className
            )}
            {...(onClick && { onClick })}
            {...props}
        >
            {children}
        </div>
    )
}

type ContentCardImageProps = ComponentPropsWithRef<'div'>

const ContentCardImage = ({
    children,
    className,
    ...props
}: ContentCardImageProps) => {
    return (
        <div className={cn(styles.image, className)} {...props}>
            {children}
        </div>
    )
}

type ContentCardBodyProps = ComponentPropsWithRef<'div'>

const ContentCardBody = ({
    children,
    className,
    ...props
}: ContentCardBodyProps) => {
    return (
        <div className={cn(styles.body, className)} {...props}>
            {children}
        </div>
    )
}

type ContentCardHeadingProps = ComponentPropsWithRef<'span'>

const ContentCardHeading = ({
    children,
    className,
    ...props
}: ContentCardHeadingProps) => {
    return (
        <span className={cn(styles.heading, className)} {...props}>
            <span className={styles.dot} />
            <span>{children}</span>
        </span>
    )
}

type ContentCardTitleProps<T extends ElementType> =
    ComponentPropsWithRef<'h1'> &
        Omit<ComponentPropsWithRef<T>, keyof ComponentPropsWithRef<'h1'>> & {
            as?: T
        }

const ContentCardTitle = <T extends ElementType = 'h1'>({
    as,
    children,
    className,
    ...props
}: ContentCardTitleProps<T>) => {
    const Component = as || 'h1'

    return (
        <Component className={cn(styles.title, className)} {...props}>
            {children}
        </Component>
    )
}

type ContentCardTextProps<T extends ElementType> = ComponentPropsWithRef<'p'> &
    Omit<ComponentPropsWithRef<T>, keyof ComponentPropsWithRef<'p'>> & {
        as?: T
    }

const ContentCardText = <T extends ElementType = 'p'>({
    as,
    children,
    className,
    ...props
}: ContentCardTextProps<T>) => {
    const Component = as || 'p'

    return (
        <Component className={cn(styles.text, className)} {...props}>
            {children}
        </Component>
    )
}

type ContentCardCTAProps = ComponentPropsWithRef<'div'>

const ContentCardCTA = ({
    children,
    className,
    ...props
}: ContentCardCTAProps) => {
    return (
        <div className={cn(styles.cta, className)} {...props}>
            {children}
        </div>
    )
}

type ContentCardSkeletonProps = ComponentPropsWithRef<'div'>

export const ContentCardSkeleton = ({ ...props }: ContentCardSkeletonProps) => {
    return (
        <div {...props}>
            <Skeleton variant="primary" className={styles['skeleton-image']}>
                <LogoMark variant="inverse" size="large" />
            </Skeleton>
            <Spacing className={styles.body}>
                <Skeleton
                    variant="primary"
                    className={styles['skeleton-text']}
                />
                <Skeleton
                    variant="primary"
                    className={styles['skeleton-text']}
                />
                <Skeleton
                    variant="primary"
                    className={styles['skeleton-text-sm']}
                />
            </Spacing>
        </div>
    )
}

ContentCard.Heading = ContentCardHeading
ContentCard.Image = ContentCardImage
ContentCard.Body = ContentCardBody
ContentCard.Title = ContentCardTitle
ContentCard.Text = ContentCardText
ContentCard.CTA = ContentCardCTA

ContentCardHeading.displayName = 'ContentCard.Heading'
ContentCardImage.displayName = 'ContentCard.Image'
ContentCardBody.displayName = 'ContentCard.Body'
ContentCardTitle.displayName = 'ContentCard.Title'
ContentCardText.displayName = 'ContentCard.Text'
ContentCardCTA.displayName = 'ContentCard.CTA'
