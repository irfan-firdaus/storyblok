'use client'

import { usePathname } from 'next/navigation'
import { ComponentPropsWithRef } from 'react'

import { disablePreviewAction } from '@/lib/storyblok/actions'
import { cn } from '@/utils/cn'

import styles from './draft-toolbar.module.css'

type DraftToolbarProps = ComponentPropsWithRef<'div'> & {
    enabled?: boolean
}

export const DraftToolbar = ({
    enabled,
    className,
    ...props
}: DraftToolbarProps) => {
    const pathname = usePathname()

    if (!enabled) return null

    const handleExitPreview = () => {
        const publicPath = pathname?.replace('/preview', '') || '/'
        disablePreviewAction(publicPath)
    }

    return (
        <div className={cn(styles.toolbar, className)} {...props}>
            <div className={styles.title}>Draft Mode</div>
            <button onClick={handleExitPreview} className={styles.button}>
                Exit Preview
            </button>
        </div>
    )
}
