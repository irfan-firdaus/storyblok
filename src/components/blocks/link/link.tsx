import { ReactNode } from 'react'

import {
    Link as BaseLink,
} from '@/components/navigation/link/link'
import { resolveLink } from '@/lib/storyblok/link'
import { StoryblokMultilink } from '@/storyblok-base-types'


type LinkProps = {
    blokLink?: StoryblokMultilink
    children: ReactNode
}

export const Link = ({ blokLink, children, ...props }: LinkProps) => {
    const { as, href, target, rel } = resolveLink(blokLink)
    const Element = as ?? 'a'

    if (href === undefined) {
        return <>{children}</>
    }

    return (
        <BaseLink asChild href={href} target={target} rel={rel} {...props}>
            <Element>{children}</Element>
        </BaseLink>
    )
}
