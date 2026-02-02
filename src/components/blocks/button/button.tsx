import type { SbBlokData } from '@storyblok/react/rsc'
import { storyblokEditable } from '@storyblok/react/rsc'

import { Button as BaseButton } from '@/components/inputs/button'
import { renderIcon } from '@/lib/icons/icon-registry'
import { resolveLink } from '@/lib/storyblok/link'
import type { StoryblokMultilink } from '@/storyblok-base-types'
import type { Button as ButtonBlok } from '@/storyblok-types'

interface ButtonProps {
    blok: ButtonBlok & { href?: StoryblokMultilink }
}

export const Button = ({ blok }: ButtonProps) => {
    const isIconOnly = blok.icon && !blok.text
    const { as, href, target, rel } = resolveLink(blok.href)

    return (
        <BaseButton
            {...storyblokEditable(blok as SbBlokData)}
            variant={blok.variant || 'primary'}
            size={blok.size || 'medium'}
            as={as}
            href={href}
            target={target}
            rel={rel}
            icon={renderIcon(blok.icon)}
            iconPosition={blok.iconPosition || 'trailing'}
            aria-label={isIconOnly ? blok.ariaLabel : undefined}
        >
            {blok.text}
        </BaseButton>
    )
}
