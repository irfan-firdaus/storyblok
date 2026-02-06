'use client'

import Image from 'next/image'

import { DownloadCard as BaseDownloadCard } from '@/components/content/download-card'
import { Fallback } from '@/components/fallback'
import { sbEditable } from '@/lib/storyblok/helpers'
import type { DownloadCard as DownloadCardBlok } from '@/storyblok-types'

interface Props {
    blok: DownloadCardBlok
}

/*
 @TODO's:
 - JS based file type determination is here, this probably needs to be implemented differently.
 - file size is missing, best to get the data file based not via a manual configured CMS value.
 - select is working, connect them to download button.
 - label texts etc on BaseDownloadCard.Actions, logically not configurable here. But need a translation value.
*/

const ALLOWED_EXTS = ['pdf', 'dwg', 'doc', 'docx', 'zip']

export const DownloadCard = ({ blok }: Props) => {
    const assetUrl = blok.image?.filename || ''

    const dimensions = {
        width: assetUrl.split('/')[5]?.split('x')[0] || '100',
        height: assetUrl.split('/')[5]?.split('x')[1] || '100',
    }

    const fileUrl = blok.source?.filename

    const extension = fileUrl?.split('.').pop()?.toLowerCase()
    const isValid = extension && ALLOWED_EXTS.includes(extension)

    if (!fileUrl || !isValid) {
        // show error in preview mode
        if (!!blok._editable) {
            return (
                <Fallback
                    {...sbEditable(blok)}
                    title="Download card not available"
                    message={`No or wrong file provided. Please use one of the following file types: ${ALLOWED_EXTS.join()}`}
                />
            )
        }

        return null
    }

    const handleSelect = (src: string, selected: boolean) => {
        console.log('Selected:', src, selected)
    }

    return (
        <BaseDownloadCard
            {...sbEditable(blok)}
            variant={blok.variant}
            source={fileUrl}
            isSelectable={blok.selectable}
            selectLabel={blok.select_label}
            onSelect={handleSelect}
        >
            {blok?.image && (
                <BaseDownloadCard.Image>
                    <Image
                        src={assetUrl}
                        alt={blok.image.alt !== null ? blok.image.alt : ''}
                        width={parseInt(dimensions.width)}
                        height={parseInt(dimensions.height)}
                    />
                </BaseDownloadCard.Image>
            )}
            <BaseDownloadCard.Body>
                <BaseDownloadCard.Title
                    as={
                        blok.title_as === 'text' || !blok.title_as
                            ? 'p'
                            : blok.title_as
                    }
                >
                    {blok.title}
                </BaseDownloadCard.Title>
                <BaseDownloadCard.FileInfo
                    fileType={extension.toUpperCase()}
                    fileSize="10 MB"
                    category={blok.category}
                />
            </BaseDownloadCard.Body>
            <BaseDownloadCard.Actions source={fileUrl} />
        </BaseDownloadCard>
    )
}
