import { StoryblokComponent } from '@storyblok/react'
import Image from 'next/image'

import { Link } from '@/components/blocks/link'
import { ContentCard as BaseContentCard } from '@/components/content/content-card'
import { sbEditable } from '@/lib/storyblok/helpers'
import type { ContentCard as ContentCardBlok } from '@/storyblok-types'

type ContentCardProps = {
    blok: ContentCardBlok
}

export const ContentCard = ({ blok }: ContentCardProps) => {
    const titleAs = blok.title_as === 'text' || !blok.title_as ? 'p' : blok.title_as
    const textAs = blok.text_as === 'text' || !blok.text_as ? 'p' : blok.text_as

    const assetUrl = blok.image?.filename || ''

    const dimensions = {
        width: assetUrl.split('/')[5]?.split('x')[0] || '100',
        height: assetUrl.split('/')[5]?.split('x')[1] || '100',
    }

    return (
        <BaseContentCard
            {...sbEditable(blok)}
            variant={blok.variant || 'white'}
        >
            {blok?.image && assetUrl && (
                <BaseContentCard.Image>
                    <Image
                        src={assetUrl}
                        alt={blok.image.alt !== null ? blok.image.alt : ''}
                        width={parseInt(dimensions.width)}
                        height={parseInt(dimensions.height)}
                    />
                </BaseContentCard.Image>
            )}
            <BaseContentCard.Body>
                {blok.heading && (
                    <BaseContentCard.Heading>
                        {blok.heading}
                    </BaseContentCard.Heading>
                )}
                {blok.title && (
                    <BaseContentCard.Title as={titleAs}>
                        {blok.link?.url ? (
                            <Link blokLink={blok.link}>{blok.title}</Link>
                        ) : (
                            blok.title
                        )}
                    </BaseContentCard.Title>
                )}
                <BaseContentCard.Text as={textAs}>
                    {blok.text}
                </BaseContentCard.Text>
                {blok.cta?.[0] && (
                    <BaseContentCard.CTA>
                        <StoryblokComponent blok={blok.cta[0]} />
                    </BaseContentCard.CTA>
                )}
            </BaseContentCard.Body>
        </BaseContentCard>
    )
}
