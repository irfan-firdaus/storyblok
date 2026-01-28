import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentPropsWithRef, ElementType, useId } from 'react'

import { LinkIcon, DownloadIcon } from '@/assets/icons'
import { Button } from '@/components/inputs/button'
import { Checkbox } from '@/components/inputs/checkbox'
import { cn } from '@/utils/cn'

import styles from './download-card.module.css'

const downloadCardVariants = cva(styles.base, {
    variants: {
        variant: {
            grid: styles.grid,
            list: styles.list,
        },
    },
    defaultVariants: {
        variant: 'grid',
    },
})

type DownloadCardProps = Omit<ComponentPropsWithRef<'div'>, 'onSelect'> &
    VariantProps<typeof downloadCardVariants> & {
        source: string
        isSelectable?: boolean
        selected?: boolean
        selectLabel?: string
        onSelect?: (source: string, selected: boolean) => void
    }
/**
 * The Download Card is a content card specifically used for downloadable files (e.g., brochures, datasheets, manuals). It presents key details and provides clear access to download actions.
 *
 * The component is available in grid and list views on desktop, and one simplified layout on mobile.
 */
export const DownloadCard = ({
    source,
    isSelectable,
    selected,
    selectLabel = 'Select file for download',
    onSelect,
    variant,
    className,
    children,
    ...props
}: DownloadCardProps) => {
    const selectId = useId()

    return (
        <div className={styles.wrapper}>
            <div
                className={cn(downloadCardVariants({ variant }), className)}
                {...props}
            >
                {isSelectable && onSelect && (
                    <div className={styles['checkbox-wrapper']}>
                        <label htmlFor={selectId} className="sr-only">
                            {selectLabel}
                        </label>
                        <Checkbox
                            id={selectId}
                            checked={selected}
                            title={selectLabel}
                            defaultChecked={false}
                            onChange={(checked) => {
                                onSelect(source, checked)
                            }}
                        />
                    </div>
                )}
                {children}
            </div>
        </div>
    )
}

type DownloadCardImageProps = ComponentPropsWithRef<'div'>

const DownloadCardImage = ({
    children,
    className,
    ...props
}: DownloadCardImageProps) => {
    return (
        <div className={cn(styles.image, className)} {...props}>
            {children}
        </div>
    )
}

type DownloadCardBodyProps = ComponentPropsWithRef<'div'>

const DownloadCardBody = ({
    children,
    className,
    ...props
}: DownloadCardBodyProps) => {
    return (
        <div className={cn(styles.body, className)} {...props}>
            {children}
        </div>
    )
}

type DownloadCardTitleProps<T extends ElementType> =
    ComponentPropsWithRef<'h4'> &
        Omit<ComponentPropsWithRef<T>, keyof ComponentPropsWithRef<'h4'>> & {
            as?: T
        }

const DownloadCardTitle = <T extends ElementType = 'h4'>({
    as,
    children,
    className,
    ...props
}: DownloadCardTitleProps<T>) => {
    const Component = as || 'h4'

    return (
        <Component className={cn(styles.title, className)} {...props}>
            {children}
        </Component>
    )
}

type DownloadCardFileInfoProps = ComponentPropsWithRef<'div'> & {
    fileType?: string
    fileSize?: string
    category?: string
}

const DownloadCardFileInfo = ({
    fileType,
    fileSize,
    category,
}: DownloadCardFileInfoProps) => {
    if (!fileType && !fileSize && !category) return null

    return (
        <div className={styles['file-info']}>
            {(fileType || fileSize) && (
                <div className={styles['meta-data']}>
                    {fileType && (
                        <span className={styles.bold}>{fileType}</span>
                    )}
                    {fileSize && <span>{fileSize}</span>}
                </div>
            )}
            {category && <span className={styles.category}>{category}</span>}
        </div>
    )
}

type DownloadCardActionsProps = ComponentPropsWithRef<'div'> & {
    source: string
    copyText?: string
    copyLabel?: string
    downloadText?: string
    downloadLabel?: string
}

const DownloadCardActions = ({
    source,
    copyText = 'Copy link',
    copyLabel = 'Copy link to clipboard',
    downloadText = 'Download',
    downloadLabel = 'Download file',
    ...props
}: DownloadCardActionsProps) => {
    async function copyToClipboard(source: string) {
        // @TODO feedback via tooltip might be better for UX

        try {
            await navigator.clipboard.writeText(source)
        } catch {
            console.warn('Copy failed')
        }
    }

    return (
        <div className={styles.actions} {...props}>
            <Button
                variant="secondary"
                icon={<LinkIcon />}
                title={copyLabel}
                className={styles['action-button']}
                onClick={() => copyToClipboard(source)}
            >
                <span className={styles['action-button-text']}>{copyText}</span>
            </Button>

            <Button
                as="a"
                href={source}
                variant="secondary"
                icon={<DownloadIcon />}
                title={downloadLabel}
                className={styles['action-button']}
                download
            >
                <span className={styles['action-button-text']}>
                    {downloadText}
                </span>
            </Button>
        </div>
    )
}

DownloadCard.Image = DownloadCardImage
DownloadCard.Body = DownloadCardBody
DownloadCard.Title = DownloadCardTitle
DownloadCard.FileInfo = DownloadCardFileInfo
DownloadCard.Actions = DownloadCardActions

DownloadCardImage.displayName = 'DownloadCard.Image'
DownloadCardBody.displayName = 'DownloadCard.Body'
DownloadCardTitle.displayName = 'DownloadCard.Title'
DownloadCardFileInfo.displayName = 'DownloadCard.FileInfo'
DownloadCardActions.displayName = 'DownloadCard.Actions'
