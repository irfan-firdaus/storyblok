import { StoryblokComponent } from '@storyblok/react'

import { Link } from '@/components/blocks/link'
import { TextCard as BaseTextCard } from '@/components/content/text-card'
import { sbEditable } from '@/lib/storyblok/helpers'
import type { TextCard as TextCardBlok } from '@/storyblok-types'

interface TextCardProps {
    blok: TextCardBlok
}

export const TextCard = ({ blok }: TextCardProps) => {
    const titleAs =
        blok.title_as === 'text' || !blok.title_as ? 'p' : blok.title_as

    return (
        <BaseTextCard {...sbEditable(blok)}>
            {blok.heading && (
                <BaseTextCard.Heading>{blok.heading}</BaseTextCard.Heading>
            )}
            {blok.title && (
                <BaseTextCard.Title as={titleAs}>
                    {blok.link?.url ? (
                        <Link blokLink={blok.link}>{blok.title}</Link>
                    ) : (
                        blok.title
                    )}
                </BaseTextCard.Title>
            )}
            <BaseTextCard.LeadText>{blok.lead_text}</BaseTextCard.LeadText>
            <BaseTextCard.Text>{blok.text}</BaseTextCard.Text>
            {blok.cta?.[0] && (
                <BaseTextCard.CTA>
                    <StoryblokComponent blok={blok.cta[0]} />
                </BaseTextCard.CTA>
            )}
        </BaseTextCard>
    )
}
