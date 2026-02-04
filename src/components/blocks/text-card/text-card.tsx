import { StoryblokComponent } from '@storyblok/react'

import { Link } from '@/components/blocks/link'
import { TextCard as BaseTextCard } from '@/components/content/text-card'
import { sbEditable } from '@/lib/storyblok/helpers'
import type { TextCard as TextCardBlok } from '@/storyblok-types'

interface TextCardProps {
    blok: TextCardBlok
}

export const TextCard = ({ blok }: TextCardProps) => {
    const { variant, heading, title, title_as, link, lead_text, text } = blok
    const cta = blok.cta?.[0]

    return (
        <BaseTextCard {...sbEditable(blok)} variant={variant}>
            {heading && <BaseTextCard.Heading>{heading}</BaseTextCard.Heading>}
            {title && (
                <BaseTextCard.Title as={title_as}>
                    {link?.url ? <Link blokLink={link}>{title}</Link> : title}
                </BaseTextCard.Title>
            )}
            {lead_text && (
                <BaseTextCard.LeadText>{lead_text}</BaseTextCard.LeadText>
            )}
            {text && <BaseTextCard.Text>{text}</BaseTextCard.Text>}
            {cta && (
                <BaseTextCard.CTA>
                    <StoryblokComponent blok={cta} />
                </BaseTextCard.CTA>
            )}
        </BaseTextCard>
    )
}
