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
    const { variant, image, heading, title, title_as, link, text, text_as } = blok
    const cta = blok.cta?.[0]

    const assetUrl = image?.filename || ''

    const dimensions = {
        width: assetUrl.split('/')[5]?.split('x')[0] || '100',
        height: assetUrl.split('/')[5]?.split('x')[1] || '100',
    }

    return (
        <BaseContentCard {...sbEditable(blok)} variant={variant || 'white'}>
            {image && assetUrl && (
                <BaseContentCard.Image>
                    <Image
                        src={assetUrl}
                        alt={image?.alt || ''}
                        width={parseInt(dimensions.width)}
                        height={parseInt(dimensions.height)}
                    />
                </BaseContentCard.Image>
            )}
            <BaseContentCard.Body>
                {heading && (
                    <BaseContentCard.Heading>{heading}</BaseContentCard.Heading>
                )}
                {title && (
                    <BaseContentCard.Title as={title_as || 'h1'}>
                        {link?.url ? (
                            <Link blokLink={link}>{title}</Link>
                        ) : (
                            title
                        )}
                    </BaseContentCard.Title>
                )}
                {text && (
                    <BaseContentCard.Text as={text_as || 'p'}>
                        {text}
                    </BaseContentCard.Text>
                )}
                {cta && (
                    <BaseContentCard.CTA>
                        <StoryblokComponent blok={cta} />
                    </BaseContentCard.CTA>
                )}
            </BaseContentCard.Body>
        </BaseContentCard>
    )
}
