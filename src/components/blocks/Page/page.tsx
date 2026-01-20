import { StoryblokServerComponent } from '@storyblok/react/rsc'
import { cva, type VariantProps } from 'class-variance-authority'
import { ComponentPropsWithRef } from 'react'

import type { Page as PageType } from '@/storyblok-types'
import { cn } from '@/utils/cn'

import styles from './page.module.css'

const pageVariants = cva(styles.base, {
    variants: {
        layout: {
            stacked: styles.stacked,
            horizontal: styles.horizontal,
        },
    },
    defaultVariants: {
        layout: 'stacked',
    },
})

type PageProps = ComponentPropsWithRef<'main'> &
    VariantProps<typeof pageVariants> & {
        blok: PageType
    }

export const Page = ({ blok, className, layout, ...props }: PageProps) => {
    return (
        <main
            className={cn(
                pageVariants({
                    layout,
                }),
                className
            )}
            {...props}
        >
            {blok.body?.map((nestedBlok) => (
                <StoryblokServerComponent
                    blok={nestedBlok}
                    key={nestedBlok._uid}
                />
            ))}
        </main>
    )
}
